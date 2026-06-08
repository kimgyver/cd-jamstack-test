type PaginationControlsProps = {
  page: number;
  totalPages: number | null;
  loading: boolean;
  hasNextPage: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJumpPage: (pageNumber: number) => void;
};

export function buildPageItems(
  currentPage: number,
  totalPages: number
): number[] {
  const windowSize = 10;
  const groupIndex = Math.floor((currentPage - 1) / windowSize);
  const start = groupIndex * windowSize + 1;
  const end = Math.min(totalPages, start + windowSize - 1);

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

export default function PaginationControls({
  page,
  totalPages,
  loading,
  hasNextPage,
  onPrev,
  onNext,
  onJumpPage
}: PaginationControlsProps) {
  const knownTotalPages = totalPages ?? page;
  const pageItems = buildPageItems(page, knownTotalPages);
  const groupStart = pageItems[0] ?? 1;
  const groupEnd = pageItems[pageItems.length - 1] ?? knownTotalPages;
  const isPrevDisabled = page === 1 || loading;
  const isNextDisabled = loading || !hasNextPage;
  const isFirstDisabled = isPrevDisabled;
  const isLastDisabled = loading || page >= knownTotalPages;

  return (
    <section aria-label="Pagination controls" className="pagination-panel">
      <div className="pagination-toolbar">
        <button
          type="button"
          className="control-button"
          onClick={() => onJumpPage(1)}
          disabled={isFirstDisabled}
        >
          First
        </button>
        <button
          type="button"
          className="control-button"
          onClick={onPrev}
          disabled={isPrevDisabled}
        >
          Prev
        </button>
        <p className="page-indicator" aria-live="polite" aria-atomic="true">
          Page <strong>{page}</strong>
          {totalPages ? ` of ${totalPages}` : ""}
        </p>
        <button
          type="button"
          className="control-button"
          onClick={onNext}
          disabled={isNextDisabled}
        >
          Next
        </button>
        <button
          type="button"
          className="control-button"
          onClick={() => onJumpPage(knownTotalPages)}
          disabled={isLastDisabled}
        >
          Last
        </button>
      </div>

      <nav aria-label="Page numbers" className="page-number-nav old-school">
        <span className="page-range-label" aria-hidden="true">
          {groupStart}-{groupEnd}
        </span>
        {pageItems.map(item => (
          <button
            key={item}
            type="button"
            className={`page-number-button ${item === page ? "is-active" : ""}`}
            onClick={() => onJumpPage(item)}
            aria-current={item === page ? "page" : undefined}
            disabled={loading && item === page}
          >
            {item}
          </button>
        ))}
      </nav>
    </section>
  );
}
