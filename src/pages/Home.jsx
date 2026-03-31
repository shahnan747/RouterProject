import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center text-center min-h-[70vh] px-4">
            <h1 className="text-3xl font-bold mb-4">
                Welcome to User App
            </h1>

            <p className="text-gray-600 max-w-xl mb-6">
                This application demonstrates how to use React Router for navigation,
                dynamic routing, and data handling. You can explore different pages,
                view a list of users, and check individual user details.
            </p>

            <div className="flex justify-center gap-4">
                <Link to="/about" className="bg-blue-500 text-white px-4 py-2 rounded">
                    About
                </Link>

                <Link to="/users" className="bg-green-500 text-white px-4 py-2 rounded">
                    Users
                </Link>
            </div>
        </div>
    );
}
