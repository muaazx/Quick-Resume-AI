import mongoose from "mongoose";

let isConnected = false;

export const connectToDB = async () => {
  mongoose.set("strictQuery", true);

  if (!process.env.MONGODB_URL) {
    return console.error("MongoDB URL not found");
  }

  if (isConnected) {
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URL);
    isConnected = true;
    console.log("MongoDB connected");

    // Programmatically check and create MongoDB database view
    const db = mongoose.connection.db;
    if (db) {
      const viewName = "resume_analytics_view";
      const collections = await db.listCollections({ name: viewName }).toArray();
      if (collections.length === 0) {
        await db.createCollection(viewName, {
          viewOn: "resumes", // Define the source collection
          pipeline: [
            {
              $project: {
                userId: 1,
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
          ],
        });
        console.log(`Database view '${viewName}' created successfully.`);
      } else {
        console.log(`Database view '${viewName}' already exists.`);
      }
    }
  } catch (error) {
    console.error(error);
  }
};
