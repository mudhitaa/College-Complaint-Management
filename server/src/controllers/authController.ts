
//Receives the HTTP request, calls the service, and sends the HTTP response.


import { Request, Response } from "express";

import {
  registerUserService,
  loginUserService,
  createAdminService,
  AuthServiceError,
  changePasswordService,
  updateStudentNameService,
} from "../services/authService.js";

// REGISTER STUDENT
export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, academicDepartment } = req.body;

    const result = await registerUserService({
      name,
      email,
      password,
      academicDepartment
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      ...result
    });
  } catch (error) {
    if (error instanceof AuthServiceError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message
      });
    }

    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error during registration"
    });
  }
};

// LOGIN
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const result = await loginUserService({
      email,
      password
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      ...result
    });
  } catch (error) {
    if (error instanceof AuthServiceError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message
      });
    }

    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error during login"
    });
  }
};

// CREATE ADMIN
export const createAdmin = async (req: Request, res: Response) => {
  try {
    const { name, email, password, setupKey } = req.body;

    const result = await createAdminService({
      name,
      email,
      password,
      setupKey
    });

    return res.status(201).json({
      success: true,
      message: "Admin account created successfully",
      ...result
    });
  } catch (error) {
    if (error instanceof AuthServiceError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message
      });
    }

    console.error("Admin creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while creating admin account"
    });
  }
};

// CHANGE PASSWORD
export const changePassword = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await changePasswordService(
      req.user!.userId,
      req.body
    );

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    if (error instanceof AuthServiceError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong while changing your password",
    });
  }
};

//change name
export const updateStudentName = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await updateStudentNameService(
      req.user!.userId,
      req.body.name
    );

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    if (error instanceof AuthServiceError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update name",
    });
  }
};
