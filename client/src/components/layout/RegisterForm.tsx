
import { Link } from "react-router-dom";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Select from "../ui/Select";

const departments = [
  { label: "Computer Engineering", value: "Computer Engineering" },
  { label: "Civil Engineering", value: "Civil Engineering" },
  { label: "Electrical Engineering", value: "Electrical Engineering" },
  { label: "CSIT", value: "CSIT" },
  { label: "BCA", value: "BCA" },
  { label: "Administration", value: "Administration" },
  { label: "IT Department", value: "IT Department" },
  { label: "Other", value: "Other" },
];

function RegisterForm() {
  return (
    <div className="w-full max-w-md">
      <div className="mb-6">
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-cream">
          Create Account
        </h2>

        <p className="text-cream/80 mt-2 text-sm sm:text-base">
          Join CampusCare and make your voice heard.
        </p>
      </div>

      <form className="space-y-4">
        <Input
          type="text"
          name="name"
          placeholder="Full name"
          autoComplete="name"
          required
        />

        <Input
          type="email"
          name="email"
          placeholder="Email address"
          autoComplete="email"
          required
        />

        <Select
          name="department"
          options={departments}
          placeholder="Select your department"
          required
        />

        <Input
          type="password"
          name="password"
          placeholder="Password"
          autoComplete="new-password"
          required
        />

        <Input
          type="password"
          name="confirmPassword"
          placeholder="Confirm password"
          autoComplete="new-password"
          required
        />

        <Button type="submit" fullWidth>
          Create Account
        </Button>
      </form>

      <p className="text-center text-sm text-cream/90 mt-6">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-cream underline underline-offset-4 hover:text-white"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}

export default RegisterForm;
