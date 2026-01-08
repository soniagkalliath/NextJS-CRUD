import mongoose, { Schema, model, models } from "mongoose";

export interface IPost {
  title: string;
  description: string;
}

const PostSchema = new Schema<IPost>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export default models.posts || model<IPost>("posts", PostSchema);
