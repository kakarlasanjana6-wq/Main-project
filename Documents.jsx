import { useState } from "react";
import UploadDocument from "../components/UploadDocument";
import DocumentCard from "../components/DocumentCard";

function Documents() {
    const [documents, setDocuments] = useState([]);

    const addDocument = (doc) => {
        setDocuments([...documents, doc]);
    };

    const removeDocument = (index) => {
        setDocuments(
            documents.filter((_, i) => i !== index)
        );
    };

    return (
        <div className="dashboard-content">
            <h1>Document Vault</h1>

            <UploadDocument addDocument={addDocument} />

            <div className="trip-grid">
                {documents.map((doc, index) => (
                    <DocumentCard
                        key={index}
                        document={doc}
                        index={index}
                        removeDocument={removeDocument}
                    />
                ))}
            </div>
        </div>
    );
}

export default Documents;