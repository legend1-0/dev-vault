import {createNoteTable, getAllNoteTable, updateNoteTable, deleteNoteTable, getANoteTable} from "../notes/note-service.js"

export const createNote = async (req, res) => {
    const  note = await createNoteTable(req.body)
    res.status(201).json(note)
}

export const getNote = async (req, res) => {
    const note = await getAllNoteTable()
    res.json(note)
}
export const getANote = async (req, res) => {
    const {id} = req.params 
    const note = await getANoteTable(Number(id))
    res.json(note)
}
export const updateNote = async (req, res) => {
    const {id} = req.params
    const note = await updateNoteTable(Number(id), req.body)
    res.json(note)
}
export const deleteNote = async (req, res) => {
    const {id} = req.params
    await deleteNoteTable(Number(id))
    res.json({
        "message": "deleted"
    })
}