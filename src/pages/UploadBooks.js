import React, { useState } from "react";
import axios from "axios";

export default function UploadBooks() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("book", file);

      const res = await axios.post(
        "http://localhost:5000/api/upload/upload-book",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setMessage("✔ " + res.data.message);
    } catch (error) {
      setMessage("❌ Upload failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Upload Your Book</h2>
        <p style={styles.subtitle}>Choose your manuscript or ebook file</p>

        {/* --- SELECT FILE BUTTON --- */}
        <label style={styles.selectButton}>
          Select File
          <input
            type="file"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </label>

        {/* Show selected file */}
        {file && (
          <p style={styles.fileName}>
            Selected: <strong>{file.name}</strong>
          </p>
        )}

        {/* Upload button */}
        <button style={styles.uploadButton} onClick={handleUpload}>
          Upload Book
        </button>

        {message && <p style={styles.message}>{message}</p>}
      </div>
    </div>
  );
}

/* -------------------- STYLING -------------------- */

const styles = {
    container: {
      width: "100%",
      display: "flex",
      justifyContent: "center",
      marginTop: "40px",
    },
    card: {
      width: "450px",
      background: "#fff",
      padding: "35px 40px",
      borderRadius: "12px",
      boxShadow: "0 3px 15px rgba(0,0,0,0.08)",
      textAlign: "center",
      fontFamily: "Segoe UI, sans-serif",
    },
    title: {
      fontSize: "26px",
      fontWeight: "700",
      color: "#222",
    },
    subtitle: {
      fontSize: "15px",
      color: "#777",
      marginBottom: "25px",
    },

    /* SELECT FILE BUTTON */
    selectButton: {
      background: "#ececec",
      color: "#222",
      padding: "12px 20px",
      borderRadius: "6px",
      fontSize: "16px",
      fontWeight: "500",
      cursor: "pointer",
      display: "inline-block",
      marginBottom: "20px",
    },

    fileName: {
      marginTop: "10px",
      fontSize: "14px",
      color: "#444",
    },

    uploadButton: {
      marginTop: "20px",
      width: "100%",
      padding: "12px",
      background: "#6c2bd9",
      border: "none",
      borderRadius: "6px",
      color: "white",
      fontSize: "16px",
      fontWeight: "600",
      cursor: "pointer",
    },

    message: {
      marginTop: "15px",
      fontSize: "15px",
      fontWeight: "600",
    },
};
