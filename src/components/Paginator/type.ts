/**
 * Types for Paginator component
 */

export interface PaginatorProps {
  /** Current page number (0-indexed) */
  currentPage: number;
  /** Total number of pages */
  totalPages: number;
  /** Callback when page changes */
  onPageChange: (page: number) => void;
  /** Current page size */
  pageSize: number;
  /** Callback when page size changes */
  onPageSizeChange: (pageSize: number) => void;
  /** Whether pagination is in loading state */
  loading?: boolean;
}
