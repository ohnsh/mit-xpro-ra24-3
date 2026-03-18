import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.send('Hello whirled.')
})

app.listen(3000)
