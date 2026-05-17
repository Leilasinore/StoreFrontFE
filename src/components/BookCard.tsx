import type { Book } from '../types/book'
import { Link } from 'react-router-dom'

interface Props {
  book: Book
  onDelete: (id: number) => void
}

const BookCard = ({ book, onDelete }: Props) => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="text-xl font-bold mb-2">{book.title}</h2>

      <p className="text-gray-600 mb-2">
        Author: {book.author}
      </p>

      <p className="mb-4">{book.description}</p>

      <p className="font-bold mb-4">${book.price}</p>

      <div className="flex gap-2">
                <Link
                  to={`/books/edit/${book.id}`}
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </Link>
        
                <button
                  onClick={() => onDelete(book.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          )
        }
        
        export default BookCard