import React, { useState } from "react";
import Header from "./components/Header";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { currentUser } from "./lib/auth";

export default function App() {
  const [user, setUser] = useState(currentUser());
  const [view, setView] = useState<"login" | "register" | "dash">(
    user ? "dash" : "login"
  );

  const onAuthSuccess = () => {
    setUser(currentUser());
    setView("dash");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onLogout={() => {
          setUser(null);
          setView("login");
        }}
      />
      <main className="container py-8 flex-1">
        {!user && view === "login" && (
          <div>
            <Login onSuccess={onAuthSuccess} />
            <div className="mt-4 text-center">
              <button
                className="text-sky-600"
                onClick={() => setView("register")}
              >
                Criar conta
              </button>
            </div>
          </div>
        )}
        {!user && view === "register" && (
          <div>
            <Register onSuccess={onAuthSuccess} />
            <div className="mt-4 text-center">
              <button className="text-sky-600" onClick={() => setView("login")}>
                Já tenho conta
              </button>
            </div>
          </div>
        )}
        {user && <Dashboard />}
      </main>
      <footer className="text-center py-6 text-sm text-slate-500">
        Projeto demo • Não é um serviço real
      </footer>
    </div>
  );
}
