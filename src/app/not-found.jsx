import Link from "next/link";

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center px-6">
            <h1 className="text-9xl font-extrabold text-gray-300">404</h1>
            <h2 className="mt-4 text-3xl font-bold text-gray-800">Page Not Found</h2>
            <p className="mt-2 text-gray-600 max-w-md">
                Sorry, the page you’re looking for doesn’t exist or has been moved.
            </p>
            <Link
                href="/"
                className="btn btn-secondary mt-2"
            >Go Back Home
            </Link>
        </div>
    );
};

export default NotFound

