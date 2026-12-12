import { FaGithub, FaLinkedin, FaFile } from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";
import { RESUME_URL, GITHUB_URL, LINKEDIN_URL, EMAIL, PHONE_DISPLAY, PHONE_TEL } from "./links";

// Credits for the 3D models in the home page scene. Creative Commons licenses ask for the
// title, author, source and license wherever the work is shown, and for changes to be noted.
// Keep in sync with the License section of the README.
const MODEL_CREDITS = [
  {
    title: "Space Boi",
    author: "silvercrow101",
    url: "https://sketchfab.com/3d-models/space-boi-f6a8c6a6727b4f2cb020c8b50bb2ee60",
    license: "CC BY-NC 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-nc/4.0/",
  },
  {
    title: "Tenhun Falling Spaceman (FanArt)",
    author: "wallmasterr",
    url: "https://sketchfab.com/3d-models/tenhun-falling-spaceman-fanart-9fd80b6a259f41fd99e6f56eee686dc5",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  {
    title: "Benny Space Man",
    author: "Astral Star",
    url: "https://sketchfab.com/3d-models/benny-space-man-e1d53a3e44a04a649bb51fbe927c0ce9",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
];

const creditLink = "underline decoration-white/40 hover:text-[#02a5c5] hover:decoration-[#02a5c5] text-gray-200";

const Footer = () => {
  return (
    <footer className=" footer-gradient relative z-50 w-full bg-gradient-to-t from-[#03605a] via-[#000726] to-[#000726] text-white px-8 sm:px-8 md:px-12 lg:px-14 pb-4 sm:pt-18 md:pt-22 lg:pt-24 text-sm sm:text-base">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-6">

      {/* Icons. Icon-only links need an aria-label so screen readers can announce them
          (the title attribute is just the hover tooltip and isn't announced reliably). */}
      <div className="flex gap-4 sm:gap-6">
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub (opens in new tab)">
          <FaGithub aria-hidden="true" className="text-2xl sm:text-3xl footer-social-icon" />
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn (opens in new tab)">
          <FaLinkedin aria-hidden="true" className="text-2xl sm:text-3xl footer-social-icon" />
        </a>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" title="Resume" aria-label="Resume (opens in new tab)">
          <FaFile aria-hidden="true" className="text-2xl sm:text-3xl footer-social-icon" />
        </a>
      </div>

      {/* Contact Info */}
      <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6 text-center sm:text-left">
        <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-[#02a5c5] transition-colors footer-contact">
          <MdEmail aria-hidden="true" className="text-xl sm:text-2xl footer-social-icon" /> {EMAIL}
        </a>
        <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2 hover:text-[#02a5c5] transition-colors footer-contact">
          <MdPhone aria-hidden="true" className="text-xl sm:text-2xl footer-social-icon" /> {PHONE_DISPLAY}
        </a>
      </div>
      </div>

      {/* Model credits (required by the models' Creative Commons licenses) */}
      <div className="mt-4 pt-3 border-t border-white/15">
      <p className="text-[0.6875rem] text-gray-300 text-center leading-relaxed">
        3D models:{" "}
        {MODEL_CREDITS.map((m, i) => (
          <span key={m.title}>
            <a href={m.url} target="_blank" rel="noopener noreferrer" className={creditLink}>{m.title}</a>
            {" "}by {m.author} (
            <a href={m.licenseUrl} target="_blank" rel="license noopener noreferrer" className={creditLink}>{m.license}</a>
            ){i < MODEL_CREDITS.length - 2 ? ", " : i === MODEL_CREDITS.length - 2 ? " and " : ""}
          </span>
        ))}
        , compressed for the web.
      </p>
      </div>
    </footer>
  );
};

export default Footer;
