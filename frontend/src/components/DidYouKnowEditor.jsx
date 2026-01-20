export default function DidYouKnowEditor({ data, onChange }) {
    return (
        <>
            <label>Fact</label>
            <textarea
                value={data.fact}
                onChange={(e) =>
                    onChange({ ...data, fact: e.target.value })
                }
            />
        </>
    );
}
