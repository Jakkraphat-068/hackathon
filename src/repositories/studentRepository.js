
const { PrismaClient } = require('../generated/prisma')
const prisma = new PrismaClient()

const findBySidAndPassword = async (sid, password) => {
    return prisma.students.findFirst({
        where: {
            sid: sid,
            password: password
        }
    })
}

const findBySid = (sid) => {
    return prisma.students.findUnique({
        where: { sid }
    })
}

const decreaseQuota = async (sid, amount) => {
    return prisma.students.update({
        where: { sid },
        data: {
            quota: {
                decrement: amount
            }
        }
    })
}

const createStudent = async (sid, password, quota) => {
    return prisma.students.create({
        data: {
            sid: sid,
            password: password,
            quota: quota
        }
    })
}

const addQuota = async (sid, amount) => {
    return prisma.students.update({
        where: { sid },
        data: {quota: amount}
    })
}

const deleteBySid = async (sid) => {
    return prisma.students.delete({
        where: { sid }
    })
}


module.exports = {
    findBySidAndPassword,
    decreaseQuota,
    createStudent,
    addQuota,
    findBySid,
    deleteBySid
}
