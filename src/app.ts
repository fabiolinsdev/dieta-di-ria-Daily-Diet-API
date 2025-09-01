import fastify from "fastify";
import { usersRoutes } from "./routes/users.routes";
import { mealsRoutes } from "./routes/meals.routes";
import fastifyCookie from "@fastify/cookie";

export const app = fastify()

app
.register(fastifyCookie)

app.addHook('preHandler', async (request, raply) => {
    console.log(`[${request.method}] [${request.url}]`)
  })

app
.register(usersRoutes, { prefix: 'users' })

app
.register(mealsRoutes, { prefix: 'meals' })