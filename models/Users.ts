
import mongoose, { Schema, Model } from "mongoose";

export interface IUsers {
  email: string;
  name: string;
  fname: string;
  password: string;
  status: string;
}

const userSchema = new Schema<IUsers>(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    fname: {
      type: String,
      required: [true, "Father name is required"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    status: {
      type: String,
      required: [true, "Status is required"],
    },
  },
  { timestamps: true }
);

// Explicitly specify collection name: Users
const User: Model<IUsers> =
  mongoose.models.User ||
  mongoose.model<IUsers>("User", userSchema, "Users");

export default User;
