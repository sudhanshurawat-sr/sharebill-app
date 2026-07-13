import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";

const notificationPreferencesSchema = new Schema(
  {
    email: {
      type: Boolean,
      default: true,
    },
    push: {
      type: Boolean,
      default: true,
    },
    inApp: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false },
);

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: [true, "full name is required"],
      trim: true,
      maxLength: [100, "full name cannot exceed 100 characters"],
    },
    username: {
      type: String,
      required: [true, "username is required"],
      unique: true,
      trim: true,
      lowercase: true,
      minlength: [3, "username must be at least 3 character"],
      maxLength: [30, "username cannot exceed 30 characters"],
      match: [
        /^[a-zA-Z0-9_.]+$/,
        "username can only contain alphanumeric character, underscores, and periods",
      ],
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please provide a valid email address",
      ],
    },
    password: {
      type: String,
      required: [true, "password is required"],
      minlength: [6, "password must be at least 6 characters long"],
      select: false,
    },
    avatar: {
      type: String,
      default: "",
    },
    phoneNumber: {
      type: String,
      default: "INR",
      uppercase: true,
      trim: true,
      maxLength: [
        3,
        "currency code must be exactly 3 character (e.g., USD, INR)",
      ],
      minlength: [
        3,
        "currency code must be exactly 3 character (e.g., USD, INR)",
      ],
    },
    timezone: {
      type: String,
      default: "UTC",
      trim: true,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    lastLoginAt: {
      type: Date,
    },
    notificationPreferences: {
      type: notificationPreferencesSchema,
      default: () => ({}),
    },
    friends: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    status: {
      type: String,
      enum: ["ACTIVE", "SUSPENDED"],
      default: "ACTIVE",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (error) {
    throw error;
  }
});
userSchema.methods.comparePassword = async function (candidtePassword) {
  return bcrypt.compare(candidtePassword, this.password);
};

userSchema.virtual("memberships", {
  ref: "GroupMember",
  localField: "_id",
  foreignField: "user",
});
const User = model("User", userSchema);
export default User;
