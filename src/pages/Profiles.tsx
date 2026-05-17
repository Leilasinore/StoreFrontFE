import { useEffect, useState } from 'react'
import { getProfiles } from '../api/profiles'

const Profiles = () => {
  const [profiles, setProfiles] = useState([])

  useEffect(() => {
    const fetchProfiles = async () => {
      const data = await getProfiles()
      setProfiles(data)
    }

    fetchProfiles()
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Profiles</h1>

      <div className="space-y-4">
        {profiles.map((profile: any) => (
          <div
            key={profile.id}
            className="bg-white p-4 rounded shadow"
          >
            <h2 className="font-bold">{profile.name}</h2>
            <p>{profile.email}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Profiles