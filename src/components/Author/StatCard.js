import React from "react";

export default function StatCard({ label, value }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow text-center">
      <p className="text-gray-600">{label}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}
