
import AuthBranding from "../../components/layout/AuthBranding";
import LoginForm from "../../components/layout/LoginForm";
import loginBackground from "../../assets/login_bg.jpg";

function Login() {
  return (
    <main
      className="min-h-dvh bg-cover bg-center bg-no-repeat flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundImage: `url(${loginBackground})` }}
    >
      <div
        className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2
        md:h-[min(620px,calc(100dvh-3rem))]
        md:min-h-[520px]
        overflow-hidden rounded-2xl sm:rounded-3xl
        shadow-xl border border-[#DCCBBC]"
      >
        <AuthBranding />

        <section className="bg-brand flex items-center justify-center px-6 py-12 sm:px-10 md:p-10 lg:p-14">
          <LoginForm />
        </section>
      </div>
    </main>
  );
}

export default Login;
