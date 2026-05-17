import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between">
      <h1 className="text-2xl font-bold">BookStore</h1>

      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/books/add">Add Book</Link>
        <Link to="/profiles">Profiles</Link>
      </div>
    </nav>
  )
}

export default Navbar