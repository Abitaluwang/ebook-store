export default function BookCover({ image, title }) {
  const placeholder =
    "https://via.placeholder.com/200x300?text=No+Image";

  return (
    <img
      src={image || placeholder}
      alt={title}
      style={{
        width: "200px",
        height: "300px",
        objectFit: "cover",
        borderRadius: "10px",
      }}
    />
  );
}
