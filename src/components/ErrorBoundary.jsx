import React from "react";

export default class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Unhandled render error:", error);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div className="eb" role="alert">
        <h1 className="eb__title">Something went wrong</h1>
        <p className="eb__text">
          An unexpected error stopped the page from loading.
        </p>
        <button
          type="button"
          className="eb__button"
          onClick={() => window.location.reload()}
        >
          Reload page
        </button>
      </div>
    );
  }
}
