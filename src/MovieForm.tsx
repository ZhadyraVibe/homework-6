import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import type { Movie } from './App'

type Props = {
  onAdd: (movie: Omit<Movie, 'id'>) => Promise<void>
  disabled: boolean
}

export function MovieForm({ onAdd, disabled }: Props) {
  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!title.trim()) return setError('Введите название фильма')
    setBusy(true)
    setError('')
    try {
      await onAdd({ title: title.trim(), genre })
      setTitle('')
      setGenre('')
    } catch {
      setError('Не удалось добавить фильм. Повторите попытку.')
    } finally {
      setBusy(false)
    }
  }

  return <form onSubmit={submit}>
    <fieldset disabled={disabled || busy}>
      <label>Название фильма
        <input value={title} maxLength={100} placeholder="Например, Интерстеллар"
          onChange={e => { setTitle(e.target.value); setError('') }} />
      </label>
      <label>Жанр
        <select value={genre} onChange={e => setGenre(e.target.value)}>
          <option value="">Без жанра</option>
          {['Комедия', 'Фантастика', 'Драма', 'Приключения', 'Детектив', 'Мультфильм']
            .map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
      <button><Plus size={20} />{busy ? 'Сохраняем…' : 'Добавить'}</button>
    </fieldset>
    {error && <div role="alert">{error}</div>}
  </form>
}
