import "../styles/instagram.css";

export default function InstagramDidYouKnowCard({ fact }) {
    return (
        <div className="ig-card">
            <div className="ig-header">educative.io</div>

            <div className="ig-question">Did you know?</div>

            <div className="ig-explanation">{fact}</div>

            <div className="ig-footer">♥ 1,543 · 💬 47 · ↗</div>
        </div>
    );
}
