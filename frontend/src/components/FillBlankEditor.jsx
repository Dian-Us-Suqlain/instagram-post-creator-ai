export default function FillBlankEditor({ data, onChange }) {
    return (
        <>
            <label>Sentence (use ___ for blank)</label>
            <textarea
                value={data.sentence}
                onChange={(e) =>
                    onChange({ ...data, sentence: e.target.value })
                }
            />

            <label>Correct Answer</label>
            <input
                value={data.answer}
                onChange={(e) =>
                    onChange({ ...data, answer: e.target.value })
                }
            />
        </>
    );
}
