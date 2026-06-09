import Directory from "../models/directoryModel.js";
import File from "../models/filesModel.js";
import {rm} from 'fs/promises'

export async function getDirectoryById(req, res, next) {
  const user = res.user;
  const id = req.params.id || user.rootDirId.toString();
  const dirData = Directory.findOne({
    _id: id,
    userId: user._id,
  });
  if (!dirData) {
    return res
      .status(404)
      .json({ message: "Directory not found or you don't have access to it." });
  }
  let allFiles = {
    files: await File.find({ parentDir: id }),
    folders: await Directory.find({ parentDir: id}),
  };
  res.json(allFiles);
}

export async function createDirectory(req, res) {
  const user = res.user;
  const filename = req.headers.foldername;
  const parId = req.params.parentId || user.rootDirId.toString();
  const dirId = await Directory.insertOne({
    filename,
    parentDir: parId,
    userId: user._id,
  });
  console.log(dirId);
  res.end("Folder Created succesfully!");
}

export async function deleteDirectory(req, res) {
  const { id } = req.params;
  let m = await Directory.findById(id).lean();
  try {
    await includeObj(m);
    await Directory.findByIdAndDelete(m._id)
  } catch (err) {
    next(err);
  }
  console.log(arr);
  async function includeObj(folder) {
    if (!folder) {
      return;
    }
    const { _id: id } = folder;
    let a = await Directory.find({ parentDir: id }).lean().select('_id');
    let b = await File.find({ parentDir: id }).lean().select('_id extension');
    for (let i = 0; i < a.length; i++) {
        await includeObj(a[i]);        
        await Directory.findByIdAndDelete(a[i]._id)
    }
    for (let i = 0; i < b.length; i++) {
        await rm(`./public/${b[i]._id}${b[i].extension}`)
        await File.findByIdAndDelete(b[i]._id)
    }
  }
  res.end("File successfully deleted!!");
}

export const renameDirectory = async (req, res, next) => {
  const { id } = req.params;
  const user = res.user;
  if (req.query.task == "rename") {
    try {
      const a = await Directory.updateOne(
        { _id: id, userId: user._id },
        { $set: { filename: req.headers.newname } },
      );
      console.log(a);
      res.end("Renamed succesfully!");
    } catch (err) {
      res.end(err.message);
    }
  }
};
