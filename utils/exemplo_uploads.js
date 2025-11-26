const express = require("express");
const uploadFactory = require("./utils/upload");

const app = express();

// Upload de IMAGENS
const uploadImages = uploadFactory({
  folder: "uploads/images",
  type: "images",
  maxSizeMB: 5
});

app.post("/upload/image", uploadImages.single("file"), (req, res) => {
  res.json({ message: "Imagem enviada!", file: req.file });
});

// Upload de VÍDEOS
const uploadVideos = uploadFactory({
  folder: "uploads/videos",
  type: "videos",
  maxSizeMB: 200
});

app.post("/upload/video", uploadVideos.single("file"), (req, res) => {
  res.json({ message: "Vídeo enviado!", file: req.file });
});

// Upload de DOCUMENTOS
const uploadDocs = uploadFactory({
  folder: "uploads/docs",
  type: "docs",
  maxSizeMB: 10
});

app.post("/upload/doc", uploadDocs.single("file"), (req, res) => {
  res.json({ message: "Documento enviado!", file: req.file });
});

// Upload de QUALQUER ARQUIVO
const uploadAll = uploadFactory({
  folder: "uploads/all",
  type: "all",
  maxSizeMB: 50
});

app.post("/upload/any", uploadAll.single("file"), (req, res) => {
  res.json({ message: "Arquivo enviado!", file: req.file });
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
