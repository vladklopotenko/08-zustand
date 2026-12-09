import ReactPaginate from "react-paginate";
import css from "./Pagination.module.css";
interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}
export default function Pagination({
  page,
  totalPages,
  onChange,
}: PaginationProps) {
  if (totalPages < 2) return null;
  return (
    <ReactPaginate
      pageCount={totalPages}
      pageRangeDisplayed={3}
      marginPagesDisplayed={1}
      forcePage={Math.min(page, totalPages) - 1}
      onPageChange={({ selected }) => onChange(selected + 1)}
      previousLabel="‹"
      nextLabel="›"
      breakLabel="…"
      containerClassName={css.pagination}
      activeClassName={css.active}
    />
  );
}
