import { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { knex } from '../database'
import { randomUUID } from 'node:crypto'


export async function usersRoutes(app: FastifyInstance) {

app.post('/',  {
},async (request, reply) =>  {// aqui estou validando com (zod) criando ou editando 1 uma informacao no request, e o reply  que no caso seria o response, mais estarei usando reply.. com ele eu busco a informacao do que foi criado

      const createUserBodySchema = z.object({ // aqui estou criando a informacao da do usuario
        name: z.string(),
        email: z.string().email()
      })

      let sessionId = request.cookies.sessionId

      if (!sessionId) {
        sessionId = randomUUID()

        reply.setCookie('sessionId', sessionId, {
          path: '/',
          maxAge: 60 * 60 * 24 * 7 // aqui informa que o cookie do cliente vai expirar em 7 dias, ele vai precisar confirma novamente os cookies na proxima transacao
        })
      }

      const {name, email} = createUserBodySchema.parse(request.body)
      
      const userByEmail = await knex('users').where({email}).first()      

      if (userByEmail) {
        return reply.status(400).send({ message: 'User already exists ' })
      }
      

      await knex('users').insert({ // criando uma nova transacao com knex e crypto
        id: randomUUID(),
        name,
        email,
        session_id: sessionId,
      })

      return reply.status(201).send() // recurso criado com sucesso

     })
    }