export default function ErrorPage({ code, message, image }) {
    return (
        <div className="flex flex-col items-center justify-center h-screen text-center">

            {/* CODE */}
            <h1 className="text-6xl font-bold text-hijau mb-4">
                {code}
            </h1>

            {/* MESSAGE */}
            <p className="text-lg text-gray-600 mb-4">
                {message}
            </p>

            {/* IMAGE */}
            {image && (
                <img 
                    src={image} 
                    alt="error" 
                    className="w-64 mb-6"
                />
            )}

            {/* BUTTON */}
            <a href="/" className="bg-hijau text-white px-4 py-2 rounded-lg">
                Back to Home
            </a>

        </div>
    );
}