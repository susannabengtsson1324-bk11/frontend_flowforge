import { useState } from "react";
import { Image } from "./UI/Image.jsx";
import ProfileMini from "../assets/Logotype-6.svg";

const PRESENCE = { label: "Online", color: "#00ff66" };

export default function AppBranding({ language, user }) {
  const [presenceHovered, setPresenceHovered] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        flex: "0 1 auto",
        minWidth: 0,
        gap: "0.5rem",
        marginLeft: 0,
      }}
    >
      <Image
        id="profile-mini"
        src={ProfileMini}
        alt=""
        style={{
          display: "block",
          width: "15px",
          height: "15px",
          padding: "2px",
          boxSizing: "content-box",
          objectFit: "cover",
          borderRadius: "30%",
          outline: "1px solid #fff",
          outlineOffset: "2px",
        }}
      />

      <span
        style={{
          color: "#fff",
          fontSize: "0.75rem",
          fontFamily: "'Fredoka', sans-serif",
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {language === "sv" ? "Välkommen" : "Welcome"}
        {user ? `, ${user.name}` : ""}
      </span>

      <span
        onMouseEnter={() => setPresenceHovered(true)}
        onMouseLeave={() => setPresenceHovered(false)}
        onFocus={() => setPresenceHovered(true)}
        onBlur={() => setPresenceHovered(false)}
        tabIndex={0}
        style={{
          position: "relative",
          display: "inline-flex",
          flex: "0 0 auto",
          cursor: "default",
        }}
      >
        <span
          aria-label={PRESENCE.label}
          role="img"
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: PRESENCE.color,
          }}
        />

        {presenceHovered && (
          <span
            role="tooltip"
            style={{
              position: "absolute",
              top: "14px",
              left: "50%",
              transform: "translateX(-50%)",
              padding: "4px 8px",
              borderRadius: "4px",
              backgroundColor: "#222",
              color: "#00ff66",
              fontSize: "9px",
              whiteSpace: "nowrap",
              zIndex: 10,
            }}
          >
            {PRESENCE.label}
          </span>
        )}
      </span>
    </div>
  );
}
