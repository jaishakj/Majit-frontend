import { BrowserRouter } from "react-router-dom";
import Router from "./routes/Router";
import { ToastProvider } from "./components/feedback/Toast/Toast";
import "./styles/global.css";

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Router />
      </ToastProvider>
    </BrowserRouter>
  );
}
