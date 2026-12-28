
function Loading({ message = 'Loading...' }) {

    return (
        <div className="flex flex-col items-center justify-center py-10">

            {/* Loading Spinner */}
            <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin">
            </div>

            {/* Loading Message */}
            <p className="mt-4 text-gray-600 text-sm font-medium">
                {message}
            </p>

        </div>
    );
}

export default Loading;
