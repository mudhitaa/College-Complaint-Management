
import Logo from "./Logo";
import campusIllustration from "../../assets/campus-illustration.jpg";

function AuthBranding() {
  return (
    <section className="bg-cream flex flex-col items-center justify-center
      text-center px-6 py-8 sm:px-10 md:px-8 lg:px-12
      min-h-[160px] sm:min-h-[200px] md:min-h-0">

      <Logo size="large" className="text-5xl sm:text-6xl lg:text-7xl" />

      <p className="text-ink text-base sm:text-lg mt-2">
        Your campus. Your voice.
      </p>

      <img
        src={campusIllustration}
        alt="CampusCare illustration"
        className="hidden sm:block w-full max-w-[360px] max-h-[230px]
          md:max-h-[280px] mt-6 sm:mt-8 object-contain"
      />

    </section>
  );
}

export default AuthBranding;
