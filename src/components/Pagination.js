import React from "react";

function Pagination({ next, prev, fetchBooks }) {
  return (
    <div className="d-flex justify-content-center gap-3 my-4">
      {prev && (
        <button className="btn btn-light" onClick={() => fetchBooks(prev)}>
          ⬅ Previous
        </button>
      )}
      {next && (
        <button className="btn btn-light" onClick={() => fetchBooks(next)}>
          Next ➡
        </button>
      )}
    </div>
  );
}

export default Pagination;
