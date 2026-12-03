import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fa",
    color: "#1f2937",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  topNav: {
    backgroundColor: "#1976d2",
    color: "#ffffff",
    padding: "0 24px",
  },
  navInner: {
    maxWidth: "1120px",
    margin: "0 auto",
    height: "52px",
    display: "flex",
    alignItems: "center",
    gap: "24px",
  },
  brand: {
    fontWeight: 600,
    fontSize: "15px",
  },
  navLinks: {
    display: "flex",
    gap: "16px",
    fontSize: "11px",
    fontWeight: 600,
    letterSpacing: "0.4px",
  },
  navLink: {
    color: "#ffffff",
    textDecoration: "none",
    padding: "5px 8px",
    borderRadius: "4px",
  },
  activeLink: {
    backgroundColor: "rgba(255, 255, 255, 0.18)",
  },
  main: {
    maxWidth: "760px",
    margin: "28px auto",
    padding: "0 20px",
  },
  pageTitle: {
    margin: "0 0 18px",
    fontSize: "20px",
    fontWeight: 500,
    color: "#111827",
    textAlign: "left",
  },
  card: {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "6px",
    padding: "20px",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.04)",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "6px",
    marginBottom: "16px",
    width: "100%",
  },
  label: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#374151",
    textAlign: "left",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "9px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    fontSize: "13px",
    backgroundColor: "#ffffff",
    color: "#111827",
    colorScheme: "light",
    textAlign: "left",
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    padding: "10px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    fontSize: "13px",
    backgroundColor: "#ffffff",
    color: "#111827",
    colorScheme: "light",
    textAlign: "left",
    minHeight: "140px",
    resize: "vertical",
    fontFamily: "inherit",
  },
  actions: {
    display: "flex",
    gap: "10px",
    justifyContent: "flex-end",
    width: "100%",
  },
  cancelBtn: {
    padding: "8px 14px",
    borderRadius: "4px",
    border: "1px solid #d1d5db",
    backgroundColor: "#ffffff",
    color: "#374151",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
  },
  saveBtn: {
    padding: "8px 16px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#1976d2",
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
  },
};

function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === "new";

  const [title, setTitle] = useState(isNew ? "" : `Note #${id}`);
  const [category, setCategory] = useState("Personal");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div style={styles.page}>
      <header style={styles.topNav}>
        <div style={styles.navInner}>
          <span style={styles.brand}>My Notes App</span>
          <nav style={styles.navLinks}>
            <Link to="/" style={styles.navLink}>
              ALL NOTES
            </Link>
            <Link
              to="/n/new"
              style={{ ...styles.navLink, ...styles.activeLink }}
            >
              + ADD NOTE
            </Link>
            <Link to="/categories" style={styles.navLink}>
              CATEGORIES
            </Link>
          </nav>
        </div>
      </header>

      <main style={styles.main}>
        <h2 style={styles.pageTitle}>{isNew ? "Add New Note" : "Edit Note"}</h2>

        <form onSubmit={handleSubmit} style={styles.card}>
          <div style={styles.field}>
            <label style={styles.label}>Title</label>
            <input
              type="text"
              placeholder="Enter note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={styles.input}
            >
              <option value="Personal">Personal</option>
              <option value="Work">Work</option>
              <option value="Ideas">Ideas</option>
            </select>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Content</label>
            <textarea
              placeholder="Write your note here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={styles.textarea}
            />
          </div>

          <div style={styles.actions}>
            <button
              type="button"
              onClick={() => navigate("/")}
              style={styles.cancelBtn}
            >
              CANCEL
            </button>
            <button type="submit" style={styles.saveBtn}>
              SAVE NOTE
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default EditNote;
