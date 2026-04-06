import articleRepository from "../repositories/article.repository.js";
import articleQueryService from "./article.query.service.js";
import ApiError from "../utils/api.error.js";

class ArticleService {
    async createArticle(data) {
        const { title, content, category, tags, status, author } = data;

        if (!title || !content || !category || !author) {
            throw new ApiError(400, "Title, content, category, and author are required");
        }

        const normalizedTags = Array.isArray(tags)
            ? tags
            : typeof tags === "string"
                ? tags.split(",").map((tag) => tag.trim()).filter(Boolean)
                : [];

        return articleRepository.create({
            title,
            content,
            category,
            tags: normalizedTags,
            status,
            author,
        });
    }

    async getArticles(queryParams) {
        return articleQueryService.execute(queryParams);
    }

    async getArticleById(id) {
        const article = await articleRepository.findById(id);

        if (!article) {
            throw new ApiError(404, "Article not found");
        }

        return article;
    }

    async updateArticle(id, data) {
        const article = await articleRepository.findById(id);

        if (!article) {
            throw new ApiError(404, "Article not found");
        }

        const updatedData = { ...data };

        if (typeof updatedData.tags === "string") {
            updatedData.tags = updatedData.tags
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean);
        }

        return articleRepository.updateById(id, updatedData);
    }

    async deleteArticle(id) {
        const article = await articleRepository.findById(id);

        if (!article) {
            throw new ApiError(404, "Article not found");
        }

        await articleRepository.deleteById(id);

        return { message: "Article deleted successfully" };
    }
}

export default new ArticleService();