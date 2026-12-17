
import api from "../api/axios";

// User information returned by the backend
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  department?: string;
}

// Common response returned by login and registration
export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: AuthUser;
}

// Data required for registration
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  department: string;
}

// Data required for login
export interface LoginRequest {
  email: string;
  password: string;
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
