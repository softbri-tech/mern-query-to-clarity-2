import api from "./api.ts";
import type {
    Article,
    ArticleQueryParams,
    PaginatedArticlesResponse,
} from "../types/article.types";

class ArticleService {
    async getArticles(
        params?: ArticleQueryParams
    ): Promise<PaginatedArticlesResponse> {
        const response = await api.get<PaginatedArticlesResponse>("/articles", {
            params,
        });
        return response.data;
    }

    async getArticleById(id: string): Promise<Article> {
        const response = await api.get<Article>(`/articles/${id}`);
        return response.data;
    }
    
}

export default new ArticleService();