import mongoose from "mongoose";

const pageSchema = new mongoose.Schema(
  {
    pageNumber: {
      type: Number,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
  },
  { _id: false },
);

const topicSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    sourcePages: [
      {
        type: Number,
      },
    ],
    evidence: {
      type: String,
      default: "",
    },
  },
  { _id: false },
);

const documentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    originalName: String,

    inputType: {
      type: String,
      enum: ["pdf", "text"],
      required: true,
    },

    totalPages: {
      type: Number,
      default: 0,
    },

    pageTexts: [pageSchema],

    topics: [topicSchema],

    processingStatus: {
      type: String,
      enum: ["completed"],
      default: "completed",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Document", documentSchema);
