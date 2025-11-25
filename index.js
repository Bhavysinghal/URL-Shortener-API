import "dotenv/config"
import express from "express"
import userRouter from "./routes/user.routes.js"
import { authenticationMiddleware } from "./middlewares/auth.middleware.js"
import urlRouter from "./routes/url.routes.js"

const app = express()
const PORT = process.env.PORT ?? 8000

app.use(express.json())
app.use(authenticationMiddleware) // authorization(bearer token) an ensure Authenticated(user must be loged in)

app.get("/", (req, res) => {
  return res.json({ status: "Server is up and running" })
})

app.use("/user", userRouter) // for sign up and login routes
app.use(urlRouter) //routes for shorten,codes,id and shortCode

app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}`)
})
