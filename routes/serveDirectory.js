import express from 'express'
import { createDirectory, deleteDirectory, getDirectoryById, renameDirectory } from '../controller/directoryController.js'

const router=express.Router()


router.get("/{:id}",getDirectoryById)
const a=router.route('')

router.post("/{:parentId}",createDirectory)

router.delete('/:id',deleteDirectory)

router.patch("/:id",renameDirectory)


export default router