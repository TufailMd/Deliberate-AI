import "./Library.css";
import { useEffect, useState } from "react";

import {
    uploadPdf,
    createTextDocument,
    getDocuments,
    deleteDocument
} from "../services/document.service";

function Library() {
    const [documents, setDocuments] = useState([]);
    const [file, setFile] = useState(null);

    const [title, setTitle] = useState("");
    const [notes, setNotes] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadDocuments = async () => {
        try {
            const data = await getDocuments();
            setDocuments(data);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        loadDocuments();
    }, []);

    const handlePdfUpload = async (e) => {
        e.preventDefault();

        if (!file) {
            setError("Please select a PDF first");
            return;
        }

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            await uploadPdf(file);
            setSuccess("PDF processed successfully");
            setFile(null);
            e.target.reset();
            await loadDocuments();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleTextSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            await createTextDocument(title, notes);

            setSuccess("Study notes processed successfully");
            setTitle("");
            setNotes("");

            await loadDocuments();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this document?")) return;

        try {
            await deleteDocument(id);
            await loadDocuments();
            setSuccess("Document deleted");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <main className="library">
            <header>
                <span>DELIBERATE AI</span>
                <h1>Your Learning Library</h1>
                <p>
                    Upload your study material and turn it into
                    an intelligent learning experience.
                </p>
            </header>

            {error && <p className="error">{error}</p>}
            {success && <p className="success">{success}</p>}

            <section className="upload-grid">
                <form className="panel" onSubmit={handlePdfUpload}>
                    <h2>Upload PDF</h2>

                    <input
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={(e) => setFile(e.target.files[0])}
                    />

                    {file && <p>{file.name}</p>}

                    <button disabled={loading}>
                        {loading ? "Processing..." : "Upload and Analyze"}
                    </button>
                </form>

                <form className="panel" onSubmit={handleTextSubmit}>
                    <h2>Paste Study Notes</h2>

                    <input
                        type="text"
                        placeholder="Document title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <textarea
                        placeholder="Paste your study material here..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        required
                        rows={7}
                    />

                    <button disabled={loading}>
                        {loading ? "Processing..." : "Analyze Notes"}
                    </button>
                </form>
            </section>

            <section className="documents">
                <h2>Your Documents ({documents.length})</h2>

                {documents.length === 0 && (
                    <p>No study materials uploaded yet.</p>
                )}

                {documents.map((doc) => (
                    <article className="document-card" key={doc._id}>
                        <div>
                            <h3>{doc.title}</h3>
                            <p>
                                {doc.inputType.toUpperCase()} ·{" "}
                                {doc.topics.length} topics ·{" "}
                                {doc.totalPages} pages
                            </p>

                            <div className="topics">
                                {doc.topics.map((topic, index) => (
                                    <span key={index}>
                                        {topic.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <button
                            className="delete"
                            onClick={() => handleDelete(doc._id)}
                        >
                            Delete
                        </button>
                    </article>
                ))}
            </section>
        </main>
    );
}

export default Library;
