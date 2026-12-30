import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { MoviesModule } from './movies.module'

async function main() {
  const app = await NestFactory.create(MoviesModule)
  await app.listen(3010, '127.0.0.1')
}

void main()
