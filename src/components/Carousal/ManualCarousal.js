import React, { useState } from "react";

const ManualCarousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div style={{ textAlign: "center" }}>
      <button onClick={prevSlide}>◀</button>
      <img
        src={images[currentIndex]}
        alt={`Slide ${currentIndex + 1}`}
        style={{ width: "300px", height: "200px", margin: "0 10px" }}
      />
      <button onClick={nextSlide}>▶</button>

      <div style={{ marginTop: "10px" }}>
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};

export default ManualCarousel;
