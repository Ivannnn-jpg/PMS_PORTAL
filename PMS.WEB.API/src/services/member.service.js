const memberRepo = require("../repositories/member.repository");
const auditRepo = require("../repositories/audit.repository");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const getMyProfile = async (userId) => {
  const profile = await memberRepo.findProfileByUserId(userId);
  if (!profile) throw { status: 404, message: "Profile not found" };
  return profile;
};

const updateMyProfile = async (userId, data) => {
  const updated = await memberRepo.updateProfile(userId, data);
  if (!updated)
    throw { status: 404, message: "Profile not found or nothing changed" };
  return memberRepo.findProfileByUserId(userId);
};

const getAllMembers = async (query = {}) => memberRepo.findAllProfiles(query);

const getMemberById = async (id) => {
  const profile = await memberRepo.findProfileById(id);
  if (!profile) throw { status: 404, message: "Member not found" };
  return profile;
};

const generateAndSaveQr = async (userId) => {
  const profile = await memberRepo.findProfileByUserId(userId);
  if (!profile) throw { status: 404, message: "Profile not found" };

  const name = [profile.first_name, profile.middle_name, profile.last_name]
    .filter(Boolean)
    .join(" ");
  const prc = profile.license_number || "N/A";

  const qrPayload = `${profile.user_id}-${name}-${prc}`;

  await memberRepo.saveQrToken(userId, qrPayload);
  return memberRepo.findProfileByUserId(userId);
};

const getMyQr = async (userId) => {
  const qr = await memberRepo.getQrToken(userId);
  if (!qr || !qr.qr_token)
    throw { status: 404, message: "No QR generated yet" };
  return qr;
};

const adminCreateMember = async (data, adminId) => {
  const {
    email,
    password,
    first_name,
    middle_name,
    last_name,
    address,
    phone_number,
    license_number,
    specialty,
  } = data;
  if (!email || !password || !first_name || !last_name) {
    throw {
      status: 400,
      message: "email, password, first_name, and last_name are required",
    };
  }
  const existing = await memberRepo.findByEmail(email);
  if (existing) throw { status: 409, message: "Email already exists" };

  const password_hash = await bcrypt.hash(password, 12);
  const userId = await memberRepo.createUser(email, password_hash);
  await memberRepo.createProfile(userId, {
    first_name,
    middle_name,
    last_name,
    address,
    phone_number,
    license_number,
    specialty,
  });
  await auditRepo.log(adminId, `Admin created member account: ${email}`);
  return memberRepo.findUserById(userId);
};

const adminUpdateMember = async (userId, data, adminId) => {
  const exists = await memberRepo.findUserById(userId);
  if (!exists) throw { status: 404, message: "Member not found" };
  await memberRepo.adminUpdateProfile(userId, data);
  await auditRepo.log(adminId, `Admin updated member userId=${userId}`);
  return memberRepo.findUserById(userId);
};

const uploadMyAvatar = async (userId, photoUrl) => {
  await memberRepo.updatePhotoUrl(userId, photoUrl);
  return memberRepo.findProfileByUserId(userId);
};

const removeMyAvatar = async (userId) => {
  await memberRepo.updatePhotoUrl(userId, null);
  return memberRepo.findProfileByUserId(userId);
};

const adminDeleteMember = async (userId, adminId) => {
  const exists = await memberRepo.findUserById(userId);
  if (!exists) throw { status: 404, message: "Member not found" };
  await memberRepo.softDeleteUser(userId);
  await auditRepo.log(adminId, `Admin soft-deleted member userId=${userId}`);
};

module.exports = {
  getMyProfile,
  updateMyProfile,
  getAllMembers,
  getMemberById,
  adminCreateMember,
  adminUpdateMember,
  adminDeleteMember,
  uploadMyAvatar,
  removeMyAvatar,
  generateAndSaveQr,
  getMyQr,
};
