import { Button } from "@/components/ui/button";

interface PaginationControlsProps {
    page: number;
    pages: number;
    onPageChange: (page: number) => void;
}

const PaginationControls = ({
                                page,
                                pages,
                                onPageChange,
                            }: PaginationControlsProps) => {
    return (
        <div className="flex items-center justify-center gap-3">
            <Button
                variant="outline"
                onClick={() => onPageChange(page - 1)}
                disabled={page <= 1}
            >
                Previous
            </Button>

            <span className="text-sm text-muted-foreground">
        Page {page} of {pages || 1}
      </span>

            <Button
                variant="outline"
                onClick={() => onPageChange(page + 1)}
                disabled={page >= pages}
            >
                Next
            </Button>
        </div>
    );
};

export default PaginationControls;