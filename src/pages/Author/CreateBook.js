import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateBook() {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState({});

  const navigate = useNavigate();

  // 🔍 Step 1 Validation
  const validateStep1 = () => {
    const newErrors = {};

    if (!title.trim()) newErrors.title = "Title is required";
    if (description.length < 10)
      newErrors.description = "Description must be at least 10 characters long";

    setError(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // 💾 Save as Draft
  const saveAsDraft = () => {
    const draft = { title, description };
    localStorage.setItem("draftBook", JSON.stringify(draft));
    alert("Draft saved!");
  };

  // ✔ Submit Book (Final step)
  const handleSubmit = () => {
    const newBook = {
      id: Date.now(),
      title,
      description,
    };

    // Save book in localStorage so author can see it
    const savedBooks = JSON.parse(localStorage.getItem("authorBooks")) || [];
    savedBooks.push(newBook);

    localStorage.setItem("authorBooks", JSON.stringify(savedBooks));

    alert("Book submitted successfully!");

    navigate("/author-dashboard"); // redirect back
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create New Book</h2>
      <p>Step {step} of 2</p>

      {/* STEP 1 FORM */}
      {step === 1 && (
        <div>
          <label>Title</label>
          <input
            type="text"
            style={{
              display: "block",
              width: "100%",
              marginBottom: "10px",
            }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {error.title && <p style={{ color: "red" }}>{error.title}</p>}

          <label>Description</label>
          <textarea
            value={description}
            style={{ width: "100%", height: "100px" }}
            onChange={(e) => setDescription(e.target.value)}
          />
          {error.description && (
            <p style={{ color: "red" }}>{error.description}</p>
          )}

          <button
            onClick={() => validateStep1() && setStep(2)}
            style={{ marginRight: "10px", marginTop: "10px" }}
          >
            Next
          </button>

          <button onClick={saveAsDraft} style={{ marginTop: "10px" }}>
            Save As Draft
          </button>
        </div>
      )}

      {/* STEP 2 REVIEW */}
      {step === 2 && (
        <div>
          <h3>Review Your Book</h3>

          <p>
            <strong>Title:</strong> {title}
          </p>

          <p>
            <strong>Description:</strong> {description}
          </p>

          <button
            onClick={() => setStep(1)}
            style={{ marginRight: "10px", marginTop: "10px" }}
          >
            Back
          </button>

          <button onClick={handleSubmit} style={{ marginTop: "10px" }}>
            Submit Book
          </button>
        </div>
      )}
    </div>
  );
}
