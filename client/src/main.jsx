import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

// Bir hata olursa sayfa boş kalmasın, hatayı ekranda göster
class Boundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error)
      return (
        <pre style={{ color: "#ff9b9b", padding: "2rem", whiteSpace: "pre-wrap", font: "14px/1.6 monospace" }}>
          {String(this.state.error?.stack || this.state.error)}
        </pre>
      );
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <Boundary>
    <App />
  </Boundary>
);
