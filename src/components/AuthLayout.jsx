export default function AuthLayout({
  icon: Icon,
  logo,
  title,
  subtitle,
  footer,
  children,
}) {
  return (
    <main className="auth-layout">
      <section className="auth-container">
        <header className="auth-header">
          <div className="auth-icon">
            {logo ? (
              <img src={logo} alt="FlowForge" className="auth-logo" />
            ) : (
              <Icon size={28} aria-hidden="true" />
            )}
          </div>

          <h1>{title}</h1>

          {subtitle && <p>{subtitle}</p>}
        </header>

        <div className="auth-card">{children}</div>

        {footer && <p className="auth-footer">{footer}</p>}
      </section>
    </main>
  );
}