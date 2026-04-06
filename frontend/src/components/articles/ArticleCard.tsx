import type {Article} from "../../types/article.types.ts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ArticleCardProps {
    article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
    return (
        <Card className="h-full transition hover:shadow-md">
            <CardHeader className="space-y-2">
                <div className="flex flex-wrap gap-2">
          <span className="rounded-full border px-2 py-1 text-xs">
            {article.category}
          </span>
                    <span className="rounded-full bg-muted px-2 py-1 text-xs capitalize">
            {article.status}
          </span>
                </div>

                <CardTitle className="line-clamp-2 text-xl">{article.title}</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
                <p className="line-clamp-4 text-sm text-muted-foreground">
                    {article.content}
                </p>

                <div className="flex flex-wrap gap-2">
                    {article.tags?.map((tag) => (
                        <span key={tag} className="rounded-full bg-muted px-2 py-1 text-xs">
              #{tag}
            </span>
                    ))}
                </div>

                <p className="text-xs text-muted-foreground">
                    By {article.author}
                </p>
            </CardContent>
        </Card>
    );
};

export default ArticleCard;