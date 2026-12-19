
import { LockKeyhole, ShieldCheck, CheckCircle2 } from "lucide-react";

import Card from "../ui/Card";
import ChangePasswordForm from "../layout/ChangePasswordForm";

function ChangePasswordSection() {
  return (
    <Card padding="large">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">

        {/* Left: Information */}
        <div className="flex flex-col justify-center rounded-xl bg-[#F9E8E6] p-6 sm:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-dark text-white">
            <LockKeyhole size={23} />
          </div>

          <h2 className="font-heading text-2xl font-semibold text-ink">
            Your Password
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Keep your CampusCare account secure by choosing a strong,
            unique password.
          </p>

          <div className="mt-7 space-y-4">
            <p className="text-sm font-semibold text-brand-dark">
              Update Password guidelines
            </p>

            <div className="flex items-start gap-3">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-brand" />
              <p className="text-sm text-gray-600">
                Use at least 8 characters.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-brand" />
              <p className="text-sm text-gray-600">
                Choose a password different from your current one.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck size={17} className="mt-0.5 shrink-0 text-brand" />
              <p className="text-sm text-gray-600">
                You will need to log in again after changing your password.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Password form */}
        <div className="flex flex-col justify-center py-2 lg:px-2">
          <div className="mb-6">
            <h3 className="font-heading text-xl font-semibold text-ink">
              Update your password
            </h3>
          </div>

          <ChangePasswordForm />
        </div>

      </div>
    </Card>
  );
}

export default ChangePasswordSection;
