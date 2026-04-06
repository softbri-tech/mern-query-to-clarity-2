import { useEffect, useState } from "react";
import ArticleCard from "@/components/articles/ArticleCard";
import ArticleFilters from "@/components/articles/ArticleFilters";
import PaginationControls from "@/components/articles/PaginationControls";
import articleService from "@/services/article.service";
import type { Article, PaginationMeta } from "@/types/article.types";

const defaultFilters = {
    search: "",
    category: "all",
    status: "all",
    sortBy: "newest",
};

const ArticlesPage = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [filters, setFilters] = useState(defaultFilters);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState<PaginationMeta>({
        total: 0,
        page: 1,
        limit: 6,
        pages: 1,
    });
    const [isLoading, setIsLoading] = useState(true);

    const fetchArticles = async (pageOverride = page) => {
        try {
            setIsLoading(true);

            const params = {
                page: pageOverride,
                limit: 6,
                sortBy: filters.sortBy,
                ...(filters.search ? { search: filters.search } : {}),
                ...(filters.category !== "all" ? { category: filters.category } : {}),
                ...(filters.status !== "all" ? { status: filters.status } : {}),
            };

            const result = await articleService.getArticles(params);

            setArticles(result.items);
            setPagination(result.pagination);
        } catch (error) {
            console.error("Failed to fetch articles", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchArticles(1);
    }, []);

    const handleApplyFilters = async () => {
        setPage(1);
        await fetchArticles(1);
    };

    const handleReset = async () => {
        setFilters(defaultFilters);
        setPage(1);

        try {
            setIsLoading(true);
            const result = await articleService.getArticles({
                page: 1,
                limit: 6,
                sortBy: "newest",
            });

            setArticles(result.items);
            setPagination(result.pagination);
        } catch (error) {
            console.error("Failed to reset filters", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePageChange = async (nextPage: number) => {
        setPage(nextPage);
        await fetchArticles(nextPage);
    };

    return (
        <main className="min-h-screen bg-muted/30 p-6">
            <div className="mx-auto max-w-7xl space-y-6">
                <div>
                    <h1 className="text-3xl font-semibold">Query to Clarity</h1>
                    <p className="mt-2 text-muted-foreground">
                        Explore articles with filtering, sorting, and pagination.
                    </p>
                </div>

                <ArticleFilters
                    filters={filters}
                    onChange={setFilters}
                    onSubmit={handleApplyFilters}
                    onReset={handleReset}
                />

                <div className="text-sm text-muted-foreground">
                    {pagination.total} result{pagination.total === 1 ? "" : "s"} found
                </div>

                {isLoading ? (
                    <p>Loading articles...</p>
                ) : articles.length === 0 ? (
                    <div className="rounded-2xl border bg-background p-8 text-center text-muted-foreground">
                        No articles found for the selected filters.
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {articles.map((article) => (
                            <ArticleCard key={article._id} article={article} />
                        ))}
                    </div>
                )}

                <PaginationControls
                    page={pagination.page}
                    pages={pagination.pages}
                    onPageChange={handlePageChange}
                />
            </div>
        </main>
    );
};

export default ArticlesPage;