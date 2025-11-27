export default function BookMeta({ book }) {
  return (
    <div>
      <h1>{book.title}</h1>
      <h3>Author: {book.author}</h3>
      <p>{book.description}</p>
    </div>
  );
}
