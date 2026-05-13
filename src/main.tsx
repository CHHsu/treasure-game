
  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  import { AuthProvider } from "./contexts/AuthContext.tsx";
  import { Toaster } from "sonner";
  import "./index.css";

  createRoot(document.getElementById("root")!).render(
    <AuthProvider>
      <App />
      <Toaster position="bottom-right" />
    </AuthProvider>
  );
  