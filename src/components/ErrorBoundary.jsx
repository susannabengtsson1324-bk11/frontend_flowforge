import React from "react";

export default class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Unhandled render error:", error);
    document.title = "Something went wrong – FlowForge";
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="eb">
        <h1 className="eb__title">Something went wrong</h1>
        <p className="eb__text" role="alert">
          An unexpected error stopped the page from loading.
        </p>
        <button
          type="button"
          className="eb__button"
          onClick={() => window.location.reload()}
        >
          Reload page
        </button>
      </main>
    );
  }
}
