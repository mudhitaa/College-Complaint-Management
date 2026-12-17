
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { loginSchema, type LoginFormData } from "../../schemas/authSchema";
import { useAuth } from "../../context/AuthContext";

import Input from "../ui/Input";
import PasswordInput from "../ui/PasswordInput";
import Button from "../ui/Button";

function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true);

      const user = await login({
        email: data.email,
        password: data.password,
      });

      toast.success("Login successful! Welcome back.");

      if (user.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/student", { replace: true });
      }
    } catch (error) {
      const message =
        error instanceof Error && "response" in error
          ? (error as { response?: { data?: { message?: string } } })
              .response?.data?.message
          : undefined;

      toast.error(message || "Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-7">
        <h2 className="font-heading text-3xl font-semibold text-cream">
          Welcome Back
        </h2>

        <p className="mt-2 text-sm text-cream/80">
          Log in to access your CampusCare account.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          error={errors.email?.message}
        />

        <PasswordInput
          placeholder="Enter your password"
          {...register("password")}
          error={errors.password?.message}
        />

        <div className="flex justify-end">
          <button
            type="button"
            className="text-sm text-cream/80 hover:text-white transition-colors"
            onClick={() => toast.info("Password recovery will be available soon.")}
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          fullWidth
          size="large"
          disabled={isLoading}
        >
          {isLoading ? "Logging in..." : "Log In"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-cream/90">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-white underline underline-offset-4 hover:text-cream"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default LoginForm;
