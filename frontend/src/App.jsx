import { useState } from "react";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [summaryLength, setSummaryLength] = useState("medium");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    setFile(selectedFile);
    setSummary("");
    setError("");
  };

  const handleSummarize = async () => {
    if (!file) {
      setError("Please select a PDF or TXT file.");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("summary_length", summaryLength);

    try {
      setLoading(true);
      setError("");
      setSummary("");

      const response = await fetch("http://localhost:8000/summarize", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to summarize document.");
      }

      setSummary(data.summary);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>AI Document Summarizer</h1>
        <p>Upload a document and get a quick AI-powered summary.</p>
      </header>

      <main className="container">
        <section className="upload-card">
          <h2>Upload Document</h2>
          <p className="section-description">Supported formats: PDF and TXT</p>

          <input type="file" accept=".pdf,.txt" onChange={handleFileChange} />

          {file && (
            <div className="file-info">
              <span className="file-label">Selected document</span>
              <span className="file-name">{file.name}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="summaryLength">Summary Length</label>

            <select
              id="summaryLength"
              value={summaryLength}
              onChange={(event) => setSummaryLength(event.target.value)}
            >
              <option value="short">Short</option>
              <option value="medium">Medium</option>
              <option value="long">Long</option>
            </select>
          </div>

          <button
            className="summarize-button"
            onClick={handleSummarize}
            disabled={loading}
          >
            {loading ? "Summarizing..." : "Summarize Document"}
          </button>

          {error && <p className="error">{error}</p>}
        </section>

        {summary && (
          <section className="summary-card">
            <h2>Generated Summary</h2>
            <div className="summary-content">{summary}</div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
