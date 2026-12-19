
//Handles validation, database operations, password hashing, and JWT generation.

import bcrypt from "bcryptjs";
import jwt, { type SignOptions } from "jsonwebtoken";
import User from "../models/User.js";

const COLLEGE_EMAIL_DOMAIN = "@wonderland.edu.np";

const isCollegeEmail = (email: string): boolean => {
  return email.toLowerCase().endsWith(COLLEGE_EMAIL_DOMAIN);
};

// Custom error for authentication-related failures
export class AuthServiceError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = "AuthServiceError";
  }
}

// Generate JWT token

const generateToken = (
  userId: string,
  role: string,
  tokenVersion: number
): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  const expiresIn = (
    process.env.JWT_EXPIRES_IN || "1d"
  ) as SignOptions["expiresIn"];

  return jwt.sign(
    { userId, role, tokenVersion },
    secret,
    { expiresIn }
  );
};


// REGISTER STUDENT
export const registerUserService = async (data: {
  name: string;
  email: string;
  password: string;
  academicDepartment?: string;
}) => {
  const { name, email, password, academicDepartment } = data;

  if (!name || !email || !password) {
    throw new AuthServiceError(
      "Name, email and password are required",
      400
    );
  }

  if (password.length < 8) {
    throw new AuthServiceError(
      "Password must be at least 8 characters long",
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (!isCollegeEmail(normalizedEmail)) {
    throw new AuthServiceError(
      "Please use your official college email (@wonderland.edu.np)",
      400
    );
  }

  const existingUser = await User.findOne({
    email: normalizedEmail
  });

  if (existingUser) {
    throw new AuthServiceError(
      "An account with this email already exists",
      409
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    academicDepartment,
    role: "student"
  });

  const token = generateToken(
  user._id.toString(),
  user.role,
  user.tokenVersion
);

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      academicDepartment: user.academicDepartment
    }
  };
};

// LOGIN
export const loginUserService = async (data: {
  email: string;
  password: string;
}) => {
  const { email, password } = data;

  if (!email || !password) {
    throw new AuthServiceError(
      "Email and password are required",
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail
  }).select("+password");

  if (!user) {
    throw new AuthServiceError(
      "Invalid email or password",
      401
    );
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new AuthServiceError(
      "Invalid email or password",
      401
    );
  }

  const token = generateToken(
    user._id.toString(),
    user.role,
    user.tokenVersion
  );

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      academicDepartment: user.academicDepartment
    }
  };
};

// CREATE ADMIN
export const createAdminService = async (data: {
  name: string;
  email: string;
  password: string;
  setupKey: string;
}) => {
  const { name, email, password, setupKey } = data;

  if (!name || !email || !password || !setupKey) {
    throw new AuthServiceError(
      "Please provide all required fields",
      400
    );
  }

  const adminSetupKey = process.env.ADMIN_SETUP_KEY;

  if (!adminSetupKey || setupKey !== adminSetupKey) {
    throw new AuthServiceError(
      "Invalid admin setup key",
      403
    );
  }

  const existingAdmin = await User.findOne({
    role: "admin"
  });

  if (existingAdmin) {
    throw new AuthServiceError(
      "An admin account already exists",
      403
    );
  }

  if (password.length < 8) {
    throw new AuthServiceError(
      "Password must be at least 8 characters long",
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (!isCollegeEmail(normalizedEmail)) {
    throw new AuthServiceError(
      "Please use your official college email (@wonderland.edu.np)",
      400
    );
  }

  const existingUser = await User.findOne({
    email: normalizedEmail
  });

  if (existingUser) {
    throw new AuthServiceError(
      "Email is already registered",
      409
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    role: "admin"
  });

  return {
    user: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    }
  };
};

// CHANGE PASSWORD
export const changePasswordService = async (
  userId: string,
  data: {
    currentPassword: string;
    newPassword: string;
  }
) => {
  const { currentPassword, newPassword } = data;

  if (!currentPassword || !newPassword) {
    throw new AuthServiceError(
      "Current password and new password are required",
      400
    );
  }

  if (newPassword.length < 8) {
    throw new AuthServiceError(
      "New password must be at least 8 characters long",
      400
    );
  }

  const user = await User.findById(userId).select("+password");

  if (!user) {
    throw new AuthServiceError("User not found", 404);
  }

  const isPasswordValid = await bcrypt.compare(
    currentPassword,
    user.password
  );

  if (!isPasswordValid) {
    throw new AuthServiceError(
      "Current password is incorrect",
      400
    );
  }

  if (currentPassword === newPassword) {
    throw new AuthServiceError(
      "New password must be different from your current password",
      400
    );
  }

    user.password = await bcrypt.hash(newPassword, 10);

    // Invalidate all previously issued tokens
    user.tokenVersion += 1;

    await user.save();

  return {
    message: "Password changed successfully"
  };
};

export const updateStudentNameService = async (
  userId: string,
  name: string
) => {
  const normalizedName = name?.trim();

  if (!normalizedName) {
    throw new AuthServiceError("Full name is required", 400);
  }

  if (normalizedName.length < 2) {
    throw new AuthServiceError(
      "Full name must contain at least 2 characters",
      400
    );
  }

  if (normalizedName.length > 100) {
    throw new AuthServiceError(
      "Full name cannot exceed 100 characters",
      400
    );
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new AuthServiceError("User not found", 404);
  }

  if (user.role !== "student") {
    throw new AuthServiceError(
      "Only students can update their name through this feature",
      403
    );
  }

  user.name = normalizedName;

  await user.save();

  return {
    message: "Name updated successfully",
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      academicDepartment: user.academicDepartment,
    },
  };
};