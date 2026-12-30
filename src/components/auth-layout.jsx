export default function AuthLayout({
  icon: Icon,
  logo,
  title,
  subtitle,
  footer,
  children,
  aside,
  className = "",
}) {
  return (
    <main className={`auth-layout ${className}`}>
      <section
        className={`auth-container${aside ? " auth-container--with-help" : ""}`}
        aria-labelledby="auth-title"
      >
        <header className="auth-header">
          <div className="auth-icon" aria-hidden={logo ? undefined : true}>
            {logo ? (
              <img
                src={logo}
                alt="FlowForge logotype"
                width={120}
                height={120}
                className="auth-logo"
              />
            ) : Icon ? (
              <Icon size={24} aria-hidden="true" />
            ) : null}
          </div>

          <h1 id="auth-title">{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </header>

        <div className="auth-card">{children}</div>

        {aside}

        {footer && <footer className="auth-footer">{footer}</footer>}
      </section>
    </main>
  );
}
