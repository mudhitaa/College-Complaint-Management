
import AccountInformation from "../../components/account/AccountInformation";
import ChangePasswordSection from "../../components/account/ChangePasswordSection";

function AccountSettings() {
  return (
    <div className="space-y-8">
      <AccountInformation />

      <ChangePasswordSection />
    </div>
  );
}

export default AccountSettings;
