import SearchBar from "../components/SearchBar/SearchBar.jsx";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import SideBar from "../components/SideBar/SideBar.jsx";
import { getBook } from "../api/books.js";

import "./Book.css";

function Book() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        setError("");

        const bookData = await getBook(id);
        setBook(bookData);
      } catch (error) {
        console.error("Unable to load book:", error);
        setError("Unable to load this book. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  return (
    <div className="dashboard">
      <SideBar />

      <main className="dashboard__main book-page">
            <div className="dashboard__topbar">
      <SearchBar />
    </div>
        {loading ? (
          <p>Loading book details...</p>
        ) : error ? (
          <p className="books-error">{error}</p>
        ) : book ? (
          <>
            <Link to="/for-you" className="book-back">
              ← Back to For You
            </Link>

            <section className="book-details">
              <div className="book-details__image">
                <img src={book.imageLink} alt={book.title} />
              </div>

              <div className="book-details__info">
                <span className="book-details__type">
                  {book.type}
                </span>

                <h1>{book.title}</h1>

                <h3>{book.subTitle}</h3>

                <p className="book-details__author">
                  By {book.author}
                </p>

                <div className="book-details__rating">
                  <span>★ {book.averageRating}</span>
                  <span>{book.totalRating} ratings</span>
                  <span>{book.keyIdeas} key ideas</span>
                </div>

                <div className="book-details__tags">
                  {book.tags?.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <Link
                  to={`/player/${book.id}`}
                  className="book-details__button"
                >
                  Start Listening
                </Link>

                {book.subscriptionRequired && (
                  <p className="book-details__subscription">
                    Subscription required to access this book.
                  </p>
                )}
              </div>
            </section>

            <section className="book-description">
              <h2>About This Book</h2>
              <p>{book.bookDescription}</p>
            </section>

            <section className="book-description">
              <h2>About the Author</h2>
              <p>{book.authorDescription}</p>
            </section>

            <section className="book-description">
              <h2>Book Summary</h2>
              <p className="book-summary">
                {book.summary}
              </p>
            </section>
          </>
        ) : null}
      </main>
    </div>
  );
}

export default Book;
