import { searchDocuments } from "../../services/searchService";

const SearchFrame = ({
  query,
  setQuery,
  results,
  setResults,
  loading,
  setLoading,
  error,
  setError,
  hasSearched,
  setHasSearched,
}) => {
  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setHasSearched(true);
    setResults([]);

    try {
      const res = await searchDocuments(query);
      setResults(res.results || []);
    } catch (err) {
      setError(err?.response?.data?.msg || "Search failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-frame">
      <div className="search-input-wrapper">
        <div className="search-input-group">
          <input
            type="text"
            placeholder="Search across your documents..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {query && (
            <span
              className="clear-search"
              onClick={() => {
                setQuery("");
                setResults([]);
                setHasSearched(false);
              }}
            >
              ✕
            </span>
          )}
        </div>

        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className={`search-results ${results.length ? "has-results" : ""}`}>
        {!query.trim() && !loading && !hasSearched && (
          <div className="search-empty-state">
            <img
              src="Search.png"
              alt="Search your documents"
              className="search-sticker"
            />
          </div>
        )}

        {!loading && hasSearched && results.length === 0 && !error && (
          <p style={{ fontSize: "0.9rem", color: "#6b7280" }}>
            No results found.
          </p>
        )}

        {results.map((item, index) => (
          <div className="search-result-card" key={index}>
            <div className="result-meta">
              <span className="doc-name">{item.document_name}</span>
              <span className="chunk-index">• Chunk {item.chunk_index}</span>
            </div>
            <p className="result-text">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchFrame;