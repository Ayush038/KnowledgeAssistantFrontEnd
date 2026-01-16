import { useState } from "react";
import Navbar from "../components/Navbar";
import UploadCard from "../components/workspace/UploadCard";
import ModeToggle from "../components/workspace/ModeToggle";
import SearchFrame from "../components/workspace/SearchFrame";
import AskFrame from "../components/workspace/AskFrame";

const Workspace = () => {
  const [activeMode, setActiveMode] = useState("search");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  return (
    <>
      <Navbar />

      <div className="workspace">
        <UploadCard />

        <ModeToggle
          activeMode={activeMode}
          onChange={setActiveMode}
        />

        <div className="workspace-frame">
          {activeMode === "search" ? (
            <SearchFrame
              query={query}
              setQuery={setQuery}
              results={results}
              setResults={setResults}
              loading={loading}
              setLoading={setLoading}
              error={error}
              setError={setError}
              hasSearched={hasSearched}
              setHasSearched={setHasSearched}
            />
          ) : (
            <AskFrame />
          )}
        </div>
      </div>
    </>
  );
};

export default Workspace;