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
      <header>
        <h1>AI Document Summarizer</h1>
        <p>Upload your document and get an AI-generated summary.</p>
      </header>

      <main className="container">
        <section className="upload-card">
          <h2>Upload Document</h2>

          <input type="file" accept=".pdf,.txt" onChange={handleFileChange} />

          {file && <p className="file-name">Selected file: {file.name}</p>}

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

          <button onClick={handleSummarize} disabled={loading}>
            {loading ? "Summarizing..." : "Summarize Document"}
          </button>

          {error && <p className="error">{error}</p>}
        </section>

        {summary && (
          <section className="summary-card">
            <h2>Generated Summary</h2>
            <p>{summary}</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
