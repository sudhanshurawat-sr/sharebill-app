import { model, Schema } from "mongoose";

const activitySchema = new Schema(
  {
    group: {
      type: Schema.Types.ObjectId,
      ref: "Group",
      default: null,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User who initiated the action is required"],
    },
    action: {
      type: String,
      enum: [
        "GROUP_CREATED",
        "GROUP_UPDATED",
        "GROUP_DELETED",
        "MEMBER_ADDED",
        "MEMBER_REMOVED",
        "EXPENSE_CREATED",
        "EXPENSE_UPDATED",
        "EXPENSE_DELETED",
        "SETTLEMENT_CREATED",
        "SETTLEMENT_UPDATED",
      ],
      required: [true, "Activity action type is required"],
    },
    metadata: {
      type: Schema.Types.ObjectId,
      default: {},
    },
  },
  {
    timestamps: { createdAt: true, updateAt: false },
  },
);
activitySchema.index({ group: 1 });
activitySchema.index({ user: 1 });
activitySchema.index({ created: -1 });

const Activity = model("Activity", activitySchema);
export default Activity;
