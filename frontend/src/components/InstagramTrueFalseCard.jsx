import "../styles/instagram.css";

export default function InstagramTrueFalseCard({
    statement,
    answer,
    explanation
}) {
    return (
        <div className="ig-card">
            <div className="ig-header">educative.io</div>

            <div className="ig-question">{statement}</div>

            <div className="ig-options">
                <div
                    className={`ig-option ${answer ? "correct" : "wrong"
                        }`}
                >
                    TRUE
                </div>
                <div
                    className={`ig-option ${!answer ? "correct" : "wrong"
                        }`}
                >
                    FALSE
                </div>
            </div>

            <div className="ig-explanation">{explanation}</div>
        </div>
    );
}
