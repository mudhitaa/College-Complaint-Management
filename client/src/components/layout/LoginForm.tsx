
import { Link } from "react-router-dom";
import Button from "../ui/Button";
import Input from "../ui/Input";

function LoginForm() {
  return (
    <div className="w-full max-w-md">
      <div className="mb-8 sm:mb-10">
      <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-cream">
        Welcome Back!
      </h2>

        <p className="text-cream/80 mt-2 text-sm sm:text-base">
          Sign in to your account.
        </p>
      </div>

      <form className="space-y-5">
        <Input
          type="email"
          name="email"
          placeholder="Email address"
          autoComplete="email"
        />

        <Input
          type="password"
          name="password"
          placeholder="Password"
          autoComplete="current-password"
        />

        <div className="flex justify-end">
          <button
            type="button"
            className="text-sm text-cream hover:underline cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        <Button type="submit" fullWidth>
          Sign In
        </Button>
      </form>

      <p className="text-center text-sm text-cream/90 mt-7">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-cream underline underline-offset-4 hover:text-white"
        >
          Create Account
        </Link>
      </p>
    </div>
  );
}

export default LoginForm;
