const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { uploadExcel, getUploadHistory } = require('../controllers/uploadController');
const { auth, authorize } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

router.post('/excel', auth, authorize('admin', 'manager'), upload.single('file'), uploadExcel);
router.get('/history', auth, authorize('admin', 'manager'), getUploadHistory);

module.exports = router;
