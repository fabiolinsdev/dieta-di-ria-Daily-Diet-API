import { randomUUID } from 'crypto'
import { FastifyInstance } from 'fastify'
import z from 'zod'
import { knex } from '../database'
import { checkSessionIdExists } from '../middlewares/check-session-id-exists'


export async function mealsRoutes(app: FastifyInstance) {

    app.post(
        '/',
        { preHandler: [checkSessionIdExists] },
        async (request, reply) => { // aqui estou validando com (zod) criando ou editando 1 uma informacao no request, e o reply  que no caso seria o response, mais estarei usando reply.. com ele eu busco a informacao do que foi criado


            const createMealBodySchema = z.object({ // aqui estou criando a informacao da transacao
                name: z.string(),
                description: z.string(),
                isOnDiet: z.boolean(),
                date: z.coerce.date(),
            })


            const { name, description, date, isOnDiet } = createMealBodySchema.parse(// aqui estou analisando e validando as informacoes que foram criadas no meu z.object
                request.body
            )

            await knex('meals').insert({ // criando uma nova refeicao com knex e crypto
                id: randomUUID(),
                name,
                description,
                is_on_diet: isOnDiet,
                date: date.getTime(),
                user_id: request.user?.id
            })

            return reply.status(201).send() // recurso criado com sucesso
        })

     app.get(
    '/',
    { preHandler: [checkSessionIdExists] },
    async (request, reply) => {
      const meals = await knex('meals')
        .where({ user_id: request.user?.id })
        .orderBy('date', 'desc')

      return reply.send({ meals })
    },
  )

    app.get( // aqui estou buscando 1 id especifico
        '/meals/:id',
        { preHandler: [checkSessionIdExists] },
        async (request, reply) => {

            const getMelasParamsSchema = z.object({
                id: z.string().uuid(),

            })

            const { id } = getMelasParamsSchema.parse(request.params)

            const meal = await knex('meals').where('id', id).first()

            if (!meal) {
                return reply.status(404).send({ error: 'Meal not found' })
            }

            return reply.send({ meal })

        }),

        app.put(
            '/:mealId',
            { preHandler: [checkSessionIdExists] },
            async (request, reply) => { // aqui estou validando com (zod)  atualizando 1 uma informacao no request, e o reply  que no caso seria o response, mais estarei usando reply.. com ele eu busco a informacao do que foi criado
                const paramsSchema = z.object({ mealId: z.string().uuid() })

                const { mealId } = paramsSchema.parse(request.params)

                const updateMealBodySchema = z.object({ // aqui estou criando a informacao da atualizacao
                    name: z.string(),
                    description: z.string(),
                    isOnDiet: z.boolean(),
                    date: z.coerce.date(),
                })


                const { name, description, date, isOnDiet } = updateMealBodySchema.parse(// aqui estou analisando e validando as informacoes que foram atualizadas no meu z.object
                    request.body
                )

                const meal = await knex('meals').where({ id: mealId }).first()

                if (!meal) {
                    return reply.status(404).send({ error: 'Meal not found' })
                }

                await knex('meals').where({ id: mealId }).update({
                    name,
                    description,
                    is_on_diet: isOnDiet,
                    date: date.getTime(),
                })

                return reply.status(204).send() // recurso atualizado com sucesso
            })

    app.delete( // aqui estou criando o endpoint de Deleta a refeicao
        '/meals/:id',
        { preHandler: [checkSessionIdExists] },
        async (request, reply) => {

            const getMelasParamsSchema = z.object({
                id: z.string().uuid(),

            })

            const { id } = getMelasParamsSchema.parse(request.params) // aqui busco a refeicao do usuario 

            const meal = await knex('meals').where('id', id).delete()

            if (!meal) {
                return reply.status(404).send({ error: 'Meal not found' }) // aqui vejo se encontrou a refeicao se nao, vai retorna dieta nao encontrado
            }

            return reply.status(204).send()

        })

}
