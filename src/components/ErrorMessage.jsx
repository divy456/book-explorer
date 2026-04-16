const ErrorMessage = ({ message, onRetry }) => (
  <div className="max-w-md mx-auto text-center py-20">
    <div className="w-24 h-24 mx-auto mb-6 bg-red-100 rounded-2xl flex items-center justify-center">
      <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
    <h3 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h3>
    <p className="text-gray-600 mb-8">{message}</p>
    <button
      onClick={onRetry}
      className="px-8 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
    >
      Try Again
    </button>
  </div>
)

export default ErrorMessage