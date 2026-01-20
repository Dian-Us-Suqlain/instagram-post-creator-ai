import { useRef, useState } from "react";
import html2canvas from "html2canvas";

import InstagramScreen from "./components/InstagramScreen";
import InstagramPost from "./components/InstagramPost";

import { POST_TYPES } from "./constants/postTypes";

import MCQEditor from "./components/MCQEditor";
import InstagramMCQCard from "./components/InstagramMCQCard";
import TrueFalseEditor from "./components/TrueFalseEditor";
import InstagramTrueFalseCard from "./components/InstagramTrueFalseCard";
import FillBlankEditor from "./components/FillBlankEditor";
import InstagramFillBlankCard from "./components/InstagramFillBlankCard";
import DidYouKnowEditor from "./components/DidYouKnowEditor";
import InstagramDidYouKnowCard from "./components/InstagramDidYouKnowCard";

import "./styles/app.css";

export default function App() {
  const [postType, setPostType] = useState(POST_TYPES.MCQ);
  const [data, setData] = useState(getInitialData(POST_TYPES.MCQ));

  // IMPORTANT: ref only wraps the post MEDIA (carousel),
  // not the Instagram UI chrome
  const exportRef = useRef(null);

  const onPostTypeChange = (type) => {
    setPostType(type);
    setData(getInitialData(type));
  };

  const downloadImage = async () => {
    if (!exportRef.current) return;

    // Enable export mode (hide UI chrome like arrows)
    document.body.classList.add("exporting");

    // Give browser one frame to apply styles
    await new Promise((resolve) => requestAnimationFrame(resolve));

    const canvas = await html2canvas(exportRef.current, {
      scale: 4,
      backgroundColor: "#ffffff",
      useCORS: true
    });

    // Disable export mode
    document.body.classList.remove("exporting");

    const link = document.createElement("a");
    link.download = `${postType.toLowerCase()}-instagram.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };


  const renderPostMedia = () => {
    switch (postType) {
      case POST_TYPES.MCQ:
        return <InstagramMCQCard {...data} />;
      case POST_TYPES.TRUE_FALSE:
        return <InstagramTrueFalseCard {...data} />;
      case POST_TYPES.FILL_BLANK:
        return <InstagramFillBlankCard {...data} />;
      case POST_TYPES.DID_YOU_KNOW:
        return <InstagramDidYouKnowCard {...data} />;
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      {/* LEFT: Instagram Preview */}
      <div className="mobile-preview">
        <div className="mobile-frame">
          <div className="mobile-bg" />

          <div className="mobile-content">
            <InstagramScreen>
              <InstagramPost
                media={
                  <div ref={exportRef} className="export-area">
                    {renderPostMedia()}
                  </div>
                }
                caption="Do you know the answer to today's MCQ? Drop your answers in the comments!"
              />
            </InstagramScreen>
          </div>
        </div>
      </div>

      {/* RIGHT: Editor */}
      <div className="editor-panel">
        <h2>Post Editor</h2>

        <label>Post Type</label>
        <select
          value={postType}
          onChange={(e) => onPostTypeChange(e.target.value)}
        >
          <option value={POST_TYPES.MCQ}>MCQ</option>
          <option value={POST_TYPES.TRUE_FALSE}>True / False</option>
          <option value={POST_TYPES.FILL_BLANK}>Fill in the Blanks</option>
          <option value={POST_TYPES.DID_YOU_KNOW}>Did You Know</option>
        </select>

        <button className="download-btn" onClick={downloadImage}>
          Download Instagram Post
        </button>

        {postType === POST_TYPES.MCQ && (
          <MCQEditor mcq={data} onChange={setData} />
        )}
        {postType === POST_TYPES.TRUE_FALSE && (
          <TrueFalseEditor data={data} onChange={setData} />
        )}
        {postType === POST_TYPES.FILL_BLANK && (
          <FillBlankEditor data={data} onChange={setData} />
        )}
        {postType === POST_TYPES.DID_YOU_KNOW && (
          <DidYouKnowEditor data={data} onChange={setData} />
        )}
      </div>
    </div>
  );
}

function getInitialData(type) {
  switch (type) {
    case POST_TYPES.MCQ:
      return {
        question: "Q. What does Big-O notation describe?",
        options: [
          "A. Memory allocation",
          "B. Algorithmic complexity",
          "C. Syntax rules",
          "D. Compiler behavior"
        ],
        correctAnswer: 1,
        explanation: "Explanation: Big-O expresses time and space complexity."
      };

    case POST_TYPES.TRUE_FALSE:
      return {
        statement: "Big-O notation describes algorithm complexity.",
        answer: true,
        explanation: "It measures time and space complexity."
      };

    case POST_TYPES.FILL_BLANK:
      return {
        sentence: "Big-O notation describes ___ complexity.",
        answer: "algorithmic"
      };

    case POST_TYPES.DID_YOU_KNOW:
      return {
        fact:
          "Did you know? Big-O ignores constants to focus on growth trends."
      };

    default:
      return {};
  }
}
