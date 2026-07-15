import bcrypt from "bcrypt";

import { userRepository } from "../repositories/index.js";
import { NotFoundError, UnauthorizedError, ValidationError } from "../utils/errors.js";

const getMe = async (userId) => {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return { user };
};

const updateMe = async (userId, body) => {
  const { name, avatar, statusMessage, password, currentPassword } = body;

  const updateData = {};

  if (name !== undefined) {
    if (!name.trim()) {
      throw new ValidationError("Name cannot be empty");
    }

    updateData.name = name.trim();
  }

  if (avatar !== undefined) {
    updateData.avatar = avatar;
  }

  if (statusMessage !== undefined) {
    if (statusMessage.length > 100) {
      throw new ValidationError(
        "Status message must be less than 100 characters",
      );
    }

    updateData.statusMessage = statusMessage.trim();
  }

  if (password) {
    if (!currentPassword) {
      throw new ValidationError("Current password is required");
    }

    const user = await userRepository.findByIdWithPassword(userId);

    const valid = await bcrypt.compare(currentPassword, user.password);

    if (!valid) {
      throw new UnauthorizedError("Invalid current password");
    }

    updateData.password = await bcrypt.hash(password, 10);
  }

  if (Object.keys(updateData).length === 0) {
    throw new ValidationError("No update data provided");
  }

  const updatedUser = await userRepository.update(userId, updateData);

  return {
    user: updatedUser,
  };
};

const deleteMe = async (userId) => {
  await userRepository.deleteById(userId);
};

const searchByEmail = async (email, currentUserId) => {
  const user = await userRepository.searchByEmail(email, currentUserId);

  if (!user) {
    throw new NotFoundError("No user found with that email");
  }

  return {
    user,
  };
};

const getById = async (id) => {
  const user = await userRepository.findById(id);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return {
    user,
  };
};

const updateStatus = async (userId, isOnline) => {
  if (typeof isOnline !== "boolean") {
    throw new ValidationError("isOnline must be boolean");
  }

  const user = await userRepository.updateOnlineStatus(userId, isOnline);

  return {
    user,
  };
};

export { getMe, updateMe, deleteMe, searchByEmail, getById, updateStatus };
