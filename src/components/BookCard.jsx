import { useState, useEffect } from 'react'

const BookCard = ({ book }) => {
  const [coverUrl, setCoverUrl] = useState('')

  useEffect(() => {
    if (book.cover_i) {
      setCoverUrl(`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`)
    }
  }, [book.cover_i])

  const formatAuthors = (authors) => {
    if (!authors || authors.length === 0) return 'Unknown Author'
    return authors.slice(0, 2).join(', ') + (authors.length > 2 ? '...' : '')
  }

  const truncate = (text, maxLength = 120) => {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength) + '...'
  }

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2 hover:scale-[1.02] border border-gray-100">
      {/* Cover Image */}
      <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextElementSibling.style.display = 'block'
            }}
          />
        ) : null}
        {!coverUrl && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-bold text-xl text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {book.title || 'Untitled'}
        </h3>
        
        <p className="text-sm text-gray-500 mb-3">
          by {formatAuthors(book.author_name)}
        </p>
        
        {book.first_publish_year && (
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mb-4">
            {book.first_publish_year}
          </div>
        )}
        
        {book.edition_count && (
          <div className="text-sm text-gray-500 mb-4">
            {book.edition_count.toLocaleString()} editions
          </div>
        )}
        
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
          {truncate(book.subtitle || book.title || 'No description available')}
        </p>
      </div>
    </div>
  )
}

export default BookCard