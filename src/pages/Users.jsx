import { useLoaderData, Link } from "react-router-dom";

export default function Users() {
    const users = useLoaderData();

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">Users List</h2>

            <div className="grid md:grid-cols-2 gap-4">
                {users.map(user => (
                    <div key={user.id} className="border p-4 rounded shadow hover:shadow-lg">
                        <h3 className="font-semibold">{user.name}</h3>


                        <Link
                            to={`/users/${user.id}`}
                            className="text-blue-500 mt-2 inline-block"
                        >
                            View Details →
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
