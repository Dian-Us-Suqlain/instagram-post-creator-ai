import "../styles/instagram-shell.css";
import avatar from "../assets/educative-avatar.png";

export default function InstagramPost({ media, caption }) {
    return (
        <div className="ig-post">
            {/* Header */}
            <div className="ig-post-header">
                <img src={avatar} className="ig-avatar" alt="" />
                <div className="ig-user">
                    <div className="ig-username">codinginterviewprep</div>
                    <div className="ig-audio">Rung - HAVI</div>
                </div>
                <div className="ig-more">•••</div>
            </div>

            {/* Media */}
            <div className="ig-post-media">{media}</div>

            {/* Actions */}
            <div className="ig-actions">
                <span>❤️</span>
                <span>💬</span>
                <span>📲</span>
                <span className="ig-save">☠️</span>
            </div>

            {/* Caption */}
            <div className="ig-caption">
                <strong>codinginterviewprep</strong> {caption}
            </div>
        </div>
    );
}
