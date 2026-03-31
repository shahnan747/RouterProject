import { Link } from "react-router-dom";

export default function About() {
    return (
        <div className="max-w-xl mx-auto text-center p-6">
            <h1 className="text-2xl font-bold mb-4">About This Application</h1>

            <p className="text-gray-600 mb-6">
                This User Management Application is built using React and React Router.
                It demonstrates how modern web applications handle navigation, dynamic
                routing, and data rendering in a clean and efficient way.
            </p>

            <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-3">Key Features</h2>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Client-side routing using React Router</li>
                    <li>Dynamic user detail pages</li>
                    <li>Reusable components and clean structure</li>
                    <li>Loader functions for data handling</li>
                    <li>Responsive UI using Tailwind CSS</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-3">Technologies Used</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-gray-100 p-3 rounded shadow">React</div>
                    <div className="bg-gray-100 p-3 rounded shadow">React Router</div>
                    <div className="bg-gray-100 p-3 rounded shadow">JavaScript</div>
                    <div className="bg-gray-100 p-3 rounded shadow">Tailwind CSS</div>
                    <div className="bg-gray-100 p-3 rounded shadow">HTML5</div>
                    <div className="bg-gray-100 p-3 rounded shadow">CSS3</div>
                </div>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-3">Purpose of the Project</h2>
                <p className="text-gray-700 leading-relaxed">
                    The purpose of this project is to understand and implement routing in
                    React applications. It helps in learning how to navigate between pages,
                    pass parameters through URLs, and display dynamic content based on user
                    interaction.
                </p>
            </div>

            <Link to="/" className="bg-blue-500 text-white px-4 py-2 rounded">
                Go Back
            </Link>
        </div>
    );
}
