const multer = require("multer");
const path = require("path");

// Tipos permitidos por categoria
const fileTypes = {
  images: ["jpg", "jpeg", "png", "gif", "webp"],
  videos: ["mp4", "avi", "mov", "mkv"],
  docs: ["pdf", "doc", "docx", "txt", "xls", "xlsx"],
  all: []  // aceita tudo
};

function uploadFactory({ folder = "uploads", type = "all", maxSizeMB = 20 }) {
  // Configuração do storage
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, folder);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    },
  });

  // Filtro de tipo de arquivo
  const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).replace(".", "").toLowerCase();

    if (type !== "all" && !fileTypes[type].includes(ext)) {
      return cb(new Error(`Tipo de arquivo não permitido: .${ext}`), false);
    }

    cb(null, true);
  };

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: maxSizeMB * 1024 * 1024 },
  });
}

module.exports = uploadFactory;
