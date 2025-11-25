import fastifyCors from '@fastify/cors'
import fastify from 'fastify'

const server = fastify()

server.register(fastifyCors, {
  origin: '*',
})

server.listen({ port: 3333 }, (err, address) => {
  if (err) {
    console.error(err)
    process.exit(1)
  }
  console.info(`Server is running on ${address}`)
})
