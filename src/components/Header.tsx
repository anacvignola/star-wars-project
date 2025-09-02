import React from "react";
import { currentUser, logout } from "./../lib/auth";

type Props = { onLogout?: () => void };

const Header: React.FC<Props> = ({ onLogout }) => {
  const user = currentUser();
  return (
    <header className="bg-white shadow-sm">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="logo" className="h-8 w-8" />
          <h1 className="text-lg font-semibold">StarWars Explorer</h1>
        </div>
        <div>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm">Olá, {user.name}</span>
              <button
                onClick={() => {
                  logout();
                  onLogout && onLogout();
                }}
                className="px-3 py-1 rounded-md border text-sm"
              >
                Sair
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
};

export default Header;
