
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  FileUp,
  Search,
  Plus,
  Trash2,
  Eye,
  FileType,
  LoaderCircle,
} from "lucide-react";

import api from "../services/api";
import styles from "./Documents.module.css";

function Documents() {
  const [documents, setDocuments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("documents/");
      setDocuments(response.data);
    } catch (error) {
      console.error("Error fetching documents:", error);
      setError("Unable to load your documents. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filteredDocuments = documents.filter((document) =>
    document.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`documents/${id}/`);

      setDocuments((previousDocuments) =>
        previousDocuments.filter((document) => document.id !== id)
      );
    } catch (error) {
      console.error("Error deleting document:", error);
      setError("Unable to delete this document. Please try again.");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>YOUR LEARNING LIBRARY</span>
          <h1>My Documents</h1>
          <p>
            All your study materials, organized in one place.
          </p>
        </div>

        <button
          className={styles.addButton}
          onClick={() => navigate("/documents/add")}
        >
          <Plus size={18} />
          Add Document
        </button>
      </div>

      <div className={styles.librarySummary}>
        <div className={styles.summaryIcon}>
          <FileText size={23} />
        </div>

        <div>
          <span>Total Documents</span>
          <strong>{documents.length}</strong>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={18} />

          <input
            type="text"
            placeholder="Search your documents..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <span className={styles.documentCount}>
          {filteredDocuments.length} documents
        </span>
      </div>

      {loading ? (
        <div className={styles.stateMessage}>
          <LoaderCircle className={styles.loader} size={28} />
          <p>Loading your documents...</p>
        </div>
      ) : error ? (
        <div className={styles.stateMessage}>
          <p>{error}</p>
          <button onClick={fetchDocuments}>Try Again</button>
        </div>
      ) : filteredDocuments.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            {searchTerm ? (
              <Search size={32} />
            ) : (
              <FileUp size={32} />
            )}
          </div>

          <h3>
            {searchTerm
              ? "No matching documents"
              : "Your library is waiting"}
          </h3>

          <p>
            {searchTerm
              ? "Try searching with a different title."
              : "Upload your study materials or paste your notes to get started."}
          </p>

          {!searchTerm && (
            <button
              className={styles.addButton}
              onClick={() => navigate("/documents/add")}
            >
              <Plus size={18} />
              Add Your First Document
            </button>
          )}
        </div>
      ) : (
        <div className={styles.documentGrid}>
          {filteredDocuments.map((document) => (
            <article
              className={styles.documentCard}
              key={document.id}
            >
              <div className={styles.cardTop}>
                <div className={styles.fileIcon}>
                  {document.source_type === "upload" ? (
                    <FileUp size={22} />
                  ) : (
                    <FileText size={22} />
                  )}
                </div>

                <button
                  className={styles.deleteButton}
                  title="Delete document"
                  onClick={() => handleDelete(document.id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <h3>{document.title}</h3>

              <span className={styles.category}>
                {document.category || "Uncategorized"}
              </span>

              <p className={styles.preview}>
                {document.cleaned_content.slice(0, 130)}
                {document.cleaned_content.length > 130 ? "..." : ""}
              </p>

              <div className={styles.cardFooter}>
                <span>
                  <FileType size={14} />
                  {document.source_type === "upload"
                    ? "Uploaded file"
                    : "Pasted text"}
                </span>

                <span>{formatDate(document.created_at)}</span>
              </div>

              <button
                className={styles.viewButton}
                onClick={() =>
                  navigate(`/documents/${document.id}`)
                }
              >
                <Eye size={16} />
                View Document
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Documents;
