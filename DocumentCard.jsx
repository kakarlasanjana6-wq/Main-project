function DocumentCard({ document, removeDocument, index }) {
    return (
        <div className="document-card">
            <h3>{document.title}</h3>

            <p>Type: {document.type}</p>

            <button onClick={() => removeDocument(index)}>
                Delete
            </button>
        </div>
    );
}

export default DocumentCard;