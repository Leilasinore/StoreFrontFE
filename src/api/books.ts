import api from './axios'
import type { Book } from '../types/book'

export const getBooks = async (): Promise<Book[]> => {
  const response = await api.get('/books/')
  return response.data
}

export const getBook = async (id: string): Promise<Book> => {
  const response = await api.get(`/books/${id}/`)
  return response.data
}

export const createBook = async (book: Partial<Book>) => {
  const response = await api.post('/books/', book)
  return response.data
}

export const updateBook = async (
  id: string,
  book: Partial<Book>
) => {
  const response = await api.put(`/books/${id}/`, book)
  return response.data
}

export const deleteBook = async (id: number) => {
  await api.delete(`/books/${id}/`)
}