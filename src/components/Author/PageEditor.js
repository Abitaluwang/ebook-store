import { useState } from "react";

export default function PageEditor({ page, onSave }) {
  const [content, setContent] = useState(page.content);

  return (
    <div>
      <h3>Editing Page</h3>

      {/* Simple rich editor → textarea (you can upgrade later) */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={20}
        style={{ width: "100%" }}
      />

      <button onClick={() => onSave(page.id, content)}>Save Page</button>

      <h4>Preview:</h4>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          whiteSpace: "pre-wrap",
        }}
      >
        {content}
      </div>
    </div>
  );
}
