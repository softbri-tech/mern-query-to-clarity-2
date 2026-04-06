import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface FiltersState {
    search: string;
    category: string;
    status: string;
    sortBy: string;
}

interface ArticleFiltersProps {
    filters: FiltersState;
    onChange: (filters: FiltersState) => void;
    onSubmit: () => void;
    onReset: () => void;
}

const ArticleFilters = ({
                            filters,
                            onChange,
                            onSubmit,
                            onReset,
                        }: ArticleFiltersProps) => {
    return (
        <div className="rounded-2xl border bg-background p-4 shadow-sm">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <Input
                    placeholder="Search articles..."
                    value={filters.search}
                    onChange={(e) =>
                        onChange({ ...filters, search: e.target.value })
                    }
                />

                <Select
                    value={filters.category}
                    onValueChange={(value) =>
                        onChange({ ...filters, category: value })
                    }
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All categories</SelectItem>
                        <SelectItem value="Backend">Backend</SelectItem>
                        <SelectItem value="Frontend">Frontend</SelectItem>
                        <SelectItem value="Database">Database</SelectItem>
                    </SelectContent>
                </Select>

                <Select
                    value={filters.status}
                    onValueChange={(value) =>
                        onChange({ ...filters, status: value })
                    }
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All statuses</SelectItem>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                </Select>

                <Select
                    value={filters.sortBy}
                    onValueChange={(value) =>
                        onChange({ ...filters, sortBy: value })
                    }
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="newest">Newest</SelectItem>
                        <SelectItem value="oldest">Oldest</SelectItem>
                        <SelectItem value="updated">Recently updated</SelectItem>
                        <SelectItem value="title-asc">Title A-Z</SelectItem>
                        <SelectItem value="title-desc">Title Z-A</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="mt-4 flex gap-3">
                <Button onClick={onSubmit}>Apply filters</Button>
                <Button variant="outline" onClick={onReset}>
                    Reset
                </Button>
            </div>
        </div>
    );
};

export default ArticleFilters;