import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: String,
    email: { type: String, unique: true, required: true },
    password: String,
    image: String,
    provider: { type: String, default: "credentials" },
    profile: {
      skills: [String],
      budget: Number,
      goals: [String],
      timeAvailability: String,
      halalMode: { type: Boolean, default: true },
      language: { type: String, default: "en" }
    }
  },
  { timestamps: true }
);

export const User = models.User || model("User", UserSchema);
