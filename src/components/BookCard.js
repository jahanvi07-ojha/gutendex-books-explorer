import React from "react";

function BookCard({ book }) {
  const readUrl =
    book.formats["text/html"] ||
    book.formats["application/pdf"] ||
    book.formats["application/epub+zip"] ||
    book.formats["text/plain"];

  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100 shadow">
        <img
          src={book.formats["image/jpeg"]}
          className="card-img-top"
          alt={book.title}
        />

        <div className="card-body d-flex flex-column">
          <h6 className="fw-bold">{book.title}</h6>

          <p className="text-muted small">
            {book.authors.map((a) => a.name).join(", ")}
          </p>

          <small className="mb-2">
            Languages: {book.languages.join(", ")}
          </small>

          {readUrl && (
            <a
              href={readUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success btn-sm mt-auto"
            >
              📖 Read Book
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookCard;



