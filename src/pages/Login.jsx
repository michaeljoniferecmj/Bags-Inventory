import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) alert(error.message);
  }

  return (
    <div className="min-h-screen bg-softBg flex items-center justify-center px-6">
      <div className="bg-cardBg border border-borderLight rounded-2xl shadow-sm w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        {/* LEFT SIDE → IMAGE */}
        <div className="hidden md:block">
          <img
            src="/images/main.jpg" // ← place your image inside /public folder ✔
            alt="Preloved Bags"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT SIDE → LOGIN FORM */}
        <div className="p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-blueDark mb-6 text-center">
            Login to Inventory
          </h2>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-borderLight rounded-lg p-3 text-sm"
              required
              autoComplete="username"
            />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-borderLight rounded-lg p-3 text-sm"
              required
              autoComplete="current-password"
            />

            <button
              type="submit"
              className="w-full bg-bluePrimary text-white rounded-lg py-3 font-semibold text-sm hover:opacity-90 transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
