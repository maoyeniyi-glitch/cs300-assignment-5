import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  NavLink,
  Link,
  useParams
} from "react-router";
import BookSearch from "./BookSearch.jsx";
import "./styles.css";

function BookList({ books }) {
  return (
    <section>
      <h1>All Books</h1>

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/books/${book.id}`}>
              {book.title || "Untitled book"}
            </Link>
            <p>Author: {book.creator || "Unknown"}</p>
            <p>Category: {book.category || "Uncategorized"}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function BookDetails({ books }) {
  const { id } = useParams();
  const book = books.find((item) => item.id === id);

  if (!book) {
    return (
      <section>
        <h1>Book not found</h1>
        <Link to="/books">Back to All Books</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>{book.title || "Untitled book"}</h1>
      <p>Author: {book.creator || "Unknown"}</p>
      <p>Category: {book.category || "Uncategorized"}</p>
      <p>
        Reading time:{" "}
        {book.minutes != null
          ? `${book.minutes} minutes`
          : "Not available"}
      </p>
      <p>{book.description || "No description available."}</p>
      <Link to="/books">Back to All Books</Link>
    </section>
  );
}

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadBooks() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}data/books.json`
        );

        if (!response.ok) {
          throw new Error("Unable to load books.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid book data.");
        }

        if (!ignore) {
          setBooks(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadBooks();

    return () => {
      ignore = true;
    };
  }, [retry]);

  function showData(content) {
    if (loading) {
      return <p role="status">Loading books...</p>;
    }

    if (error) {
      return (
        <section>
          <p role="alert">{error}</p>
          <button onClick={() => setRetry((value) => value + 1)}>
            Retry
          </button>
        </section>
      );
    }

    if (books.length === 0) {
      return <p role="status">No books available.</p>;
    }

    return content;
  }

  return (
    <main>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>{" | "}
        <NavLink to="/books">All Books</NavLink>{" | "}
        <NavLink to="/search">Search</NavLink>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <section>
              <h1>Book Catalog</h1>
              <p>Discover books and explore the collection.</p>
              <Link to="/books">Browse Books</Link>
            </section>
          }
        />

        <Route
          path="/books"
          element={showData(<BookList books={books} />)}
        />

        <Route
          path="/books/:id"
          element={showData(<BookDetails books={books} />)}
        />

        <Route
          path="/search"
          element={showData(<BookSearch books={books} />)}
        />

        <Route
          path="*"
          element={
            <section>
              <h1>Page not found</h1>
              <Link to="/books">Back to All Books</Link>
            </section>
          }
        />
      </Routes>
    </main>
  );
}