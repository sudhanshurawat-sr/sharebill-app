import { Schema, model } from "mongoose";
const groupMemberSchema = new Schema(
  {
    group: {
      type: Schema.Types.ObjectId,
      ref: "Group",
      required: [true, " Group refrence is required"],
      index: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User refrence is required"],
      index: true,
    },
    role: {
      type: String,
      enum: ["OWNER", "ADMIN", " MEMBER"],
      default: "MEMBER",
    },
    joinedAt: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

groupMemberSchema.index({ group: 1, user: 1 }, { unique: true });

const GroupMember = model("GroupMember", groupMemberSchema);
export default GroupMember;
