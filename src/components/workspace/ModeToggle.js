const ModeToggle = ({ activeMode, onChange }) => {
  return (
    <div className="mode-toggle">
      <div className={`mode-indicator ${activeMode}`} />

      <button
        className={activeMode === "search" ? "active" : ""}
        onClick={() => onChange("search")}
      >
        Search
      </button>

      <button
        className={activeMode === "ask" ? "active" : ""}
        onClick={() => onChange("ask")}
      >
        Ask
      </button>
    </div>
  );
};

export default ModeToggle;