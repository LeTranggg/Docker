const express = require('express')
const { Pool } = require('pg')

const app = express()
const port = process.env.APP_PORT || 3000

// Postgres connection via env vars
const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
  user: process.env.POSTGRES_USER || 'postgres',
  password: process.env.POSTGRES_PASSWORD || 'postgres',
  database: process.env.POSTGRES_DB || 'mydb'
})

app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() as now')
    res.json({ message: 'Hello from Node.js in Docker', time: result.rows[0].now })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
})

app.get('/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name FROM users')
    res.json(result.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Database error' })
  }
})

app.listen(port, () => {
  console.log(`App running on port ${port}`)
})
