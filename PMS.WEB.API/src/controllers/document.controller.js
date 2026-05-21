const documentService = require("../services/document.service");

const uploadDocument = async (req, res) => {
  try {
    if (!req.file)
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    const id = await documentService.uploadDocument(req.user.id, req.file);
    res.status(201).json({ success: true, message: "Document uploaded", id });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

const getMyDocuments = async (req, res) => {
  try {
    const data = await documentService.getMyDocuments(req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteDocument = async (req, res) => {
  try {
    await documentService.deleteDocument(req.params.id, req.user.id);
    res.json({ success: true, message: "Document deleted" });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

module.exports = { uploadDocument, getMyDocuments, deleteDocument };
