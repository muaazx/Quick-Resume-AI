/**
 * KNN-based Resume ATS Score Evaluator
 * This utility parses resume data, extracts a 7-dimensional feature vector,
 * and performs a K-Nearest Neighbors regression against a calibrated dataset
 * of reference resumes to evaluate the ATS score.
 */

export interface ResumeData {
  firstName?: string;
  lastName?: string;
  jobTitle?: string;
  address?: string;
  phone?: string;
  email?: string;
  summary?: string;
  experience?: Array<{
    title?: string;
    companyName?: string;
    workSummary?: string;
  }>;
  education?: Array<{
    degree?: string;
    major?: string;
    schoolName?: string;
  }>;
  skills?: Array<{
    name?: string;
    rating?: number;
  }>;
  projects?: Array<{
    title?: string;
    technologies?: string;
    description?: string;
  }>;
  languages?: Array<{
    name?: string;
    proficiency?: string;
  }>;
}

export interface EvaluationResult {
  score: number;
  subScores: {
    completeness: number;
    skills: number;
    experience: number;
    relevance: number;
  };
  detectedRole: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  recommendations: string[];
}

// 1. Keyword Dictionary by Industry Role
export const ROLE_KEYWORDS: Record<string, string[]> = {
  "software engineer": [
    "react", "next.js", "typescript", "javascript", "node.js", "api", "database", 
    "mongodb", "git", "agile", "frontend", "backend", "aws", "docker", "graphql", 
    "css", "html", "rest", "architecture", "debugging", "microservices"
  ],
  "data scientist": [
    "python", "sql", "r", "machine learning", "deep learning", "statistics", 
    "pandas", "tensorflow", "visualization", "analytics", "ai", "modeling", 
    "numpy", "scikit-learn", "regression", "classification", "spark", "tableau"
  ],
  "product manager": [
    "agile", "scrum", "roadmap", "market research", "user stories", 
    "lifecycle", "analytics", "strategy", "kpi", "cross-functional", 
    "prioritization", "wireframe", "launch", "stakeholder", "customer"
  ],
  "marketing specialist": [
    "seo", "sem", "analytics", "content strategy", "social media", "campaigns", 
    "crm", "conversion", "branding", "email marketing", "adwords", "analytics", 
    "growth", "funnel", "copywriting"
  ],
  "financial analyst": [
    "excel", "valuation", "forecasting", "reporting", "budgeting", "sql", 
    "modeling", "analysis", "risk", "portfolio", "accounting", "finance", 
    "cfa", "corporate", "ebitda"
  ],
  "hr specialist": [
    "recruiting", "onboarding", "relations", "talent", "hris", "compliance", 
    "payroll", "performance", "training", "hiring", "interviews", "benefits", 
    "retention"
  ]
};

// Feature weights for weighted Euclidean distance
const FEATURE_WEIGHTS = {
  summary: 1.0,
  skills: 1.2,
  experience: 1.5,
  projects: 1.0,
  languages: 0.6,
  contact: 1.0,
  keywords: 1.8
};

// 2. Reference Dataset of Calibrated Resumes (Features: [summary, skills, experience, projects, languages, contact, keywords])
interface ReferenceResume {
  vector: number[];
  score: number;
  role: string;
}

const REFERENCE_DATASET: ReferenceResume[] = [
  // Software Engineer References
  { vector: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.90], score: 96, role: "software engineer" },
  { vector: [1.0, 0.875, 0.66, 0.66, 0.5, 1.0, 0.65], score: 82, role: "software engineer" },
  { vector: [1.0, 0.625, 0.33, 0.33, 0.0, 1.0, 0.45], score: 65, role: "software engineer" },
  { vector: [0.0, 0.375, 0.0, 0.0, 0.0, 0.5, 0.20], score: 38, role: "software engineer" },

  // Data Scientist References
  { vector: [1.0, 1.0, 1.0, 1.0, 0.5, 1.0, 0.85], score: 94, role: "data scientist" },
  { vector: [1.0, 0.75, 0.66, 0.66, 0.5, 1.0, 0.55], score: 78, role: "data scientist" },
  { vector: [0.0, 0.50, 0.33, 0.33, 0.0, 1.0, 0.30], score: 58, role: "data scientist" },

  // Product Manager References
  { vector: [1.0, 1.0, 1.0, 0.66, 1.0, 1.0, 0.80], score: 93, role: "product manager" },
  { vector: [1.0, 0.875, 0.66, 0.33, 0.5, 1.0, 0.60], score: 80, role: "product manager" },
  { vector: [0.0, 0.50, 0.33, 0.0, 0.5, 1.0, 0.30], score: 52, role: "product manager" },

  // Generic References
  { vector: [1.0, 0.875, 0.66, 0.66, 0.5, 1.0, 0.70], score: 85, role: "generic" },
  { vector: [1.0, 0.625, 0.33, 0.33, 0.5, 1.0, 0.40], score: 68, role: "generic" },
  { vector: [0.0, 0.250, 0.33, 0.0, 0.0, 0.5, 0.15], score: 40, role: "generic" }
];

/**
 * Extracts normalized tokens from a string.
 */
function tokenize(text: string): Set<string> {
  const words = text.toLowerCase().match(/\b[a-z0-9#\.\+\-]+\b/g) || [];
  return new Set(words);
}

/**
 * Main ATS Evaluator function using K-Nearest Neighbors regression.
 */
export function evaluateResume(resume: ResumeData): EvaluationResult {
  // A. Determine Target Role
  let detectedRole = "software engineer"; // Default
  const resumeTitle = (resume.jobTitle || "").toLowerCase();
  
  // Try to find matching role from titles
  for (const role of Object.keys(ROLE_KEYWORDS)) {
    if (resumeTitle.includes(role)) {
      detectedRole = role;
      break;
    }
  }

  // B. Tokenize Resume Content for Keyword Match
  let combinedText = `
    ${resume.jobTitle || ""}
    ${resume.summary || ""}
  `;

  if (resume.experience) {
    resume.experience.forEach(exp => {
      combinedText += ` ${exp.title || ""} ${exp.workSummary || ""}`;
    });
  }

  if (resume.projects) {
    resume.projects.forEach(proj => {
      combinedText += ` ${proj.title || ""} ${proj.technologies || ""} ${proj.description || ""}`;
    });
  }

  if (resume.skills) {
    resume.skills.forEach(skill => {
      combinedText += ` ${skill.name || ""}`;
    });
  }

  const resumeTokens = tokenize(combinedText);
  const targetKeywords = ROLE_KEYWORDS[detectedRole] || ROLE_KEYWORDS["software engineer"];
  
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  targetKeywords.forEach(keyword => {
    // Check match for multi-word or single-word keywords
    if (combinedText.toLowerCase().includes(keyword.toLowerCase())) {
      matchedKeywords.push(keyword);
    } else {
      missingKeywords.push(keyword);
    }
  });

  const keywordOverlap = targetKeywords.length > 0 
    ? matchedKeywords.length / targetKeywords.length 
    : 0;

  // C. Build User Feature Vector
  const f_summary = resume.summary && resume.summary.trim().replace(/<[^>]*>/g, "").length > 15 ? 1.0 : 0.0;
  const f_skills = Math.min((resume.skills?.length || 0) / 8, 1.0);
  const f_experience = Math.min((resume.experience?.length || 0) / 3, 1.0);
  const f_projects = Math.min((resume.projects?.length || 0) / 3, 1.0);
  const f_languages = Math.min((resume.languages?.length || 0) / 2, 1.0);
  
  const hasEmail = resume.email && resume.email.includes("@") ? 0.5 : 0.0;
  const hasPhone = resume.phone && resume.phone.replace(/[^0-9]/g, "").length > 5 ? 0.5 : 0.0;
  const f_contact = hasEmail + hasPhone;
  
  const f_keywords = keywordOverlap;

  const userVector = [
    f_summary,
    f_skills,
    f_experience,
    f_projects,
    f_languages,
    f_contact,
    f_keywords
  ];

  // D. Run KNN Regression (K = 3)
  const K = 3;
  const distances = REFERENCE_DATASET.map(ref => {
    // Weighted Euclidean Distance
    let sumSquares = 0;
    sumSquares += FEATURE_WEIGHTS.summary * Math.pow(userVector[0] - ref.vector[0], 2);
    sumSquares += FEATURE_WEIGHTS.skills * Math.pow(userVector[1] - ref.vector[1], 2);
    sumSquares += FEATURE_WEIGHTS.experience * Math.pow(userVector[2] - ref.vector[2], 2);
    sumSquares += FEATURE_WEIGHTS.projects * Math.pow(userVector[3] - ref.vector[3], 2);
    sumSquares += FEATURE_WEIGHTS.languages * Math.pow(userVector[4] - ref.vector[4], 2);
    sumSquares += FEATURE_WEIGHTS.contact * Math.pow(userVector[5] - ref.vector[5], 2);
    sumSquares += FEATURE_WEIGHTS.keywords * Math.pow(userVector[6] - ref.vector[6], 2);

    const distance = Math.sqrt(sumSquares);
    return { ref, distance };
  });

  // Sort by distance (closest first)
  distances.sort((a, b) => a.distance - b.distance);

  // Take K nearest neighbors
  const nearest = distances.slice(0, K);

  // Compute inverse distance weighted score
  let scoreSum = 0;
  let weightSum = 0;
  let exactMatch: number | null = null;

  nearest.forEach(n => {
    if (n.distance < 1e-4) {
      exactMatch = n.ref.score;
    }
    const weight = 1 / (n.distance + 1e-4);
    scoreSum += n.ref.score * weight;
    weightSum += weight;
  });

  let rawScore = exactMatch !== null ? exactMatch : Math.round(scoreSum / weightSum);

  // Deduct/Adjust based on mandatory elements
  if (f_contact < 0.5) rawScore -= 10; // Major deduction for no contact info
  if (f_skills === 0) rawScore -= 10;   // Major deduction for no skills
  if (f_experience === 0) rawScore -= 5; // Deduction for no experience

  const finalScore = Math.max(0, Math.min(100, rawScore));

  // E. Compute Sub-scores for the dashboard
  const completeness = Math.round(
    ((f_summary * 0.15) + (f_contact * 0.15) + (Math.min(f_skills, 1.0) * 0.2) + (Math.min(f_experience, 1.0) * 0.3) + (Math.min(f_projects, 1.0) * 0.2)) * 100
  );
  const skillsScore = Math.round(f_skills * 100);
  const experienceScore = Math.round(f_experience * 100);
  const relevanceScore = Math.round(f_keywords * 100);

  // F. Generate Actionable Recommendations
  const recommendations: string[] = [];
  if (f_summary === 0) {
    recommendations.push("Add a professional summary section to pitch your key values directly to hiring managers.");
  }
  if ((resume.skills?.length || 0) < 5) {
    recommendations.push(`Add at least ${5 - (resume.skills?.length || 0)} more relevant technical skills to expand your keywords matching.`);
  }
  if ((resume.experience?.length || 0) < 2) {
    recommendations.push("Include at least 2 detailed professional experiences showcasing your responsibilities.");
  }
  if (f_contact < 1.0) {
    recommendations.push("Make sure your resume contains both a professional email and phone number for callbacks.");
  }
  if ((resume.projects?.length || 0) === 0) {
    recommendations.push("Add at least 1 or 2 side projects to demonstrate practical applications of your skills.");
  }
  if (keywordOverlap < 0.4) {
    recommendations.push(`Incorporate more targeted industry keywords for ${detectedRole} (e.g. ${missingKeywords.slice(0, 4).join(", ")}).`);
  }

  return {
    score: finalScore,
    subScores: {
      completeness,
      skills: skillsScore,
      experience: experienceScore,
      relevance: relevanceScore
    },
    detectedRole,
    matchedKeywords: matchedKeywords.slice(0, 10),
    missingKeywords: missingKeywords.slice(0, 10),
    recommendations: recommendations.length > 0 ? recommendations : ["Your resume looks optimized! Try applying to target jobs now."]
  };
}
