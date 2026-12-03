import { useState } from "react";
import { Link } from "react-router-dom";

const INITIAL_NOTES = [
  {
    id: 1,
    title: "Which theme should we pick?",
    category: "Ideas",
    updatedAt: "Jul 30, 2026 6:54 PM",
  },
  {
    id: 2,
    title: "Project making week",
    category: "Personal",
    updatedAt: "Jul 30, 2026 6:54 PM",
  },
  {
    id: 3,
    title: "Assignment Sheets",
    category: "Work",
    updatedAt: "Jul 30, 2026 6:57 PM",
  },
];

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#ffffff",
    color: "#1f2937",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    textAlign: "left",
  },
  topNav: {
    backgroundColor: "#1976d2",
    color: "#ffffff",
    padding: "0 20px",
  },
  navInner: {
    maxWidth: "1040px",
    margin: "0 auto",
    height: "46px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  brand: {
    fontWeight: 500,
    fontSize: "14px",
    whiteSpace: "nowrap",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "11px",
    fontWeight: 500,
    letterSpacing: "0.4px",
  },
  navLink: {
    color: "#ffffff",
    textDecoration: "none",
    padding: "4px 8px",
    borderRadius: "4px",
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    whiteSpace: "nowrap",
  },
  activeLink: {
    backgroundColor: "rgba(255, 255, 255, 0.16)",
  },
  main: {
    maxWidth: "780px",
    margin: "26px auto",
    padding: "0 20px",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "18px",
    gap: "16px",
    flexWrap: "wrap",
  },
  heading: {
    margin: 0,
    fontSize: "20px",
    fontWeight: 400,
    color: "#111827",
  },
  filters: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  filterBox: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
  },
  floatingLabel: {
    position: "absolute",
    top: "-7px",
    left: "8px",
    backgroundColor: "#ffffff",
    padding: "0 4px",
    fontSize: "10px",
    color: "#6b7280",
    lineHeight: 1.2,
    zIndex: 1,
  },
  select: {
    minWidth: "130px",
    padding: "8px 10px",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    backgroundColor: "#ffffff",
    color: "#111827",
    colorScheme: "light",
    fontSize: "12px",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "14px",
  },
  card: {
    border: "1px solid #eceff1",
    borderRadius: "4px",
    padding: "14px",
    backgroundColor: "#ffffff",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "8px",
  },
  cardTitle: {
    margin: 0,
    fontSize: "13px",
    fontWeight: 500,
    color: "#111827",
    lineHeight: 1.35,
  },
  badge: {
    display: "inline-block",
    fontSize: "10px",
    padding: "2px 8px",
    borderRadius: "999px",
    backgroundColor: "#f3f4f6",
    color: "#4b5563",
  },
  dateText: {
    margin: 0,
    fontSize: "10px",
    color: "#6b7280",
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "2px",
    fontSize: "10px",
    fontWeight: 600,
    letterSpacing: "0.3px",
  },
  editLink: {
    color: "#1976d2",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "3px",
  },
  deleteBtn: {
    background: "none",
    border: "none",
    padding: 0,
    color: "#d32f2f",
    fontSize: "10px",
    fontWeight: 600,
    letterSpacing: "0.3px",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "3px",
  },
};

function HomePage() {
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("lastUpdated");

  const visibleNotes = notes
    .filter((note) =>
      selectedCategory === "All" ? true : note.category === selectedCategory,
    )
    .sort((a, b) =>
      sortBy === "title" ? a.title.localeCompare(b.title) : a.id - b.id,
    );

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div style={styles.page}>
      <header style={styles.topNav}>
        <div style={styles.navInner}>
          <span style={styles.brand}>My Notes App</span>
          <nav style={styles.navLinks}>
            <Link to="/" style={{ ...styles.navLink, ...styles.activeLink }}>
              <span>≣</span>
              <span>ALL NOTES</span>
            </Link>
            <Link to="/n/new" style={styles.navLink}>
              <span>+ ADD NOTE</span>
            </Link>
            <Link to="/categories" style={styles.navLink}>
              <span>❖</span>
              <span>CATEGORIES</span>
            </Link>
          </nav>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.headerRow}>
          <h2 style={styles.heading}>All Notes ({visibleNotes.length})</h2>

          <div style={styles.filters}>
            <div style={styles.filterBox}>
              <span style={styles.floatingLabel}>Category</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={styles.select}
              >
                <option value="All">All Categories</option>
                <option value="Ideas">Ideas</option>
                <option value="Personal">Personal</option>
                <option value="Work">Work</option>
              </select>
            </div>

            <div style={styles.filterBox}>
              <span style={styles.floatingLabel}>Sort By</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={styles.select}
              >
                <option value="lastUpdated">Last Updated</option>
                <option value="title">Title</option>
              </select>
            </div>
          </div>
        </div>

        <div style={styles.grid}>
          {visibleNotes.map((note) => (
            <article key={note.id} style={styles.card}>
              <h3 style={styles.cardTitle}>{note.title}</h3>
              <span style={styles.badge}>{note.category}</span>
              <p style={styles.dateText}>{note.updatedAt}</p>
              <div style={styles.actions}>
                <Link to={`/n/${note.id}`} style={styles.editLink}>
                  <span>✎</span>
                  <span>EDIT</span>
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(note.id)}
                  style={styles.deleteBtn}
                >
                  <span>🗑</span>
                  <span>DELETE</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default HomePage;
