<div className="d-flex gap-2 mb-4">
  <button
    className={`btn btn-toggle ${view === "list" ? "active" : ""}`}
    onClick={() => setView("list")}
  >
    List View
  </button>

  <button
    className={`btn btn-toggle ${view === "card" ? "active" : ""}`}
    onClick={() => setView("card")}
  >
    Card View
  </button>
</div>
