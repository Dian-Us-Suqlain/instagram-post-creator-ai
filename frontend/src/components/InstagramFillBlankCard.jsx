import "../styles/instagram.css";

export default function InstagramFillBlankCard({ sentence, answer }) {
    return (
        <div className="ig-card">
            <div className="ig-header">educative.io</div>

            <div className="ig-question">
                {sentence.replace("___", "_____")}
            </div>

            <div className="ig-explanation">
                Answer: <strong>{answer}</strong>
            </div>

            <div className="ig-footer">♥ 892 · 💬 21 · ↗</div>
        </div>
    );
}
