import { useState } from "react";
import { Link } from "react-router-dom";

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
    padding: "16px 18px",
    marginBottom: "18px",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.04)",
  },
  sectionTitle: {
    margin: "0 0 12px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#374151",
    textAlign: "left",
  },
  formRow: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    width: "100%",
  },
  input: {
    flex: 1,
    minWidth: 0,
    width: "100%",
    boxSizing: "border-box",
    padding: "9px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    fontSize: "13px",
    backgroundColor: "#ffffff",
    color: "#111827",
    colorScheme: "light",
    outline: "none",
  },
  addBtn: {
    flexShrink: 0,
    backgroundColor: "#1976d2",
    color: "#ffffff",
    border: "none",
    borderRadius: "4px",
    padding: "9px 16px",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
  },
  catList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  catItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 4px",
    borderBottom: "1px solid #f0f2f5",
    fontSize: "13px",
    color: "#111827",
  },
  iconActions: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },
  iconBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "13px",
    color: "#6b7280",
    padding: "2px 4px",
  },
  editInput: {
    padding: "5px 8px",
    border: "1px solid #1976d2",
    borderRadius: "4px",
    fontSize: "13px",
    backgroundColor: "#ffffff",
    color: "#111827",
    colorScheme: "light",
  },
};

function CategoriesPage() {
  const [categories, setCategories] = useState(["Personal", "Work", "Ideas"]);
  const [newName, setNewName] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    setCategories((prev) => [...prev, trimmed]);
    setNewName("");
  };

  const handleDelete = (indexToDelete) => {
    setCategories((prev) => prev.filter((_, idx) => idx !== indexToDelete));
    if (editingIndex === indexToDelete) {
      setEditingIndex(null);
    }
  };

  const startEdit = (index, name) => {
    setEditingIndex(index);
    setEditingText(name);
  };

  const saveEdit = (index) => {
    const trimmed = editingText.trim();
    if (trimmed) {
      setCategories((prev) =>
        prev.map((item, idx) => (idx === index ? trimmed : item)),
      );
    }
    setEditingIndex(null);
    setEditingText("");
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
            <Link to="/n/new" style={styles.navLink}>
              + ADD NOTE
            </Link>
            <Link
              to="/categories"
              style={{ ...styles.navLink, ...styles.activeLink }}
            >
              CATEGORIES
            </Link>
          </nav>
        </div>
      </header>

      <main style={styles.main}>
        <h2 style={styles.pageTitle}>Manage Categories</h2>

        <section style={styles.card}>
          <h3 style={styles.sectionTitle}>Add New Category</h3>
          <form onSubmit={handleAdd} style={styles.formRow}>
            <input
              type="text"
              placeholder="Category Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={styles.input}
            />
            <button type="submit" style={styles.addBtn}>
              ADD
            </button>
          </form>
        </section>

        <section style={{ ...styles.card, marginBottom: 0 }}>
          <h3 style={styles.sectionTitle}>
            Existing Categories ({categories.length})
          </h3>
          <ul style={styles.catList}>
            {categories.map((cat, index) => (
              <li
                key={`${cat}-${index}`}
                style={{
                  ...styles.catItem,
                  borderBottom:
                    index === categories.length - 1
                      ? "none"
                      : styles.catItem.borderBottom,
                }}
              >
                {editingIndex === index ? (
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onBlur={() => saveEdit(index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveEdit(index);
                    }}
                    autoFocus
                    style={styles.editInput}
                  />
                ) : (
                  <span>{cat}</span>
                )}

                <div style={styles.iconActions}>
                  <button
                    type="button"
                    title="Edit"
                    onClick={() => startEdit(index, cat)}
                    style={styles.iconBtn}
                  >
                    ✎
                  </button>
                  <button
                    type="button"
                    title="Delete"
                    onClick={() => handleDelete(index)}
                    style={styles.iconBtn}
                  >
                    🗑
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default CategoriesPage;
