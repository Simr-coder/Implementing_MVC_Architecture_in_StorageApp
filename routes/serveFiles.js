import express from 'express'
import { getFile, removeFile, renameFile,addFile } from '../controller/filesController.js'
// import { addAbortSignal } from 'stream'
const router=express.Router()


router.get("/:id",getFile)
router.post("/{:parentDirId}", addFile)
router.delete("/:id",removeFile)

//Rename
router.patch("/:id",renameFile)
export default router