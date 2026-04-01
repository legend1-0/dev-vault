import { Router } from "express";
import express from "express";
import { createNote, deleteNote, getNote, updateNote, getANote } from "./notes/note-controller.js";
const router = Router()

router.use(express.json())

router.get('/', getNote)
router.get('/:id', getANote)
router.post('/', createNote)
router.patch('/:id', updateNote)
router.delete('/:id', deleteNote)

export default router;