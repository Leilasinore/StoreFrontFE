import { useState } from 'react'
import { createBook } from '../api/books'
import { useNavigate } from 'react-router-dom'

const AddBook = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    price: 0,
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    await createBook(formData);
    navigate('/books')
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Add Book</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Title"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        /><textarea
          name="description"
          placeholder="Description"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <button className="bg-black text-white px-6 py-3 rounded">
          Create Book
        </button>
      </form>
    </div>
  )
}

export default AddBook