import { useState, useEffect, useCallback } from 'react'
import BookCard from './components/BookCard'
import SearchBar from './components/SearchBar'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'

const API_BASE_URL = 'https://openlibrary.org/search.json'
const ITEMS_PER_PAGE = 20

function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)

  const fetchBooks = useCallback(async (query = 'javascript', pageNum = 1) => {
    setLoading(true)
    setError(null)
    
    try {
      const params = new URLSearchParams({
        q: query,
        page: pageNum,
        limit: ITEMS_PER_PAGE
      })
      
      const response = await fetch(`${API_BASE_URL}?${params}`)
      
      if (!response.ok) {
        throw new Error('Failed to fetch books')
      }
      
      const data = await response.json()
      setBooks(data.docs || [])
      
    } catch (err) {
      setError(err.message)
      setBooks([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchBooks('javascript', 1)
  }, [fetchBooks])

  const handleSearch = (query) => {
    setSearchTerm(query)
    setPage(1)
    fetchBooks(query, 1)
  }

  const handleNextPage = () => {
    const nextPage = page + 1
    setPage(nextPage)
    fetchBooks(searchTerm || 'javascript', nextPage)
  }

  const handlePrevPage = () => {
    if (page > 1) {
      const prevPage = page - 1
      setPage(prevPage)
      fetchBooks(searchTerm || 'javascript', prevPage)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            📚 Book Explorer
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover millions of books from the world's largest open library catalog
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar 
          onSearch={handleSearch}
          initialValue={searchTerm}
          className="mb-12"
        />

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-20">
            <LoadingSpinner />
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <ErrorMessage 
            message={error}
            onRetry={() => fetchBooks(searchTerm || 'javascript', page)}
          />
        )}

        {/* Books Grid */}
        {!loading && !error && books.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {books.map((book, index) => (
                <BookCard key={`${book.key}-${index}`} book={book} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handlePrevPage}
                disabled={page === 1}
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                ← Previous Page
              </button>
              
              <span className="text-lg font-semibold text-gray-700">
                Page {page}
              </span>
              
              <button
                onClick={handleNextPage}
                className="px-6 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Next Page →
              </button>
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && !error && books.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6">
              <svg className="w-full h-full text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No books found</h3>
            <p className="text-gray-500 mb-6">Try searching for something else</p>
            <SearchBar onSearch={handleSearch} className="max-w-md mx-auto" />
          </div>
        )}
      </div>
    </div>
  )
}

export default App