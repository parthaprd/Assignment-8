import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

// Create MongoDB client (connection is lazy)
const mongoClient = new MongoClient(process.env.MONGODB_URI || "mongodb://localhost:27017/library");

export const auth = betterAuth({
  database: mongodbAdapter(mongoClient.db("library")),

  secret: process.env.BETTER_AUTH_SECRET,

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false, // Disabled for convenience during development
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },

  trustedOrigins: [
    "http://localhost:3000",
    "https://assignment-8-sable-ten.vercel.app",
    process.env.BETTER_AUTH_URL || "http://localhost:3000",
  ],

  user: {
    additionalFields: {
      image: {
        type: "string",
        required: false,
      },
    },
  },
});
