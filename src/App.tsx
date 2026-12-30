import { useEffect, useState } from 'react'
import { Clapperboard } from 'lucide-react'
import { MovieForm } from './MovieForm'
import { MovieList } from './MovieList'

export type Movie = { id: number; title: string; genre: string }

export function App() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  async function load() {
    setStatus('loading')
    try {
      const response = await fetch('/api/movies')
      if (!response.ok) throw new Error('HTTP ' + response.status)
      setMovies(await response.json())
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }

  useEffect(() => { void load() }, [])

  async function addMovie(movie: Omit<Movie, 'id'>) {
    const response = await fetch('/api/movies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(movie),
    })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const saved: Movie = await response.json()
    setMovies(prev => [...prev, saved])
    setQuery('')
  }

  const filteredMovies = movies.filter(m =>
    m.title.toLowerCase().includes(query.trim().toLowerCase())
  )

  return <>
    <header><Clapperboard size={27} />Киновечер</header>
    <main>
      <div className="banner">
        <h1>Что посмотреть?</h1>
        <img src="/tickets.svg" alt="" />
      </div>
      <MovieForm onAdd={addMovie} disabled={status !== 'ready'} />
      {status === 'loading' && <p role="status">Загружаем фильмы…</p>}
      {status === 'error' && <div role="alert">
        Не удалось загрузить фильмы.
        <button onClick={load}>Попробовать снова</button>
      </div>}
      {status === 'ready' && <MovieList movies={filteredMovies}
        total={movies.length} query={query} onQuery={setQuery} />}
    </main>
  </>
}
