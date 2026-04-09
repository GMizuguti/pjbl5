import express from "express"
import jogosRouters from "./Routes/jogosRouters.js"
import cors from "cors"

const app = express()

app.use(express.json())
app.use(cors())

app.use("/", jogosRouters)

app.listen(8800)
