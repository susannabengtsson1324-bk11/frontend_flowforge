import { useId } from "react";
import { Image } from "./UI/Image.jsx";
import ProfileMini from "../assets/logotype-6.svg";

const PRESENCE_LABEL = "Online";

export default function AppBranding({ language, user }) {
  const tooltipId = useId();

  return (
    <div className="ab">
      <Image
        id="profile-mini"
        src={ProfileMini}
        alt="FlowForge profile logotype"
        width={15}
        height={15}
        className="ab__avatar"
      />

      <p className="ab__welcome">
        {language === "sv" ? "Välkommen" : "Welcome"}
        {user ? `, ${user.name}` : ""}
      </p>

      <span className="ab__presence" tabIndex={0} aria-describedby={tooltipId}>
        <span className="ab__dot" role="img" aria-label={PRESENCE_LABEL} />
        <span role="tooltip" id={tooltipId} className="ab__tooltip">
          {PRESENCE_LABEL}
        </span>
      </span>
    </div>
  );
}
