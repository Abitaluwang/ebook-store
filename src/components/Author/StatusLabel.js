import React from "react";

export default function StatusLabel({ status }) {
  const color =
    status === "published"
      ? "bg-green-200 text-green-800"
      : status === "submitted"
      ? "bg-yellow-200 text-yellow-800"
      : "bg-gray-200 text-gray-800";

  return (
    <span className={`px-2 py-1 rounded text-sm ${color}`}>
      {status.toUpperCase()}
    </span>
  );
}
