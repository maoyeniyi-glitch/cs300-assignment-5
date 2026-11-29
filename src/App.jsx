import { Routes, Route, NavLink, Link } from "react-router";
import "./styles.css";

export default function App() {
  return (
    <main>
      <nav>
        <NavLink to="/">Home</NavLink>{" | "}
        <NavLink to="/books">All Books</NavLink>{" | "}
        <NavLink to="/search">Search</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<h1>Book Catalog</h1>} />
        <Route path="/books" element={<h1>All Books</h1>} />
        <Route path="/search" element={<h1>Search Books</h1>} />
        <Route path="/books/:id" element={<h1>Book Details</h1>} />

        <Route
          path="*"
          element={
            <div>
              <h1>Page not found</h1>
              <Link to="/books">Back to All Books</Link>
            </div>
          }
        />
      </Routes>
    </main>
  );
}