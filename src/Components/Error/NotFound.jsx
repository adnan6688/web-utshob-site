import { Link } from 'react-router';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex items-center justify-center px-4">
            <div className="text-center max-w-lg">
                <h1 className="text-8xl font-bold text-pink-600">
                    404
                </h1>

                <h2 className="text-2xl font-semibold mt-4">
                    Page Not Found
                </h2>

                <p className="text-gray-500 mt-3">
                    Sorry, the page you are looking for does not exist
                    or may have been moved.
                </p>

                <div className="flex justify-center gap-3 mt-8">
                    <Link
                        to="/"
                        className="flex items-center gap-2 bg-pink-600 text-white px-6 py-3 rounded-xl"
                    >
                        <Home size={18} />
                        Go Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 border px-6 py-3 rounded-xl"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
}