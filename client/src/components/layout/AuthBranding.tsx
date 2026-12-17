
import Logo from "./Logo";
import campusIllustration from "../../assets/campus-illustration.jpg";

interface AuthBrandingProps {
  image?: string;
}

function AuthBranding({ image = campusIllustration }: AuthBrandingProps) {
  return (
    <section
      className="h-full min-h-[200px] bg-cream flex flex-col items-center justify-center
        text-center px-6 py-8 sm:px-10 md:px-8 lg:px-12"
    >
      <Logo size="large" className="text-5xl sm:text-6xl lg:text-7xl" />

      <p className="text-ink text-base sm:text-lg mt-2">
        Your campus. Your voice.
      </p>

      <img
        src={image}
        alt="CampusCare illustration"
        className="hidden sm:block w-full max-w-[460px] max-h-[360px]
          mt-8 object-contain"
      />
    </section>
  );
}

export default AuthBranding;
