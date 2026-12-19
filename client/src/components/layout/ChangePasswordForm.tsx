
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import PasswordInput from "../ui/PasswordInput";
import Button from "../ui/Button";

import {
  changePasswordSchema,
  type ChangePasswordFormData,
} from "../../schemas/authSchema";

import { changePassword } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

function ChangePasswordForm() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ChangePasswordFormData) => {
    try {
      await changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });

      toast.success("Password changed successfully. Please log in again.");

      logout();
      navigate("/login", { replace: true });
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        "Unable to change password. Please try again.";

      toast.error(message);
    }
  };

    return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <PasswordInput
        label="Current Password"
        placeholder="Enter your current password"
        {...register("currentPassword")}
        error={errors.currentPassword?.message}
        />

        <PasswordInput
        label="New Password"
        placeholder="Enter your new password"
        {...register("newPassword")}
        error={errors.newPassword?.message}
        />

        <PasswordInput
        label="Confirm New Password"
        placeholder="Re-enter your new password"
        {...register("confirmPassword")}
        error={errors.confirmPassword?.message}
        />

        <div className="pt-2">
        <Button
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            disabled={isSubmitting}
        >
            {isSubmitting ? "Saving Password..." : "Save"}
        </Button>
        </div>
    </form>
    );
}

export default ChangePasswordForm;
