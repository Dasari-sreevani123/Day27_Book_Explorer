import React, { useState, useEffect } from "react";

const BookExplorer = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("all");
  const [sort, setSort] = useState("none");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch books whenever language/search/sort changes
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError("");

      try {
        let url = "https://gutendex.com/books";

        // If language selected
        if (language !== "all") {
          url += `?languages=${language}`;
        }

        // If searching
        if (search.trim() !== "") {
          url += language === "all" ? `?search=${search}` : `&search=${search}`;
        }

        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch books");

        const data = await res.json();
        let result = data.results;

        // Sort by popularity (download count)
        if (sort === "popularity") {
          result.sort((a, b) => b.download_count - a.download_count);
        }

        setBooks(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [search, language, sort]);

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">📚 Public Domain Book Explorer</h1>

      {/* Filters */}
      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4 mb-2">
          <select
            className="form-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="all">🌍 All Languages</option>
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="es">Spanish</option>
            <option value="el">Greek</option>
            <option value="it">Italian</option>
            <option value="pt">Portuguese</option>
          </select>
        </div>

        <div className="col-md-4 mb-2">
          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="none">Sort</option>
            <option value="popularity">Sort by Popularity</option>
          </select>
        </div>
      </div>

      {/* Loading */}
      {loading && <p className="text-center">Loading books...</p>}

      {/* Error */}
      {error && (
        <div className="text-center text-danger">
          <p>⚠️ {error}</p>
          <button
            className="btn btn-danger"
            onClick={() => setSearch(search)} // retry
          >
            Retry
          </button>
        </div>
      )}

      {/* Books List */}
      <div className="row">
        {!loading &&
          !error &&
          books.map((book) => (
            <div key={book.id} className="col-md-3 mb-4">
              <div className="card h-100 shadow-sm">
                {book.formats["image/jpeg"] && (
                  <img
                    src={book.formats["image/jpeg"]}
                    className="card-img-top"
                    alt={book.title}
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body">
                  <h6
                    className="card-title fw-bold text-truncate"
                    title={book.title}
                  >
                    {book.title}
                  </h6>
                  <p className="text-muted mb-1" style={{ fontSize: "14px" }}>
                    {book.authors.length > 0
                      ? book.authors[0].name
                      : "Unknown Author"}
                  </p>
                  <p className="badge bg-secondary">
                    {book.languages.join(", ")}
                  </p>
                  <p className="text-success fw-bold">
                    📥 {book.download_count} downloads
                  </p>
                </div>
              </div>
            </div>
          ))}

        {!loading && !error && books.length === 0 && (
          <p className="text-center text-muted">No books found.</p>
        )}
      </div>
    </div>
  );
};

export default BookExplorer;
