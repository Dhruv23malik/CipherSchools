require('dotenv').config()
const express = require('express')
const cors = require('cors')
const queryRoutes = require('./routes/queryRoutes')

const app = express()
const port = process.env.PORT || 4000;

app.use(cors())
app.use(express.json())

app.use('/', queryRoutes)

app.use((err, req, res, next) => {    
  // eslint-disable-next-line no-console
  console.error('Unhandled error:', err)
  res.status(500).json({
    success: false,
    error: 'Internal server error.',
  })
})

app.get("/", (req, res) => {
  res.send("CipherSQLStudio backend running");
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`CipherSQLStudio backend listening on http://localhost:${port}`)
})

