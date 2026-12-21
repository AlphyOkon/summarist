
import { useEffect, useState } from "react";

import SearchBar from "../components/SearchBar/SearchBar.jsx";
import SideBar from "../components/SideBar/SideBar.jsx";
import BookCard from "../components/BookCard/BookCard.jsx";
import { getBooks } from "../api/books.js";

function ForYou() {
  const [selectedBooks, setSelectedBooks] = useState([]);
  const [recommendedBooks, setRecommendedBooks] = useState([]);
  const [suggestedBooks, setSuggestedBooks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");

        const [selected, recommended, suggested] =
          await Promise.all([
            getBooks("selected"),
            getBooks("recommended"),
            getBooks("suggested"),
          ]);

        setSelectedBooks(selected);
        setRecommendedBooks(recommended);
        setSuggestedBooks(suggested);
      } catch (error) {
        console.error("Unable to load books:", error);
        setError("Unable to load books. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const renderBookSection = (title, books) => (
    <section className="book-section">
      <h2>{title}</h2>

      {books.length > 0 ? (
        <div className="book-section__list">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <p>No books available in this section.</p>
      )}
    </section>
  );

  return (
    <div className="dashboard">
      <SideBar />

      <main className="dashboard__main">
        <div className="dashboard__topbar">
          <div className="dashboard__header">
            <h1>For You</h1>
            <p>Discover your next favorite book and grow your knowledge.</p>
          </div>

          <SearchBar />
        </div>

        {loading ? (
          <div className="books-loading">
            Loading your books...
          </div>
        ) : error ? (
          <div className="books-error">
            {error}
          </div>
        ) : (
          <div className="books-content">
            {renderBookSection("Selected Books", selectedBooks)}
            {renderBookSection("Recommended For You", recommendedBooks)}
            {renderBookSection("Suggested Books", suggestedBooks)}
          </div>
        )}
      </main>
    </div>
  );
}

export default ForYou;
