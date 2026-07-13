import { model, Schema } from "mongoose";

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
      maxLength: [50, " category name cannot exceed 50 characters"],
    },
    icon: {
      type: String,
      required: [true, "Category icon is required"],
      trim: true,
      default: "tag",
    },
    color: {
      type: String,
      default: "#888989",
      trim: true,
      match: [
        /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
        "Please provide a valid hex color code",
      ],
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

categorySchema.index({ isDefault: 1 });

const Category = model("Category", categorySchema);
export default Category;
