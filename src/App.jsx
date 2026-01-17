import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Add from "./pages/Add";
import Payments from "./pages/Payments";
import Boxes from "./pages/Boxes";
import { BagProvider } from "./context/BagContext";
import { useBags } from "./context/BagContext";

import { useState, useEffect } from "react";
import { supabase } from "./lib/supabase"; // ← required import for auth ✔
import Login from "./pages/Login"; // ← login page must exist ✔

function Protected({ children }) {
  const [session, setSession] = useState(null);
  const { fetchBags } = useBags(); // ✔ now correctly declared

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error("Session error:", error);
        return;
      }
      setSession(data.session);

      if (data.session) {
        fetchBags(); // fetch when login is confirmed
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (session) {
          fetchBags(); // fetch on login event
        }
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  if (!session) return <Login />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <BagProvider>
        <Routes>
          <Route
            path="/"
            element={
              <Protected>
                <Home />
              </Protected>
            }
          />

          <Route
            path="/add"
            element={
              <Protected>
                <Add />
              </Protected>
            }
          />

          <Route
            path="/payments"
            element={
              <Protected>
                <Payments />
              </Protected>
            }
          />

          <Route
            path="/boxes"
            element={
              <Protected>
                <Boxes />
              </Protected>
            }
          />
        </Routes>
      </BagProvider>
    </BrowserRouter>
  );
}
