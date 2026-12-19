
import { useState } from "react";
import {
  UserRound,
  Mail,
  GraduationCap,
  ShieldCheck,
  Pencil,
  Check,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "../../context/AuthContext";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { updateStudentName } from "../../services/authService";

function AccountInformation() {
  const { user, updateUser } = useAuth();

  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [isSaving, setIsSaving] = useState(false);

  if (!user) return null;

  const handleCancel = () => {
    setName(user.name);
    setIsEditingName(false);
  };

  const handleSaveName = async () => {
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      toast.error("Name must contain at least 2 characters.");
      return;
    }

    if (trimmedName.length > 100) {
      toast.error("Name cannot exceed 100 characters.");
      return;
    }

    if (trimmedName === user.name) {
      setIsEditingName(false);
      return;
    }

    try {
      setIsSaving(true);

      const response = await updateStudentName(trimmedName);

      updateUser(response.user);
      setName(response.user.name);
      setIsEditingName(false);

      toast.success("Your name has been updated successfully.");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Unable to update your name."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const accountDetails = [
    {
      label: "Full Name",
      value: user.name,
      icon: UserRound,
    },
    {
      label: "College Email",
      value: user.email,
      icon: Mail,
    },
    {
      label: "Account Role",
      value: user.role === "admin" ? "Administrator" : "Student",
      icon: ShieldCheck,
    },
    ...(user.role === "student"
      ? [
          {
            label: "Academic Department",
            value: user.academicDepartment || "Not specified",
            icon: GraduationCap,
          },
        ]
      : []),
  ];

  return (
    <Card padding="large">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {accountDetails.map((detail) => {
          const Icon = detail.icon;
          const isName = detail.label === "Full Name";

          return (
            <div
              key={detail.label}
              className="rounded-xl border border-brand-dark bg-[#ebccc9] p-4"
            >
              <div className="mb-2 flex items-center gap-2 text-brand-dark">
                <Icon size={17} />
                <span className="text-sm font-medium">{detail.label}</span>
              </div>

              {isName && user.role === "student" && isEditingName ? (
                <div className="space-y-3">
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    maxLength={100}
                    autoFocus
                  />

                  <div className="flex flex-wrap gap-2 align-center justify-end">
                    <Button
                      size="small"
                      onClick={handleSaveName}
                      disabled={isSaving}
                    >
                      {isSaving ? "Saving..." : "Save"}
                    </Button>

                    <Button
                      size="small"
                      variant="secondary"
                      onClick={handleCancel}
                      disabled={isSaving}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="break-words font-medium text-ink">
                    {detail.value}
                  </p>

                  {isName && user.role === "student" && (
                    <button
                      type="button"
                      onClick={() => setIsEditingName(true)}
                      className="flex items-center gap-1 text-sm font-medium text-brand-dark transition hover:text-brand"
                    >
                      <Pencil size={14} />
                      Edit
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {user.role === "student" && (
        <div className="mt-6 rounded-lg border border-brand-dark bg-cream p-4">
          <p className="text-sm text-gray-600">
            <strong className="text-ink">
              Need to correct other information?
            </strong><br />
            Please contact the college administration. Your college email
            and academic department cannot be edited directly.
          </p>
        </div>
      )}
    </Card>
  );
}

export default AccountInformation;
