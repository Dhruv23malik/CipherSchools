const pool = require('../db/connection')

function isSelectQuery(sql) {
  if (!sql || typeof sql !== 'string') return false
  return /^\s*select\b/i.test(sql)
}

exports.executeQuery = async (req, res) => {
  const { sql, params } = req.body || {}

  if (!sql || typeof sql !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Missing or invalid "sql" in request body.',
    })
  }

  if (!isSelectQuery(sql)) {
    return res.status(400).json({
      success: false,
      error: 'Only SELECT queries are allowed.',
    })
  }

  try {
    const result = await pool.query(sql, Array.isArray(params) ? params : [])

    return res.json({
      success: true,
      data: result.rows,
    })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error executing query:', error)

    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to execute query.',
    })
  }
}

exports.getHint = async (req, res) => {
  const { assignmentQuestion, userQuery } = req.body || {}

  if (!assignmentQuestion || typeof assignmentQuestion !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Missing or invalid "assignmentQuestion" in request body.',
    })
  }

  const attempt = typeof userQuery === 'string' && userQuery.trim().length > 0
    ? 'You have already started; check your WHERE and JOIN conditions.'
    : 'Start by identifying the main table in the question and selecting the relevant columns.'

  const hint = `Focus on the core tables mentioned in the assignment, and make sure your SELECT clause only returns the columns you actually need. ${attempt}`

  return res.json({
    success: true,
    data: { hint },
  })
}

