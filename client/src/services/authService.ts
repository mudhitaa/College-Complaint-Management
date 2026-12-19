
import api from "../api/axios";

// User information returned by the backend
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  academicDepartment?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: AuthUser;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  academicDepartment: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

// Register a student
export const registerUser = async (
  data: RegisterRequest
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/register", data);
  return response.data;
};

// Login a user
export const loginUser = async (
  data: LoginRequest
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/login", data);
  return response.data;
};

export const changePassword = async (
  data: ChangePasswordRequest
) => {
  const response = await api.patch(
    "/auth/change-password",
    data
  );

  return response.data;
};

export const updateStudentName = async (name: string) => {
  const response = await api.patch("/auth/update-name", {
    name,
  });

  return response.data;
};