import { Body, Controller, Get, Post } from '@nestjs/common'
import { MoviesService, type MovieInput } from './movies.service'

@Controller('movies')
export class MoviesController {
  constructor(private readonly movies: MoviesService) {}

  @Get()
  list() {
    return this.movies.list()
  }

  @Post()
  create(@Body() movie: MovieInput) {
    return this.movies.create(movie)
  }
}
