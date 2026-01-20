export default function TrueFalseEditor({ data, onChange }) {
    return (
        <>
            <label>Statement</label>
            <textarea
                value={data.statement}
                onChange={(e) =>
                    onChange({ ...data, statement: e.target.value })
                }
            />

            <label>Correct Answer</label>
            <select
                value={data.answer}
                onChange={(e) =>
                    onChange({ ...data, answer: e.target.value === "true" })
                }
            >
                <option value="true">True</option>
                <option value="false">False</option>
            </select>

            <label>Explanation</label>
            <textarea
                value={data.explanation}
                onChange={(e) =>
                    onChange({ ...data, explanation: e.target.value })
                }
            />
        </>
    );
}
