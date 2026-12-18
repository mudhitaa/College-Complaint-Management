
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import {
  registerSchema,
  type RegisterFormData,
} from "../../schemas/authSchema";

import { registerUser } from "../../services/authService";

import Input from "../ui/Input";
import Select from "../ui/Select";
import PasswordInput from "../ui/PasswordInput";
import Button from "../ui/Button";

const departmentOptions = [
  { label: "Computer Engineering", value: "Computer Engineering" },
  { label: "Civil Engineering", value: "Civil Engineering" },
  { label: "Electrical Engineering", value: "Electrical Engineering" },
  { label: "CSIT", value: "CSIT" },
  { label: "BCA", value: "BCA" },
  { label: "BBA", value: "BBA" },
  { label: "BBS", value: "BBS" },
  { label: "BBM", value: "BBM" },
  { label: "Other", value: "Other" },
];

function RegisterForm() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      academicDepartment: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setIsLoading(true);

      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
        academicDepartment: data.academicDepartment,
      });

      toast.success("Registration successful! Please log in.");

      navigate("/login");
    } catch (error) {
      const message =
        error instanceof Error && "response" in error
          ? (error as { response?: { data?: { message?: string } } })
              .response?.data?.message
          : undefined;

      toast.error(message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-7">
        <h2 className="font-heading text-3xl font-semibold text-cream">
          Create Account
        </h2>

        <p className="mt-2 text-sm text-cream/80">
          Join your campus community.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          placeholder="Enter your full name"
          {...register("name")}
          error={errors.name?.message}
        />

        <Input
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          error={errors.email?.message}
        />

        <Select
          options={departmentOptions}
          placeholder="Select your academic department"
          {...register("academicDepartment")}
          error={errors.academicDepartment?.message}
        />

        <PasswordInput
          placeholder="Create a password"
          {...register("password")}
          error={errors.password?.message}
        />

        <PasswordInput
          placeholder="Confirm your password"
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />

        <Button
          type="submit"
          fullWidth
          size="large"
          disabled={isLoading}
        >
          {isLoading ? "Creating Account..." : "Create Account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-cream/90">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-white underline underline-offset-4 hover:text-cream"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}

export default RegisterForm;
