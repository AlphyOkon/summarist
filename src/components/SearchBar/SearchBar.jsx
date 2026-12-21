
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineSearch, HiX } from "react-icons/hi";

import "./SearchBar.css";

function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (!searchTerm.trim()) {
      setBooks([]);
      setError("");
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBooksByAuthorOrTitle?search=${encodeURIComponent(searchTerm.trim())}`
        );

        if (!response.ok) {
          throw new Error("Search request failed.");
        }

        const data = await response.json();

        setBooks(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Book search failed:", error);
        setError("Unable to search books. Please try again.");
        setBooks([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const openBook = (bookId) => {
    setSearchTerm("");
    setBooks([]);
    navigate(`/book/${bookId}`);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setBooks([]);
    setError("");
  };

  return (
    <div className="search-bar">
      <div className="search-bar__input-wrapper">
        <HiOutlineSearch className="search-bar__icon" />

        <input
          type="text"
          placeholder="Search books or authors..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        {searchTerm && (
          <button
            className="search-bar__clear"
            onClick={clearSearch}
            aria-label="Clear search"
          >
            <HiX />
          </button>
        )}
      </div>

      {searchTerm.trim() && (
        <div className="search-bar__results">
          {loading ? (
            <p className="search-bar__message">Searching books...</p>
          ) : error ? (
            <p className="search-bar__message search-bar__error">
              {error}
            </p>
          ) : books.length > 0 ? (
            books.map((book) => (
              <button
                key={book.id}
                className="search-bar__result"
                onClick={() => openBook(book.id)}
              >
                <img src={book.imageLink} alt={book.title} />

                <div>
                  <h4>{book.title}</h4>
                  <p>{book.author}</p>
                </div>
              </button>
            ))
          ) : (
            <p className="search-bar__message">
              No books found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
