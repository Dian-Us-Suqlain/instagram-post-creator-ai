import "../styles/instagram-shell.css";

export default function InstagramScreen({ children }) {
    return (
        <div className="ig-shell">
            {/* Top bar */}
            <div className="ig-top-bar">
                <span className="ig-back">‹</span>
                <div className="ig-title">
                    <div className="ig-title-main">Posts</div>
                    <div className="ig-title-sub">codinginterviewprep</div>
                </div>
            </div>

            {/* Content */}
            <div className="ig-feed">{children}</div>
        </div>
    );
}
