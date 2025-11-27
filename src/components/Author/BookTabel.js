import React from "react";
import StatusLabel from "./StatusLabel";

export default function BookTable({ books }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Your Books</h2>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">Title</th>
            <th className="py-2">Genre</th>
            <th className="py-2">Status</th>
            <th className="py-2">Views</th>
            <th className="py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id} className="border-b">
              <td className="py-3">{book.title}</td>
              <td>{book.genre}</td>
              <td>
                <StatusLabel status={book.status} />
              </td>
              <td>{book.views}</td>
              <td className="flex gap-2 py-3">
                <button className="px-3 py-1 bg-blue-500 text-white rounded">
                  Edit
                </button>

                <button className="px-3 py-1 bg-yellow-500 text-white rounded">
                  Submit
                </button>

                <button className="px-3 py-1 bg-green-600 text-white rounded">
                  Publish
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
