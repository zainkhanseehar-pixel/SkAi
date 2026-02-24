import { Schema, model, models } from "mongoose";

const IncomeSchema = new Schema(
  {
    userId: { type: String, required: true },
    source: { type: String, required: true },
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const Income = models.Income || model("Income", IncomeSchema);
