import type { Profile } from '../types/profile'
import api from './axios'

export const getProfiles = async () => {
  const response = await api.get('/profiles/')
  return response.data
}

export const getProfile = async (id: string) => {
  const response = await api.get(`/profiles/${id}/`)
  return response.data
}

export const createProfile = async (profile: Partial<Profile>) => {
  const response = await api.post('/profiles/', profile)
  return response.data
}

export const updateProfile = async (
  id: string,
  profile: Partial<Profile>
) => {
  const response = await api.put(`/profiles/${id}/`, profile)
  return response.data
}

export const deleteProfile = async (id: number) => {
  await api.delete(`/profiles/${id}/`)
}