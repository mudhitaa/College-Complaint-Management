
import { Link } from "react-router-dom";
import Logo from "../../components/layout/Logo";
import Button from "../../components/ui/Button";

function ForgotPassword() {
  return (
    <main className="min-h-dvh bg-cream flex items-center justify-center p-4">
      <div className="w-full max-w-4xl rounded-2xl border border-beige bg-white p-7 shadow-lg sm:p-10">

        <div className="text-center mb-4">
          <Logo size="large" />
        </div>

       
        <div className="rounded-xl bg-cream border border-beige p-5 space-y-4">
        <div>
            <h2 className="font-semibold text-brand text-lg">
            Need a Password Reset?
            </h2>
            <p className="text-sm text-gray-600 mt-1">
            Follow these steps to regain access to your CampusCare account.
            </p>
        </div>

        <ol className="space-y-4 text-sm text-ink">
            <li className="flex gap-3">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center font-semibold">
                1
            </span>
            <div>
                <p className="font-semibold">Visit the IT Department</p>
                <p className="text-gray-600 mt-1">
                Contact your college's IT Department or system administrator
                and request a CampusCare password reset.
                </p>
            </div>
            </li>

            <li className="flex gap-3">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center font-semibold">
                2
            </span>
            <div>
                <p className="font-semibold">Verify Your Identity</p>
                <p className="text-gray-600 mt-1">
                Provide your registered email address, student ID, and
                any other details requested for verification.
                </p>
            </div>
            </li>

            <li className="flex gap-3">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center font-semibold">
                3
            </span>
            <div>
                <p className="font-semibold">Receive Your Password Reset</p>
                <p className="text-gray-600 mt-1">
                Once your identity is verified, the administrator will
                help you reset your password and provide temporary
                login instructions.
                </p>
            </div>
            </li>

            <li className="flex gap-3">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center font-semibold">
                4
            </span>
            <div>
                <p className="font-semibold">Can't Visit the IT Department?</p>
                <p className="text-gray-600 mt-1">
                Contact the IT support personnel through campuscare.it@gmail.com or 9800011111. Include your full name, registered
                email address, student ID, and a brief explanation of
                your request.
                </p>
            </div>
            </li>
            <li className="flex gap-3">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center font-semibold">
                5
            </span>
            <div>
                <p className="font-semibold">Receive Your Password Reset</p>
                <p className="text-gray-600 mt-1">
                Once your identity is verified, a reset password link will be sent to your campus email address with 1-2 business days.
                </p>
            </div>
            </li>
        </ol>
        </div>



        <div className="mt-7">
          <Link to="/login">
            <Button fullWidth size="large">
              Back to Login
            </Button>
          </Link>
        </div>

      </div>
    </main>
  );
}

export default ForgotPassword;
