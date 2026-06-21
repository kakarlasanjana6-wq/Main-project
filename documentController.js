const Document = require("../models/Document");

exports.uploadDocument = async (req, res) => {
  try {
    const document = await Document.create({
      tripId: req.body.tripId,
      fileName: req.file.filename,
      fileUrl: req.file.path,
    });

    res.status(201).json(document);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getDocuments = async (req, res) => {
  try {
    const documents = await Document.find();

    res.json(documents);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteDocument = async (req, res) => {
  try {
    await Document.findByIdAndDelete(req.params.id);

    res.json({
      message: "Document Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};