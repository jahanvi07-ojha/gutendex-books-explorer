import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./styles/App.css";

import BookCard from "./components/BookCard";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";

const API = "https://gutendex.com/books";

const GENRES = [
  "Science Fiction",
  "Romance",
  "History",
  "Philosophy",
  "Fantasy",
  "Adventure",
  "Mystery",
];

function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [author, setAuthor] = useState("");
  const [language, setLanguage] = useState("");
  const [next, setNext] = useState(null);
  const [prev, setPrev] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState(null);

  const fetchBooks = async (url = API) => {
    try {
      setLoading(true);
      const res = await axios.get(url);
      setBooks(res.data.results);
      setNext(res.data.next);
      setPrev(res.data.previous);
    } catch {
      toast.error("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleGenreSelect = (genre) => {
    setSelectedGenre(genre);
    fetchBooks(`${API}?topic=${genre}`);
  };

  const filteredBooks = books.filter((book) => {
    const titleMatch = book.title.toLowerCase().includes(search.toLowerCase());
    const authorMatch = author
      ? book.authors.some((a) =>
          a.name.toLowerCase().includes(author.toLowerCase())
        )
      : true;
    const langMatch = language
      ? book.languages.includes(language)
      : true;

    return titleMatch && authorMatch && langMatch;
  });

  return (
    <div className="app-container">
      <ToastContainer />

      {/* ================== MAIN HEADER ================== */}
      <div className="app-main-header">
        <h1 className="app-main-title">📚 Gutendex Books Explorer</h1>
        <p className="app-subtitle">
          Discover free books by genre, author, language & more
        </p>
      </div>

      {/* ================== PAGE 1: GENRE SELECTION ================== */}
      {!selectedGenre && (
        <>
          <div className="text-center">
            <div className="section-heading">Choose a Genre</div>
          </div>

          <div className="row justify-content-center mt-4">
            {GENRES.map((genre) => (
              <div key={genre} className="col-md-3 mb-3">
                <button
                  className="btn btn-warning w-100 fw-bold"
                  onClick={() => handleGenreSelect(genre)}
                >
                  {genre}
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ================== PAGE 2: BOOK LIST ================== */}
      {selectedGenre && (
        <>
          <div className="text-center mb-4">
            <div className="section-heading">
              📖 {selectedGenre} Books
            </div>
            <div>
              <button
                className="btn btn-light mt-3"
                onClick={() => setSelectedGenre(null)}
              >
                ⬅ Back to Genres
              </button>
            </div>
          </div>

          <SearchBar
            search={search}
            setSearch={setSearch}
            author={author}
            setAuthor={setAuthor}
            language={language}
            setLanguage={setLanguage}
          />

          {loading ? (
            <div className="text-center text-light mt-5">
              <div className="spinner-border text-warning"></div>
            </div>
          ) : (
            <div className="row">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}

          <Pagination next={next} prev={prev} fetchBooks={fetchBooks} />
        </>
      )}
    </div>
  );
}

export default App;










