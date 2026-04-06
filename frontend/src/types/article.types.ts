export interface Article {
    _id: string;
    title: string;
    content: string;
    category: string;
    tags: string[];
    status: "draft" | "published" | "archived";
    author: string;
    createdAt: string;
    updatedAt: string;
}

export interface ArticleQueryParams {
    search?: string;
    category?: string;
    status?: string;
    tag?: string;
    sortBy?: string;
    page?: number;
    limit?: number;
}

export interface PaginationMeta {
    total: number;
    page: number;
    limit: number;
    pages: number;
}

export interface PaginatedArticlesResponse {
    items: Article[];
    pagination: PaginationMeta;
}