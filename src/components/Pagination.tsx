interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isFetching: boolean;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  isFetching,
}: PaginationProps) {
  return (
    <nav className="pagination" aria-label="Sidnavigering">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || isFetching}
        className="page-btn"
        aria-label="Föregående sida"
      >
        ← Föregående
      </button>

      <span className="page-info" aria-current="page">
        Sida <strong>{currentPage}</strong> av <strong>{totalPages}</strong>
      </span>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages || isFetching}
        className="page-btn"
        aria-label="Nästa sida"
      >
        Nästa →
      </button>
    </nav>
  );
}
