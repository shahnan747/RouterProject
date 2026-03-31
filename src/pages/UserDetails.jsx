import { useParams, useLoaderData, useNavigate } from "react-router-dom";

export default function UserDetails() {
    const { id } = useParams();
    const users = useLoaderData();
    const navigate = useNavigate();

    const user = users.find(u => u.id === parseInt(id));

    if (!user) {
        return <h2 className="text-red-500">User not found</h2>;
    }

    return (
        <div className="max-w-md mx-auto border p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">User Details</h2>

            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>

            <button
                onClick={() => navigate("/users")}
                className="mt-4 bg-gray-700 text-white px-4 py-2 rounded"
            >
                Go Back
            </button>
        </div>
    );
}