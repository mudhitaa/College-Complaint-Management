
import AuthBranding from "../../components/layout/AuthBranding";
import RegisterForm from "../../components/layout/RegisterForm";
import loginBackground from "../../assets/login_bg.jpg";
import registerImage from "../../assets/register_img.jpg";

function Register() {
  return (
    <main
      className="min-h-dvh bg-cover bg-center bg-no-repeat flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundImage: `url(${loginBackground})` }}
    >
      <div
        className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2
        overflow-hidden rounded-2xl sm:rounded-3xl
        shadow-xl border border-[#DCCBBC]"
      >
        {/* Left: Registration form */}
        <section className="bg-brand flex items-center justify-center
          px-6 py-10 sm:px-10 md:p-10 lg:p-12
          order-2 md:order-1">

          <RegisterForm />
        </section>

        {/* Right: Branding and illustration */}
        <div className="order-1 md:order-2">
          <AuthBranding image={registerImage} />
        </div>

      </div>
    </main>
  );
}

export default Register;
