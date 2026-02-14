import express from 'express'

const app = express()

app.get('/test', (req, res) => {
  res.json({ message: 'Express is working!' })
})

const server = app.listen(3000, () => {
  console.log('Test server running on port 3000')
})

export default server