import { BadRequestException, Injectable } from '@nestjs/common'

interface Movie {
  id: number
  title: string
  genre: string
}

export type MovieInput = { title?: unknown; genre?: unknown }

@Injectable()
export class MoviesService {
  private readonly movies: Movie[] = []
  private nextId = 1

  list(): Movie[] {
    return this.movies
  }

  create(movie: MovieInput): Movie {
    if (typeof movie?.title !== 'string' || !movie.title.trim()) {
      throw new BadRequestException('Введите название фильма')
    }
    if (movie.genre !== undefined && typeof movie.genre !== 'string') {
      throw new BadRequestException('Жанр должен быть строкой')
    }
    const title = movie.title.trim()
    const genre = movie.genre?.trim() || 'Без жанра'
    if (title.length > 100 || genre.length > 40) {
      throw new BadRequestException('Слишком длинное название или жанр')
    }
    const created = { id: this.nextId++, title, genre }
    this.movies.push(created)
    return created
  }
}
