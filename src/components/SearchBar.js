import React from "react";

function SearchBar({ search, setSearch, author, setAuthor, language, setLanguage }) {
  return (
    <div className="card p-3 mb-4 shadow">
      <div className="row">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search by author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-control"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="">All Languages</option>
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="es">Spanish</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;

