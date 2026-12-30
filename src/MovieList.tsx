import { Film, Search } from 'lucide-react'
import type { Movie } from './App'

type Props = {
  movies: Movie[]
  total: number
  query: string
  onQuery: (text: string) => void
}

export function MovieList({ movies, total, query, onQuery }: Props) {
  return <section>
    <div className="toolbar">
      <h2>Мой список <span>{total}</span></h2>
      <div className="search">
        <Search size={18} />
        <input type="search" aria-label="Поиск по названию" placeholder="Поиск по названию"
          value={query} onChange={e => onQuery(e.target.value)} />
      </div>
    </div>
    {total === 0 && <p>Список пуст</p>}
    {total > 0 && !movies.length && <p>Нет совпадений. Попробуйте другое название.</p>}
    <ul>{movies.map(movie =>
      <li key={movie.id}>
        <i className={'tone' + movie.id % 3}><Film size={22} /></i>
        <strong>{movie.title}</strong>
        <small>{movie.genre}</small>
      </li>
    )}</ul>
  </section>
}
