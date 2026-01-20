import Carousel from "./Carousel";
import logo from "../assets/educative-logo.svg";
import "../styles/instagram.css";

export default function InstagramMCQCard({
    question,
    options,
    correctAnswer,
    explanation
}) {
    const slides = [
        <div className="ig-card" key="question">

            <div className="ig-content scrollable">
                <div className="ig-question">{question}</div>
                <div className="ig-divider" />
            </div>

            <div className="ig-options">
                {options.map((opt, i) => (
                    <div key={i} className="ig-option">
                        {opt}
                    </div>
                ))}
            </div>

            <div className="ig-footer">
                <img src={logo} alt="Educative" />
            </div>
        </div>,

        <div className="ig-card" key="answer">

            <div className="ig-content">
                <div className="ig-question">Correct Answer</div>
                <div className="ig-divider" />
            </div>

            <div className="ig-options">
                {options.map((opt, i) => (
                    <div
                        key={i}
                        className={`ig-option ${i === correctAnswer ? "correct" : "wrong"
                            }`}
                    >
                        {opt}
                    </div>
                ))}
            </div>

            <div className="ig-explanation">{explanation}</div>

            <div className="ig-footer">
                <span />
                <img src={logo} alt="Educative" />
            </div>
        </div>
    ];

    return <Carousel slides={slides} />;
}
