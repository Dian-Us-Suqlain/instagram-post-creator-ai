import { useState } from "react";
import "../styles/carousel.css";

export default function Carousel({ slides }) {
    const [index, setIndex] = useState(0);

    const prev = () => {
        if (index > 0) setIndex(index - 1);
    };

    const next = () => {
        if (index < slides.length - 1) setIndex(index + 1);
    };

    return (
        <div className="carousel">
            <div className="carousel-slide">{slides[index]}</div>

            {index > 0 && (
                <button className="carousel-btn left" onClick={prev}>
                    ‹
                </button>
            )}

            {index < slides.length - 1 && (
                <button className="carousel-btn right" onClick={next}>
                    ›
                </button>
            )}

            {/* <div className="carousel-dots">
                {slides.map((_, i) => (
                    <span
                        key={i}
                        className={`dot ${i === index ? "active" : ""}`}
                    />
                ))}
            </div> */}
        </div>
    );
}
