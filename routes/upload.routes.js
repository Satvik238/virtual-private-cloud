const express = require('express');
const multer = require('multer');
const router = express.Router();
const s3= require('../config/aws');

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/upload-file', upload.single('file'),async (req, res) => {
try{
    if (!req.file) {
        return res.status(400).send('No file uploaded');
    }

    const params = {
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: `uploads/${Date.now()}-${req.file.originalname}`,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    };

    await s3.upload(params).promise();

    res.send('File uploaded to AWS S3');
  } catch (error) {
    console.error(error);
    res.status(500).send('Upload failed');
  }
});

module.exports = router;
