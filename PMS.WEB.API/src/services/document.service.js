const documentRepo = require("../repositories/document.repository");
const auditRepo = require("../repositories/audit.repository");
const fs = require("fs");
const path = require("path");

const uploadDocument = async (userId, file) => {
  const data = {
    user_id: userId,
    file_name: file.originalname,
    file_path: file.path,
    file_type: file.mimetype,
  };
  const id = await documentRepo.saveDocument(data);
  await auditRepo.log(userId, `Uploaded document: ${file.originalname}`);
  return id;
};

const getMyDocuments = async (userId) =>
  documentRepo.findDocumentsByUser(userId);

const deleteDocument = async (id, userId) => {
  const doc = await documentRepo.findDocumentById(id);
  if (!doc) throw { status: 404, message: "Document not found" };
  if (doc.user_id !== userId) throw { status: 403, message: "Forbidden" };

  // Delete physical file if exists
  if (fs.existsSync(doc.file_path)) {
    fs.unlinkSync(doc.file_path);
  }

  await documentRepo.deleteDocument(id);
  await auditRepo.log(userId, `Deleted document ID: ${id}`);
};

module.exports = { uploadDocument, getMyDocuments, deleteDocument };
