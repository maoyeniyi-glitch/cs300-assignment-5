import { Link, useSearchParams } from "react-router";

export default function BookSearch({ books }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const results = books.filter((book) =>
    `${book.title || ""} ${book.creator || ""}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <section>
      <h1>Search Books</h1>

      <label htmlFor="search">Search by title or author</label>

      <input
        id="search"
        type="search"
        value={query}
        placeholder="Search books..."
        onChange={(event) =>
          setSearchParams(
            event.target.value ? { q: event.target.value } : {}
          )
        }
      />

      <p role="status">{results.length} books found</p>

      {results.length === 0 ? (
        <p>No matching books found.</p>
      ) : (
        <ul>
          {results.map((book) => (
            <li key={book.id}>
              <Link to={`/books/${book.id}`}>
                {book.title || "Untitled book"}
              </Link>
              <p>Author: {book.creator || "Unknown"}</p>
              <p>Category: {book.category || "Uncategorized"}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}