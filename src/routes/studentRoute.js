const express = require('express')
const router = express.Router()
const studentController = require('../controllers/studentController')

router.post('/hackathon/request', studentController.request)

router.post('/hackathon/create/student', studentController.createStudent)
router.patch('/hackathon/addQuota', studentController.addQuota)
router.delete('/hackathon/delete/student', studentController.deleteStudent)

module.exports = router
