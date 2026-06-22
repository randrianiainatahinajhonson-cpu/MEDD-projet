const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '../uploads/temp');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `import-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// On se fie à l'extension : le mimetype envoyé par les navigateurs/OS pour
// .xlsx et .xls est trop variable (application/octet-stream, vnd.ms-excel,
// vnd.openxmlformats-...) pour être fiable.
const fileFilter = (req, file, cb) => {
  const allowedExt = /\.(xlsx|xls|csv)$/i;
  if (allowedExt.test(file.originalname)) {
    cb(null, true);
  } else {
    cb(new Error('Format de fichier non supporté. Utilisez Excel (.xlsx, .xls) ou CSV'));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5242880 },
  fileFilter
});

module.exports = upload;