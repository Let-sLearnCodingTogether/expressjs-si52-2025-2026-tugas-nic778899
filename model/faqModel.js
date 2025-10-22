import mongoose from "mongoose";

const faqSchema = new mongoose.Schema(
  {
    pertanyaan: {
      type: String,
      trim: true,
      required: true,
    },
    jawaban: {
      type: String,
      trim: true,
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

const faqModel = mongoose.model("FAQ", faqSchema);

export default faqModel;