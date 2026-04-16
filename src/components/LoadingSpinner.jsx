const LoadingSpinner = () => (
  <div className="flex flex-col items-center space-y-4">
    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
    <div className="text-lg font-medium text-gray-600">Loading books...</div>
  </div>
)

export default LoadingSpinner