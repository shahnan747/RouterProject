import { NavLink, Outlet } from "react-router-dom";

export default function RootLayout() {
    return (
        <div>
            <nav className="bg-blue-600 text-white p-4 flex gap-6">
                <NavLink to="/" className={({ isActive }) =>
                    isActive ? "font-bold underline" : ""
                }>
                    Home
                </NavLink>

                <NavLink to="/about" className={({ isActive }) =>
                    isActive ? "font-bold underline" : ""
                }>
                    About
                </NavLink>

                <NavLink to="/users" className={({ isActive }) =>
                    isActive ? "font-bold underline" : ""
                }>
                    Users
                </NavLink>
            </nav>

            <div className="p-6">
                <Outlet />
            </div>
        </div>
    );
}