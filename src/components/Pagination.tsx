import "./Pagination.css";

interface PaginationProps {
    onPrevious: () => void;
    onNext: () => void;
    hasPrevious: boolean;
    hasNext: boolean;
    currentPage?: number;
}

const Pagination = ({
    onPrevious,
    onNext,
    hasPrevious,
    hasNext,
    currentPage = 1
}: PaginationProps) => {
    return (
        <nav className="pagination-container" aria-label="Characters pagination">
            {/* Previous Button */}
            <button
                className="pagination-button"
                onClick={onPrevious}
                disabled={!hasPrevious}
                aria-label="Go to previous page"
            >
                <span className="pagination-arrow">←</span>
                <span>Previous</span>
            </button>

            {/* Current Page Badge */}
            <div className="page-indicator-badge">
                <span>Page</span>
                <span className="page-number-active">{currentPage}</span>
            </div>

            {/* Next Button */}
            <button
                className="pagination-button"
                onClick={onNext}
                disabled={!hasNext}
                aria-label="Go to next page"
            >
                <span>Next</span>
                <span className="pagination-arrow">→</span>
            </button>
        </nav>
    );
};

export default Pagination;
