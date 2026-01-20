const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let post = {
    type: "MCQ",
    content: {
        question: "What is Big-O notation used for?",
        options: [
            "Measuring memory usage",
            "Analyzing algorithm complexity",
            "Writing code faster",
            "Debugging programs"
        ],
        correctAnswer: 1,
        explanation: "Big-O describes time and space complexity."
    },
    metadata: {
        brand: "Educative",
        theme: "light"
    }
};

app.get("/post", (req, res) => {
    res.json(post);
});

app.post("/post", (req, res) => {
    post = req.body;
    res.json({ status: "updated", post });
});

app.get("/post/types", (req, res) => {
    res.json(["MCQ", "TRUE_FALSE", "FILL_BLANK", "DID_YOU_KNOW"]);
});

app.listen(4000, () => {
    console.log("Backend running on http://localhost:4000");
});