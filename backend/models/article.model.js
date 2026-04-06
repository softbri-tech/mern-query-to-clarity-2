import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        content: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            required: true,
            trim: true,
        },
        tags: {
            type: [String],
            default: [],
        },
        status: {
            type: String,
            enum: ["draft", "published", "archived"],
            default: "draft",
        },
        author: {
            type: String,
            required: true,
            trim: true,
        },
    },
    { timestamps: true }
);

articleSchema.index({ title: "text", content: "text" });

const Article = mongoose.model("Article", articleSchema);

export default Article;