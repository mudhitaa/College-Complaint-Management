
import { LockKeyhole } from "lucide-react";

import Card from "../ui/Card";
import ChangePasswordForm from "../layout/ChangePasswordForm";

function ChangePasswordSection() {
  return (
    <Card padding="large">
      <div className="mb-6">
        <div className="mb-2 flex items-center gap-2">
          <LockKeyhole size={20} className="text-brand" />

          <h2 className="font-heading text-xl font-semibold text-ink">
            Change Password
          </h2>
        </div>
      </div>

      <div className="max-w-xl">
        <ChangePasswordForm />
      </div>
    </Card>
  );
}

export default ChangePasswordSection;
