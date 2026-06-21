const router = require("express").Router();
const multer = require("multer");

const storage = multer.diskStorage({
  destination: "uploads/",

  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname);
  }
});

const upload = multer({ storage });

router.post(
  "/upload",
  upload.single("document"),
  (req, res) => {
    res.json({
      file: req.file
    });
  }
);

module.exports = router;