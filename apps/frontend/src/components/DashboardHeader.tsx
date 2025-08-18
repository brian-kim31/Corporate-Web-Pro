'use client';

import { useState } from 'react';

export function DashboardHeader() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="[grid-area:header] bg-surface flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold">Dashboard</h1>
      <div className="flex items-center gap-4">
        <button className="px-4 py-2 bg-accent text-black rounded font-medium hover:bg-accent/90 transition-colors">
          Download Report
        </button>
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="h-8 w-8 rounded-full bg-white/30 hover:bg-white/40 transition-colors"
          />
          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-surface border border-white/10 rounded-lg shadow-lg py-2">
              <a href="/profile" className="block px-4 py-2 hover:bg-white/10">Profile</a>
              <a href="/settings" className="block px-4 py-2 hover:bg-white/10">Settings</a>
              <button className="block w-full text-left px-4 py-2 hover:bg-white/10">Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}