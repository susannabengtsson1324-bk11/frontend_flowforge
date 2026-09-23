import { createContext, useContext, useEffect, useRef, useState } from "react";

const MenuContext = createContext(null);

const fontFamily = '"Literaturnaya", sans-serif';
const fontWeight = 400;
const borderColor = "rgba(245, 245, 240, 0.6)";

export function Box({ css = {}, style, children, ...props }) {
  const resolvedStyle = {
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box",
    backgroundColor:
      css.backgroundColor === "surface" ? "#111" : css.backgroundColor,
    padding: css.padding === "medium" ? "16px" : css.padding,
    borderRadius:
      css.borderRadius === "medium" ? "8px" : css.borderRadius,
    fontFamily,fontWeight,
    ...style,
  };

  return (
    <div {...props} style={resolvedStyle}>
      {children}
    </div>
  );
}

export function Button({ children, type = "button", style, ...props }) {
  return (
    <button
      type={type}
      {...props}
      style={{
        maxWidth: "100%",
        minHeight: "30px",
        fontFamily,fontWeight,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function Menu({ trigger, children, ...props }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <MenuContext.Provider value={{ close: () => setOpen(false) }}>
      <div
        ref={menuRef}
        {...props}
        style={{
          position: "relative",
          display: "inline-block",
          maxWidth: "100%",
          fontFamily,fontWeight,
          ...props.style,
        }}
      >
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            maxWidth: "100%",
            padding: "0.5rem 0.75rem",
            background: "transparent",
            border: 0,
            fontFamily,
            fontWeight,
          }}
        >
          {trigger}
        </button>

        {open && (
          <div
            role="menu"
            style={{
              position: "absolute",
              top: "calc(100% + 4px)",
              right: 0,
              zIndex: 1000,
              width: "max-content",
              minWidth: "7rem",
              maxWidth: "calc(100vw - 1.5rem)",
              padding: "0.25rem",
              overflow: "hidden",
              color: "#fff",
              backgroundColor: "#111",
              border: `0.5px solid ${borderColor}`,
              borderRadius: "4px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
              fontFamily,fontWeight,
              fontSize: "0.8rem",
            }}
          >
            {children}
          </div>
        )}
      </div>
    </MenuContext.Provider>
  );
}

export function MenuGroup({ title, children }) {
  return (
    <div style={{ marginBottom: "0.25rem" }}>
      {title && (
        <div
          style={{
            padding: "0.25rem 0.3rem",
            color: "#00ff66",
            fontSize: "0.75rem",
            fontWeight,
          }}
        >
          {title}
        </div>
      )}

      {children}
    </div>
  );
}

export function MenuDivider() {
  return (
    <div
      aria-hidden="true"
      style={{
        height: "1px",
        margin: "0.5rem 0",
        backgroundColor: "rgba(255, 255, 255, 0.2)",
      }}
    />
  );
}

export function MenuItem({
  id,
  children,
  onAction,
  disabled = false,
  style,
  ...props
}) {
  const menu = useContext(MenuContext);

  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={() => {
        onAction?.(id);
        menu?.close();
      }}
      {...props}
      style={{
        display: "block",
        width: "100%",
        minHeight: "32px",
        padding: "0.25rem 0.3rem",
        color: "#fff",
        background: "transparent",
        border: 0,
        textAlign: "left",
        fontFamily,
        fontWeight,
        fontSize: "0.8rem",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        ...style,
      }}
    >
      {children}
    </button>
  );
}