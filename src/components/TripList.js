import React, { useState, useEffect, useCallback } from 'react'
import './TripList.css'

export default function FixtureList() {
    const [fixtures, setFixtures] = useState([])
    const [url, setUrl] = useState('http://localhost:3000/')

const fetchFixtures = useCallback(async () => {
  const response = await fetch(url)
  const json = await response.json()
  setFixtures(json)
}, [url])

    useEffect(() => {
      fetchFixtures() 
    }, [fetchFixtures])

  return (
    <div className='trip-list'>
    <h2>Fixtures Season 23/24</h2>
    <div className='filters'>
      <button className="away" onClick={() => setUrl('http://localhost:3000/away')}>
      Away
      </button>
      <button className="home" onClick={() => setUrl('http://localhost:3000/home')}>
      Home
      </button>
    </div>
    <ul>
      {fixtures.map(fixture => (
        <li key={fixture.Rnd}>
          <h3> Match Day: {fixture.Rnd}</h3>
          <h3>{fixture.Date}</h3>
          <h3>{fixture.vs}</h3>
          <p>{fixture.H_A}</p>
          <p>Res: {fixture.Result}</p>
        </li>
      ))}
    </ul>    
    </div>
  )
}
