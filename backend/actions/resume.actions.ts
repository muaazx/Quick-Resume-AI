"use server";

import { useUser } from "@clerk/nextjs";
import Education from "@/database/models/education.model";
import Experience from "@/database/models/experience.model";
import Resume from "@/database/models/resume.model";
import Skill from "@/database/models/skill.model";
import Project from "@/database/models/project.model";
import Language from "@/database/models/language.model";
import { connectToDB } from "@/database/mongoose";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";


export async function createResume({
  resumeId,
  userId,
  title,
}: {
  resumeId: string;
  userId: string;
  title: string;
}) {
  try {
    await connectToDB();

    const newResume = await Resume.create({
      resumeId,
      userId,
      title,
    });

    return { success: true, data: JSON.stringify(newResume) };
  } catch (error: any) {
    console.error(`Failed to create resume: ${error.message}`);
    return { success: false, error: error.message };
  }
}

export async function fetchResume(resumeId: string) {
  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId: resumeId })
      .populate({
        path: "experience",
        model: Experience,
      })
      .populate({
        path: "education",
        model: Education,
      })
      .populate({
        path: "skills",
        model: Skill,
      })
      .populate({
        path: "projects",
        model: Project,
      })
      .populate({
        path: "languages",
        model: Language,
      });

    return JSON.stringify(resume);
  } catch (error: any) {
    throw new Error(`Failed to fetch resume: ${error.message}`);
  }
}

export async function fetchUserResumes(userId: string) {
  if (userId === "") {
    return [];
  }

  try {
    await connectToDB();

    const resumes = await Resume.find({ userId: userId });

    return JSON.stringify(resumes);
  } catch (error: any) {
    throw new Error(`Failed to fetch user resumes: ${error.message}`);
  }
}

export async function checkResumeOwnership(userId: string, resumeId: string) {
  if (userId === "") {
    return false;
  }

  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId: resumeId, userId: userId });

    return resume ? true : false;
  } catch (error: any) {
    throw new Error(`Failed to check resume ownership: ${error.message}`);
  }
}

export async function updateResume({
  resumeId,
  updates,
}: {
  resumeId: string;
  updates: Partial<{
    firstName: string;
    lastName: string;
    jobTitle: string;
    address: string;
    phone: string;
    email: string;
    summary: string;
    hobbies: string;
    themeColor: string;
  }>;
}) {
  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId: resumeId });

    if (!resume) {
      return { success: false, error: "Resume not found" };
    }

    Object.keys(updates).forEach((key) => {
      const updateValue = updates[key as keyof typeof updates];

      if (updateValue !== undefined) {
        resume[key as keyof typeof updates] = updateValue;
      }
    });

    resume.updatedAt = new Date();

    const updatedResume = await resume.save();

    return { success: true, data: JSON.stringify(updatedResume) };
  } catch (error: any) {
    console.error(`Failed to update resume: ${error.message}`);
    return { success: false, error: error.message };
  }
}

export async function addExperienceToResume(
  resumeId: string,
  experienceDataArray: any
) {
  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId: resumeId });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const savedExperiences = await Promise.all(
      experienceDataArray.map(async (experienceData: any) => {
        if (experienceData._id) {
          const existingExperience = await Experience.findById(
            experienceData._id
          );
          if (existingExperience) {
            return await Experience.findByIdAndUpdate(
              experienceData._id,
              experienceData,
              { new: true }
            );
          }
        }
        const newExperience = new Experience(experienceData);
        return await newExperience.save();
      })
    );

    const experienceIds = savedExperiences.map((experience) => experience._id);
    resume.experience = experienceIds;

    const updatedResume = await resume.save();

    return { success: true, data: JSON.stringify(updatedResume) };
  } catch (error: any) {
    console.error("Error adding/updating experience: ", error);
    return { success: false, error: error?.message };
  }
}


export async function addEducationToResume(
  resumeId: string,
  educationDataArray: any
) {
  try {
    const resume = await Resume.findOne({ resumeId: resumeId });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const savedEducation = await Promise.all(
      educationDataArray.map(async (educationData: any) => {
        if (educationData._id) {
          const existingEducation = await Education.findById(educationData._id);
          if (existingEducation) {
            return await Education.findByIdAndUpdate(
              educationData._id,
              educationData,
              { new: true }
            );
          }
        }
        const newEducation = new Education(educationData);
        return await newEducation.save();
      })
    );

    const educationIds = savedEducation.map((education) => education._id);
    resume.education = educationIds;

    const updatedResume = await resume.save();

    return { success: true, data: JSON.stringify(updatedResume) };
  } catch (error: any) {
    console.error("Error adding or updating education to resume: ", error);
    return { success: false, error: error?.message };
  }
}

export async function addSkillToResume(
  resumeId: string,
  skillDataArray: any
) {
  try {
    const resume = await Resume.findOne({ resumeId: resumeId });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const savedSkills = await Promise.all(
      skillDataArray.map(async (skillData: any) => {
        if (skillData._id) {
          const existingSkill = await Skill.findById(skillData._id);
          if (existingSkill) {
            return await Skill.findByIdAndUpdate(skillData._id, skillData, {
              new: true,
            });
          }
        }
        const newSkill = new Skill(skillData);
        return await newSkill.save();
      })
    );

    const skillIds = savedSkills.map((skill) => skill._id);
    resume.skills = skillIds;

    const updatedResume = await resume.save();

    return { success: true, data: JSON.stringify(updatedResume) };
  } catch (error: any) {
    console.error("Error adding or updating skill to resume: ", error);
    return { success: false, error: error?.message };
  }
}

export async function deleteResume(resumeId: string, path: string) {
  try {
    await connectToDB();

    // Start a transaction session if possible (requires replica set)
    let session: mongoose.ClientSession | null = null;
    try {
      session = await mongoose.startSession();
      session.startTransaction();
    } catch (sessionError) {
      console.warn("MongoDB is running as a standalone server. Transactions are disabled. Executing deletions non-transactionally.");
    }

    try {
      const queryOptions = session ? { session } : {};

      // 1. Find the resume first to collect referenced child record IDs
      const resume = await Resume.findOne({ resumeId: resumeId }, null, queryOptions);

      if (!resume) {
        if (session) {
          await session.abortTransaction();
          session.endSession();
        }
        return { success: false, error: "Resume not found" };
      }

      // 2. Cascade delete all child documents atomically
      if (resume.experience && resume.experience.length > 0) {
        await Experience.deleteMany({ _id: { $in: resume.experience } }, queryOptions);
      }
      if (resume.education && resume.education.length > 0) {
        await Education.deleteMany({ _id: { $in: resume.education } }, queryOptions);
      }
      if (resume.skills && resume.skills.length > 0) {
        await Skill.deleteMany({ _id: { $in: resume.skills } }, queryOptions);
      }
      if (resume.projects && resume.projects.length > 0) {
        await Project.deleteMany({ _id: { $in: resume.projects } }, queryOptions);
      }
      if (resume.languages && resume.languages.length > 0) {
        await Language.deleteMany({ _id: { $in: resume.languages } }, queryOptions);
      }

      // 3. Delete the resume document itself
      await Resume.findOneAndDelete({ resumeId: resumeId }, queryOptions);

      // Commit transaction if session was successfully established
      if (session) {
        await session.commitTransaction();
        session.endSession();
      }

      revalidatePath(path);

      return { success: true };
    } catch (txError: any) {
      if (session) {
        await session.abortTransaction();
        session.endSession();
      }
      throw txError;
    }
  } catch (error: any) {
    console.error(`Failed to delete resume: ${error.message}`);
    return { success: false, error: error.message };
  }
}

export async function addProjectToResume(
  resumeId: string,
  projectDataArray: any
) {
  try {
    const resume = await Resume.findOne({ resumeId: resumeId });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const savedProjects = await Promise.all(
      projectDataArray.map(async (projectData: any) => {
        if (projectData._id) {
          const existingProject = await Project.findById(projectData._id);
          if (existingProject) {
            return await Project.findByIdAndUpdate(projectData._id, projectData, {
              new: true,
            });
          }
        }
        const newProject = new Project(projectData);
        return await newProject.save();
      })
    );

    const projectIds = savedProjects.map((project) => project._id);
    resume.projects = projectIds;

    const updatedResume = await resume.save();

    return { success: true, data: JSON.stringify(updatedResume) };
  } catch (error: any) {
    console.error("Error adding or updating project to resume: ", error);
    return { success: false, error: error?.message };
  }
}

export async function addLanguageToResume(
  resumeId: string,
  languageDataArray: any
) {
  try {
    const resume = await Resume.findOne({ resumeId: resumeId });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const savedLanguages = await Promise.all(
      languageDataArray.map(async (languageData: any) => {
        if (languageData._id) {
          const existingLanguage = await Language.findById(languageData._id);
          if (existingLanguage) {
            return await Language.findByIdAndUpdate(languageData._id, languageData, {
              new: true,
            });
          }
        }
        const newLanguage = new Language(languageData);
        return await newLanguage.save();
      })
    );

    const languageIds = savedLanguages.map((language) => language._id);
    resume.languages = languageIds;

    const updatedResume = await resume.save();

    return { success: true, data: JSON.stringify(updatedResume) };
  } catch (error: any) {
    console.error("Error adding or updating language to resume: ", error);
    return { success: false, error: error?.message };
  }
}

/**
 * ADVANCED FEATURE: Aggregation Pipeline
 * Generates an analytical report of user resumes
 */
export async function getUserResumeAnalytics(userId: string) {
  try {
    await connectToDB();

    const stats = await Resume.aggregate([
      { $match: { userId: userId } },
      {
        $project: {
          title: 1,
          experienceCount: { $size: { $ifNull: ["$experience", []] } },
          skillCount: { $size: { $ifNull: ["$skills", []] } },
          projectCount: { $size: { $ifNull: ["$projects", []] } },
          languageCount: { $size: { $ifNull: ["$languages", []] } },
        },
      },
      {
        $group: {
          _id: "$userId",
          totalResumes: { $sum: 1 },
          avgExperience: { $avg: "$experienceCount" },
          totalSkills: { $sum: "$skillCount" },
          totalProjects: { $sum: "$projectCount" },
        },
      },
    ]);

    return JSON.stringify(stats[0] || {});
  } catch (error: any) {
    console.error("Aggregation Error:", error.message);
    throw new Error("Failed to generate resume analytics");
  }
}

/**
 * ADVANCED FEATURE: Text Search & Indexing
 * Searches resumes based on text index on title and jobTitle
 */
export async function searchResumes(userId: string, query: string) {
  try {
    await connectToDB();

    const results = await Resume.find({
      userId: userId,
      $text: { $search: query },
    })
      .select({ score: { $meta: "textScore" } })
      .sort({ score: { $meta: "textScore" } });

    return JSON.stringify(results);
  } catch (error: any) {
    console.error("Search Error:", error.message);
    throw new Error("Failed to search resumes");
  }
}

