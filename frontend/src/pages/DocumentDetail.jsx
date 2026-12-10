
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, FileText, Calendar, LoaderCircle } from "lucide-react";

import api from "../services/api";
import styles from "./DocumentDetail.module.css";

function DocumentDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [document, setDocument] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDocument = async () => {
            try {
                const response = await api.get(`documents/${id}/`);
                setDocument(response.data);
            } catch (error) {
                console.error("Document fetch error:", error);
                setError("Unable to load this document.");
            } finally {
                setLoading(false);
            }
        };

        fetchDocument();
    }, [id]);

    if (loading) {
        return (
            <div className={styles.state}>
                <LoaderCircle className={styles.loader} size={28} />
                <p>Loading document...</p>
            </div>
        );
    }

    if (error || !document) {
        return (
            <div className={styles.state}>
                <p>{error || "Document not found."}</p>
                <button onClick={() => navigate("/documents")}>
                    Back to Documents
                </button>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <button
                className={styles.backButton}
                onClick={() => navigate("/documents")}
            >
                <ArrowLeft size={17} />
                Back to Documents
            </button>

            <div className={styles.header}>
                <div className={styles.icon}>
                    <FileText size={25} />
                </div>

                <div>
                    <span className={styles.eyebrow}>
                        YOUR LEARNING LIBRARY
                    </span>
                    <h1>{document.title}</h1>
                    <div className={styles.metadata}>
                        <span>{document.category || "Uncategorized"}</span>
                        <span>
                            {document.source_type === "upload"
                                ? "Uploaded file"
                                : "Pasted text"}
                        </span>
                        <span>
                            <Calendar size={13} />
                            {new Date(document.created_at).toLocaleDateString("en-IN")}
                        </span>
                    </div>
                </div>
            </div>

            <article className={styles.contentCard}>
                <h2>Document Content</h2>
                <div className={styles.documentContent}>
                    {document.cleaned_content}
                </div>
            </article>
        </div>
    );
}

export default DocumentDetail;
