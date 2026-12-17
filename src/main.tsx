import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ToastStatus } from "./toast";

class ErrorScreen extends React.Component<any, any> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <div style={{ padding: 32, textAlign: "center" }}><p>Something went wrong.</p><button onClick={() => location.reload()}>Try again</button></div>;
  }
}

const root = document.getElementById("root")!;
ReactDOM.createRoot(root).render(<ErrorScreen><App /><ToastStatus /></ErrorScreen>);

// Dark mode is a class on the app's outer element; the styles need it on the page.
const syncDark = () => document.documentElement.classList.toggle("dark", !!root.firstElementChild?.classList.contains("dark"));
new MutationObserver(syncDark).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
