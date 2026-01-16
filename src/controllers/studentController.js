const studentService = require('../services/studentService')

const request = async (req, res) => {
    try {
        const { sid, password, quota } = req.body

        const result = await studentService.request(
            sid,
            password,
            quota
        )

        res.status(200).json(result)

    } catch (err) {
        res.status(400).json({
            success: false,
            message: err.message
        })
    }
}

const createStudent = async (req, res) => {
    try {
        const { sid, password, quota } = req.body
        const result = await studentService.createStudent(sid, password, quota)
        res.json({ success: true, data: result })
    } catch (err) {
        res.status(400).json({
            success: false,
            message: err.message
        })
    }
}

const addQuota = async (req, res) => {
    try {
        const { sid, quota } = req.body

        const result = await studentService.addQuota(sid, quota)
        res.json({ success: true, data: result })
    } catch (err) {
        res.status(400).json({
            success: false,
            message: err.message
        })
    }
}


const deleteStudent = async (req, res) => {
    try {
        const { sid } = req.body

        const result = await studentService.deleteStudent(sid)

        res.json({
            success: true,
            data: result
        })
    } catch (err) {
        res.status(400).json({
            success: false,
            message: err.message
        })
    }
}

module.exports = {
    request,
    createStudent,
    addQuota,
    deleteStudent
}
