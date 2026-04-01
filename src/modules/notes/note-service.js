import prisma from "../../db/client.js"

export const createNoteTable = async (data) => {
        return await prisma.note.create({
            data
        })
}
export const getAllNoteTable = async () => {
        return await prisma.note.findMany()
}
export const getANoteTable = async (id) => {
        return await prisma.note.findUnique(
               { where: {id}}
        )
}
export const updateNoteTable = async (id, data) => {
        return await prisma.note.update({
            where: {id},
            data
        })
}
export const deleteNoteTable = async (id, data) => {
        return await prisma.note.delete({
            where: {id}
        })
}
