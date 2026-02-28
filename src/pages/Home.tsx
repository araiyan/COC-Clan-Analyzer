import { useEffect, useState } from 'react'
import './Home.css'
import { getCurrentWarData } from '../routes/ClanRoutes'
import type { ClanWarData } from '../types/ClanWarData'
import { WarStatsTable } from '../components/WarStatsTable'

export const Home = () => {
  const [clanWarData, setClanWarData] = useState<ClanWarData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchWarData = async () => {
    try {
      setLoading(true)
      setError(null)
      // Use clan tag from environment variable
      const clanTag = import.meta.env.VITE_DEFAULT_CLAN_TAG || '2GC9LRP2Y';
      const data = await getCurrentWarData(clanTag)
      setClanWarData(data)
      console.log('Fetched war data:', data)
    } catch (error) {
      console.error('Error fetching war data:', error)
      setError(error instanceof Error ? error.message : 'Failed to fetch war data')
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    fetchWarData()
  }, [])

  return (
    <>
      <div className="home-header">
        <h1>Doom Breaker Analysis</h1>
      </div>
      <div className="leaderboard-content">
        {loading && <p>Loading war data...</p>}
        {error && <p className="error-message">Error: {error}</p>}
        {clanWarData && <WarStatsTable warData={clanWarData} />}
      </div>
    </>
    
  )
}