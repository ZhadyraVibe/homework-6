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
    {total === 0 && <p>Здесь пока нет ни одного фильма. Добавьте первый, чтобы не забыть, что хотели посмотреть!</p>}
    {total > 0 && !movies.length && <div>
      <p>По вашему запросу фильмов не нашлось. Попробуйте изменить название или сбросить фильтры.</p>
      <button className="reset" type="button" onClick={() => onQuery('')}>Сбросить фильтры</button>
    </div>}
    <ul>{movies.map(movie =>
      <li key={movie.id}>
        <i className={'tone' + movie.id % 3}><Film size={22} /></i>
        <strong>{movie.title}</strong>
        <small>{movie.genre}</small>
      </li>
    )}</ul>
  </section>
}
