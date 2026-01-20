export default function MCQEditor({ mcq, onChange }) {
    const update = (key, value) => {
        onChange({ ...mcq, [key]: value });
    };

    const updateOption = (index, value) => {
        const updated = [...mcq.options];
        updated[index] = value;
        update("options", updated);
    };

    return (
        <div className="editor-panel">
            <h2>MCQ Editor</h2>

            <label>Question</label>
            <textarea
                value={mcq.question}
                onChange={(e) => update("question", e.target.value)}
            />

            <label>Options</label>
            {mcq.options.map((opt, i) => (
                <input
                    key={i}
                    value={opt}
                    onChange={(e) => updateOption(i, e.target.value)}
                />
            ))}

            <label>Correct Answer</label>
            <select
                value={mcq.correctAnswer}
                onChange={(e) => update("correctAnswer", Number(e.target.value))}
            >
                {mcq.options.map((_, i) => (
                    <option key={i} value={i}>
                        Option {String.fromCharCode(65 + i)}
                    </option>
                ))}
            </select>

            <label>Explanation</label>
            <textarea
                value={mcq.explanation}
                onChange={(e) => update("explanation", e.target.value)}
            />
        </div>
    );
}
