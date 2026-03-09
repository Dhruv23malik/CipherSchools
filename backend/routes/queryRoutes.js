const express = require('express')
const { executeQuery, getHint } = require('../controllers/queryController')

const router = express.Router()

router.post('/execute-query', executeQuery)
router.post('/get-hint', getHint)

module.exports = router

