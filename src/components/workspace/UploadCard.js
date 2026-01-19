import { useState, useRef } from "react";
import { uploadDocument } from "../../services/documentService";
import { themedSwal } from "../../utils/SweetAlert";

const UploadCard = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const fileRef = useRef(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
  };

  const handleUpload = async () => {
    if (!file) {
      themedSwal.fire({
        icon: "warning",
        title: "No file selected",
        text: "Please select a PDF or TXT file before uploading.",
      });
      return;
    }

    setLoading(true);

    try {
      await uploadDocument(file);

      themedSwal.fire({
        icon: "success",
        title: "Upload complete",
        text: "Your document has been uploaded successfully.",
      });

      setFile(null);
      fileRef.current.value = ""; // allow re-upload same file
    } catch (err) {
      themedSwal.fire({
        icon: "error",
        title: "Upload failed",
        text:
          err?.response?.data?.msg ||
          "Something went wrong while uploading the document.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-card">
      <h3>Upload Documents</h3>
      <p>Upload PDF or TXT files to build your knowledge base.</p>

      <div className="upload-box">
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.txt"
          onChange={handleFileChange}
          className={file ? "has-file" : ""}
        />

        {file && <span className="file-name">{file.name}</span>}

        <button onClick={handleUpload} disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </div>
  );
};

export default UploadCard;