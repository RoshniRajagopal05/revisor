
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FileUp,
    ClipboardPaste,
    Upload,
    FileText,
    X,
    Sparkles,
    ArrowLeft,
} from "lucide-react";

import api from "../services/api";
import styles from "./AddDocument.module.css";

function AddDocument() {
    const navigate = useNavigate();

    const [sourceType, setSourceType] = useState("upload");
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [content, setContent] = useState("");
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSourceChange = (type) => {
        setSourceType(type);
        setError("");
        setFile(null);
    };

    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];

        if (!selectedFile) return;

        const extension = selectedFile.name
            .split(".")
            .pop()
            .toLowerCase();

        if (!["pdf", "txt"].includes(extension)) {
            setError("Only PDF and TXT files are supported.");
            event.target.value = "";
            setFile(null);
            return;
        }

        setError("");
        setFile(selectedFile);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!title.trim()) {
            setError("Please enter a document title.");
            return;
        }

        if (sourceType === "paste" && !content.trim()) {
            setError("Please paste your document content.");
            return;
        }

        if (sourceType === "upload" && !file) {
            setError("Please select a PDF or TXT file.");
            return;
        }

        try {
            setLoading(true);

            let response;

            if (sourceType === "paste") {
                response = await api.post("documents/", {
                    title: title.trim(),
                    category: category.trim(),
                    source_type: "paste",
                    content,
                });
            } else {
                const formData = new FormData();

                formData.append("title", title.trim());
                formData.append("category", category.trim());
                formData.append("source_type", "upload");
                formData.append("uploaded_file", file);

                response = await api.post("documents/", formData);
            }

            navigate(`/documents/${response.data.id}`);
        } catch (error) {
            console.error("Document creation error:", error);

            const responseData = error.response?.data;

            if (responseData) {
                const firstError = Object.values(responseData).flat()[0];

                setError(
                    typeof firstError === "string"
                        ? firstError
                        : "Unable to save your document."
                );
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.heading}>
                <div>
                    <span className={styles.eyebrow}>
                        EXPAND YOUR LIBRARY
                    </span>

                    <h1>Add New Document</h1>

                    <p>
                        Bring your study materials into Revisor.
                    </p>
                </div>

                <button
                    type="button"
                    className={styles.backButton}
                    onClick={() => navigate("/documents")}
                >
                    <ArrowLeft size={17} />
                    Back to Documents
                </button>
            </div>

            <form
                className={styles.formCard}
                onSubmit={handleSubmit}
            >
                <div className={styles.formGrid}>
                    {/* LEFT PANEL: DOCUMENT DETAILS */}

                    <section className={styles.detailsPanel}>
                        <div className={styles.sectionHeading}>
                            <span className={styles.sectionNumber}>
                                01
                            </span>

                            <div>
                                <h2>Document Details</h2>
                                <p>
                                    Give your study material a name
                                    and category.
                                </p>
                            </div>
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="title">
                                Document Title *
                            </label>

                            <input
                                id="title"
                                type="text"
                                placeholder="e.g. Python Programming Notes"
                                value={title}
                                onChange={(event) =>
                                    setTitle(event.target.value)
                                }
                                maxLength={255}
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="category">
                                Category
                                <span>(Optional)</span>
                            </label>

                            <input
                                id="category"
                                type="text"
                                placeholder="e.g. Programming"
                                value={category}
                                onChange={(event) =>
                                    setCategory(event.target.value)
                                }
                                maxLength={100}
                            />
                        </div>

                        <div className={styles.field}>
                            <label>
                                Choose Input Method *
                            </label>

                            <div className={styles.tabs}>
                                <button
                                    type="button"
                                    className={
                                        sourceType === "upload"
                                            ? styles.activeTab
                                            : styles.tab
                                    }
                                    onClick={() =>
                                        handleSourceChange("upload")
                                    }
                                >
                                    <FileUp size={17} />
                                    Upload File
                                </button>

                                <button
                                    type="button"
                                    className={
                                        sourceType === "paste"
                                            ? styles.activeTab
                                            : styles.tab
                                    }
                                    onClick={() =>
                                        handleSourceChange("paste")
                                    }
                                >
                                    <ClipboardPaste size={17} />
                                    Paste Content
                                </button>
                            </div>
                        </div>

                        <div className={styles.infoBox}>
                            <div className={styles.infoIcon}>
                                <Sparkles size={19} />
                            </div>

                            <div>
                                <strong>
                                    Automatic content processing
                                </strong>

                                <p>
                                    Revisor extracts and cleans your
                                    study material while preserving
                                    the original content.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* RIGHT PANEL: CONTENT INPUT */}

                    <section className={styles.contentPanel}>
                        <div className={styles.sectionHeading}>
                            <span className={styles.sectionNumber}>
                                02
                            </span>

                            <div>
                                <h2>
                                    {sourceType === "upload"
                                        ? "Upload Your File"
                                        : "Paste Your Content"}
                                </h2>

                                <p>
                                    {sourceType === "upload"
                                        ? "Select a study document from your device."
                                        : "Add your notes or study material below."}
                                </p>
                            </div>
                        </div>

                        {sourceType === "upload" ? (
                            <>
                                <input
                                    id="documentFile"
                                    type="file"
                                    accept=".pdf,.txt,application/pdf,text/plain"
                                    onChange={handleFileChange}
                                    hidden
                                />

                                <label
                                    htmlFor="documentFile"
                                    className={styles.uploadLabel}
                                >
                                    <div className={styles.uploadIcon}>
                                        <Upload size={29} />
                                    </div>

                                    <strong>
                                        Click to browse files
                                    </strong>

                                    <span>
                                        Choose a PDF or TXT document
                                    </span>

                                    <div className={styles.formatTags}>
                                        <span>PDF</span>
                                        <span>TXT</span>
                                    </div>
                                </label>

                                {file && (
                                    <div className={styles.selectedFile}>
                                        <div className={styles.fileIcon}>
                                            <FileText size={20} />
                                        </div>

                                        <div className={styles.fileDetails}>
                                            <strong>{file.name}</strong>

                                            <span>
                                                {(file.size / 1024).toFixed(1)}
                                                {" "}KB
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setFile(null)}
                                            aria-label="Remove selected file"
                                        >
                                            <X size={18} />
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <>
                                <textarea
                                    id="content"
                                    className={styles.contentTextarea}
                                    placeholder="Start pasting your notes, study material, or text here..."
                                    value={content}
                                    onChange={(event) =>
                                        setContent(event.target.value)
                                    }
                                />

                                <div className={styles.editorFooter}>
                                    <span>
                                        Your original formatting will
                                        be preserved.
                                    </span>

                                    <span>
                                        {content.length} characters
                                    </span>
                                </div>
                            </>
                        )}
                    </section>
                </div>

                {error && (
                    <div className={styles.errorMessage}>
                        {error}
                    </div>
                )}

                <div className={styles.actions}>
                    <button
                        type="button"
                        className={styles.cancelButton}
                        onClick={() => navigate("/documents")}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className={styles.submitButton}
                        disabled={loading}
                    >
                        {loading
                            ? "Saving Document..."
                            : "Save Document"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddDocument;
