const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

// 1. Load MongoDB Connection String from .env.local
let mongodbUrl = "mongodb://localhost:27017/quick-resume-db";
try {
  const envPath = path.join(__dirname, "..", ".env.local");
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, "utf8");
    const match = envContent.match(/MONGODB_URL\s*=\s*([^\s#]+)/);
    if (match && match[1]) {
      mongodbUrl = match[1].trim();
    }
  }
} catch (err) {
  console.warn("Could not read .env.local, using default MongoDB URL.");
}

console.log("\x1b[36m%s\x1b[0m", "==========================================================");
console.log("\x1b[36m%s\x1b[0m", "          MongoDB Query & Index Performance Benchmarker   ");
console.log("\x1b[36m%s\x1b[0m", "==========================================================");
console.log(`Connecting to: ${mongodbUrl}\n`);

// 2. Define Schemas to match models
const resumeSchema = new mongoose.Schema(
  {
    resumeId: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    title: { type: String, required: true },
    updatedAt: { type: Date, default: Date.now },
    firstName: { type: String },
    lastName: { type: String },
    jobTitle: { type: String },
    address: { type: String },
    phone: { type: String },
    email: { type: String },
    summary: { type: String },
    experience: [{ type: mongoose.Schema.Types.ObjectId, ref: "Experience" }],
    education: [{ type: mongoose.Schema.Types.ObjectId, ref: "Education" }],
    skills: [{ type: mongoose.Schema.Types.ObjectId, ref: "Skill" }],
    projects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
    languages: [{ type: mongoose.Schema.Types.ObjectId, ref: "Language" }],
    hobbies: { type: String },
    themeColor: { type: String },
  },
  { strictPopulate: false, optimisticConcurrency: true }
);

// Define the exact indexes used in the app
resumeSchema.index({ userId: 1, updatedAt: -1 });
resumeSchema.index({ title: "text", jobTitle: "text" });

const Resume = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

async function runBenchmark() {
  try {
    await mongoose.connect(mongodbUrl);
    console.log("\x1b[32m%s\x1b[0m", "✔ Connected to MongoDB successfully.");

    const db = mongoose.connection.db;
    const collection = db.collection("resumes");

    // 3. Ensure we have data to test against
    const count = await collection.countDocuments();
    console.log(`Total resumes currently in collection: ${count}`);

    const testUserId = "perf_test_user_12345";

    if (count < 100) {
      console.log("\nCollection is small. Seeding 500 dummy documents for realistic performance testing...");
      const dummyDocs = [];
      const jobs = ["Software Engineer", "Frontend Developer", "Product Manager", "Data Scientist", "DBMS Expert"];
      const titles = ["My Professional Resume", "Tech CV 2026", "Manager Profile", "Data Analyst CV"];

      for (let i = 0; i < 500; i++) {
        dummyDocs.push({
          resumeId: `resume-uuid-${i}-${Date.now()}`,
          userId: i % 10 === 0 ? testUserId : `user-uuid-${i}`,
          title: titles[i % titles.length] + ` #${i}`,
          jobTitle: jobs[i % jobs.length],
          firstName: `John_${i}`,
          lastName: `Doe_${i}`,
          updatedAt: new Date(Date.now() - i * 60000), // different update times
          experience: [],
          education: [],
          skills: [],
          projects: [],
          languages: [],
        });
      }
      await collection.insertMany(dummyDocs);
      console.log("\x1b[32m%s\x1b[0m", `✔ Successfully seeded 500 documents. New total: ${await collection.countDocuments()}`);
    }

    // 4. List Active Indexes
    console.log("\n\x1b[33m%s\x1b[0m", "--- Active Indexes on 'resumes' collection ---");
    const indexes = await collection.indexes();
    indexes.forEach((idx) => {
      console.log(`Name: ${idx.name.padEnd(25)} Keys: ${JSON.stringify(idx.key)}`);
    });

    // 5. Query 1: Find by userId and Sort by updatedAt (Compound Index test)
    console.log("\n\x1b[33m%s\x1b[0m", "--- Test 1: User Query & Sort { userId: 1, updatedAt: -1 } ---");
    
    // Execute explain
    const explainUserQuery = await collection
      .find({ userId: testUserId })
      .sort({ updatedAt: -1 })
      .explain("executionStats");

    const winningStage = explainUserQuery.queryPlanner.winningPlan.inputStage 
      ? explainUserQuery.queryPlanner.winningPlan.inputStage.stage 
      : explainUserQuery.queryPlanner.winningPlan.stage;
    
    const executionStats = explainUserQuery.executionStats;
    const isIndexed = winningStage === "IXSCAN" || (explainUserQuery.queryPlanner.winningPlan.inputStage && explainUserQuery.queryPlanner.winningPlan.inputStage.inputStage && explainUserQuery.queryPlanner.winningPlan.inputStage.inputStage.stage === "IXSCAN");

    console.log(`Query: { userId: "${testUserId}" } sorted by { updatedAt: -1 }`);
    console.log(`Plan Stage: ${winningStage}`);
    console.log(`Index Scan Used: ${isIndexed ? "\x1b[32mYES (IXSCAN)\x1b[0m" : "\x1b[31mNO (COLLSCAN - Table Scan)\x1b[0m"}`);
    console.log(`Total Docs Examined: ${executionStats.totalDocsExamined}`);
    console.log(`Documents Returned: ${executionStats.nReturned}`);
    console.log(`Explain Plan Latency: ${executionStats.executionTimeMillis} ms`);

    // Let's measure real latency by averaging 100 executions
    let totalTime = 0;
    const iterations = 100;
    for (let i = 0; i < iterations; i++) {
      const start = process.hrtime();
      await collection.find({ userId: testUserId }).sort({ updatedAt: -1 }).toArray();
      const diff = process.hrtime(start);
      totalTime += (diff[0] * 1e9 + diff[1]) / 1e6; // convert nanoseconds to milliseconds
    }
    const avgLatency = totalTime / iterations;
    console.log(`Average Query Latency (100 runs): ${avgLatency.toFixed(3)} ms`);
    if (avgLatency < 10) {
      console.log("\x1b[32m%s\x1b[0m", `✔ SUCCESS: Average query latency (${avgLatency.toFixed(3)}ms) is under 10ms!`);
    } else {
      console.log("\x1b[31m%s\x1b[0m", `✖ WARNING: Average query latency (${avgLatency.toFixed(3)}ms) is >= 10ms.`);
    }

    // 6. Query 2: Text Search Query (Text Index test)
    console.log("\n\x1b[33m%s\x1b[0m", "--- Test 2: Text Search Index { title: 'text', jobTitle: 'text' } ---");
    
    const explainTextQuery = await collection
      .find({ $text: { $search: "Software" } })
      .explain("executionStats");

    // Text search uses a complex plan, look for TEXT_MATCH or IXSCAN
    const textPlanStage = explainTextQuery.queryPlanner.winningPlan.stage;
    const hasTextIndex = textPlanStage === "TEXT_MATCH" || textPlanStage === "TEXT" || JSON.stringify(explainTextQuery).includes("TEXT");

    console.log(`Query: { $text: { $search: "Software" } }`);
    console.log(`Plan Stage: ${textPlanStage}`);
    console.log(`Text Index Used: ${hasTextIndex ? "\x1b[32mYES\x1b[0m" : "\x1b[31mNO\x1b[0m"}`);
    console.log(`Explain Plan Latency: ${explainTextQuery.executionStats.executionTimeMillis} ms`);

    let textTotalTime = 0;
    for (let i = 0; i < iterations; i++) {
      const start = process.hrtime();
      await collection.find({ $text: { $search: "Software" } }).toArray();
      const diff = process.hrtime(start);
      textTotalTime += (diff[0] * 1e9 + diff[1]) / 1e6;
    }
    const avgTextLatency = textTotalTime / iterations;
    console.log(`Average Text Search Latency (100 runs): ${avgTextLatency.toFixed(3)} ms`);
    if (avgTextLatency < 10) {
      console.log("\x1b[32m%s\x1b[0m", `✔ SUCCESS: Average text search latency (${avgTextLatency.toFixed(3)}ms) is under 10ms!`);
    } else {
      console.log("\x1b[31m%s\x1b[0m", `✖ WARNING: Average text search latency (${avgTextLatency.toFixed(3)}ms) is >= 10ms.`);
    }

    // 7. Cleanup Seeding if we want (optional, but keep it for test environment unless they want to clean up)
    console.log("\n\x1b[36m%s\x1b[0m", "==========================================================");
    console.log("To clean up test data later, you can run: db.resumes.deleteMany({ userId: 'perf_test_user_12345' }) in mongosh");
    console.log("\x1b[36m%s\x1b[0m", "==========================================================");

  } catch (error) {
    console.error("Benchmark failed with error:", error);
  } finally {
    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB.");
  }
}

runBenchmark();
