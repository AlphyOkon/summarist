
import { Link } from "react-router-dom";
import "./BookCard.css";

function BookCard({ book }) {
  return (
    <Link
      to={`/book/${book.id}`}
      className="book-card"
    >
      <div className="book-card__image">
        <img
          src={book.imageLink}
          alt={book.title}
          loading="lazy"
        />
      </div>

      <div className="book-card__info">
        <h3>{book.title}</h3>
        <p className="book-card__author">
          {book.author}
        </p>

        <p className="book-card__subtitle">
          {book.subTitle}
        </p>

        <div className="book-card__details">
          <span>★ {book.averageRating}</span>
          <span>{book.type}</span>
        </div>

        <p className="book-card__ideas">
          {book.keyIdeas} key ideas
        </p>
      </div>
    </Link>
  );
}

export default BookCard;
