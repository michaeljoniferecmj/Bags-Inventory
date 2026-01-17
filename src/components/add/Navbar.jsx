import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function Navbar() {
  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) console.error("Logout error:", error);
    window.location.href = "/"; // redirect to login/home after logout ✔
  }

  return (
    <nav className="w-full bg-cardBg border-b border-borderLight shadow-sm px-8 py-4 flex justify-between items-center">
      {/* LEFT LOGO/TITLE */}
      <h1 className="text-2xl font-bold text-bluePrimary">
        Inventory Management
      </h1>

      {/* RIGHT NAV ITEMS */}
      <div className="flex gap-8 text-base font-semibold text-textDark">
        <Link to="/" className="hover:text-blueAccent transition">
          Home
        </Link>
        <Link to="/add" className="hover:text-blueAccent transition">
          Add
        </Link>
        <Link to="/payments" className="hover:text-blueAccent transition">
          Payments
        </Link>
        <Link to="/boxes" className="hover:text-blueAccent transition">
          Boxes
        </Link>
        <span
          onClick={handleLogout}
          className="flex gap-8 text-base font-semibold text-textDark cursor-pointer transition"
        >
          Logout
        </span>
      </div>
    </nav>
  );
}
