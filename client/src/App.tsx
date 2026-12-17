
import { RouterProvider } from "react-router-dom";
import { Toaster } from "sonner";

import { router } from "./routes/router";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </AuthProvider>
  );
}

export default App;
