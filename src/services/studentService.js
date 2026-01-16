const studentRepository = require('../repositories/studentRepository')

const request = async (sid, password, quantity) => {
    if (!quantity || quantity <= 0) {
        throw new Error('INVALID_QUANTITY')
    }
    const student = await studentRepository.findBySidAndPassword(
        sid,
        password
    )

    if (!student) {
        throw new Error('INVALID_CREDENTIAL')
    }

    if (student.quota === null || student.quota < quantity) {
        throw new Error('QUOTA_NOT_ENOUGH')
    }
    await studentRepository.decreaseQuota(sid, quantity)

    return {
        success: true,
        message: 'DISPENSE_ALLOWED',
        action: 'DISPENSE',
        servoTime: 1500,
        remainingQuota: student.quota - quantity
    }
}

const createStudent = async (sid, password, quota) => {
    const exist = await studentRepository.findBySid(sid)
    if (exist) {
        throw new Error('STUDENT_ALREADY_EXISTS')
    }

    return studentRepository.createStudent(sid, password, quota)
}

const addQuota = async (sid, amount) => {
    if (amount <= 0) {
        throw new Error('INVALID_QUOTA_AMOUNT')
    }

    return studentRepository.addQuota(sid, amount)
}

const deleteStudent = async (sid) => {
    return studentRepository.deleteBySid(sid)
}

module.exports = {
    request,
    createStudent,
    addQuota,
    deleteStudent
}
