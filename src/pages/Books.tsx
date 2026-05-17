

import { useEffect, useState } from 'react'
import { deleteBook, getBooks } from '../api/books'
import type { Book } from '../types/book'
import BookCard from '../components/BookCard'

const Books = () => {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)

  const fetchBooks = async () => {
    try {
      const data = await getBooks()
      setBooks(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  const handleDelete = async (id: number) => {
    await deleteBook(id)

    setBooks((prev) => prev.filter((book) => book.id !== id))
  }

  if (loading) {
    return <p className="p-6">Loading...</p>
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Books</h1>

      <div className="grid md:grid-cols-3 gap-4">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  )
}

export default Books