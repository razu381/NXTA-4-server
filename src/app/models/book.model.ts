import mongoose from "mongoose";
import { IBOOK } from "../interfaces/book interface";

let bookSchema = new mongoose.Schema<IBOOK>(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    genre: {
      type: String,
      enum: [
        "FICTION",
        "NON_FICTION",
        "SCIENCE",
        "HISTORY",
        "BIOGRAPHY",
        "FANTASY",
      ],
      required: true,
    },
    isbn: { type: String, required: true, unique: true },
    description: { type: String },
    copies: { type: Number, required: true, min: 0 },
    available: { type: Boolean, default: true },
  },
  { timestamps: true, versionKey: false }
);

bookSchema.pre("findOneAndUpdate", function (next) {
  const updatedData = this.getUpdate();
  if (updatedData && typeof updatedData.copies != "undefined") {
    updatedData.available = updatedData.copies > 0;
    this.setUpdate(updatedData);
  }
  next();
});

export let Book = mongoose.model("book", bookSchema);
