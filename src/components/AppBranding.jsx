import { useId } from "react";
import { Image } from "./UI/Image.jsx";
import ProfileMini from "../assets/logotype-6.svg";

const PRESENCE_LABEL = "Online";

export default function AppBranding({ language, user }) {
  const tooltipId = useId();

  return (
    <div className="app-branding">
      <Image
        id="profile-mini"
        src={ProfileMini}
        alt="FlowForge profile logotype"
        width={15}
        height={15}
        className="app-branding__avatar"
      />

      <p className="app-branding__welcome">
        {language === "sv" ? "Välkommen" : "Welcome"}
        {user ? `, ${user.name}` : ""}
      </p>

      <span
        className="app-branding__presence"
        tabIndex={0}
        aria-describedby={tooltipId}
      >
        <span
          className="app-branding__dot"
          role="img"
          aria-label={PRESENCE_LABEL}
        />
        <span role="tooltip" id={tooltipId} className="app-branding__tooltip">
          {PRESENCE_LABEL}
        </span>
      </span>
    </div>
  );
}
