const multer = require("multer");

// setup storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage }).single("image");

exports.uploadImage = (req, res) => {
  upload(req, res, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // dummy AI (sementara)
    const area = Math.floor(Math.random() * 150) + 50;

    const material = {
      semen: area * 0.2,
      bata: area * 50,
      besi: area * 10,
    };

    res.json({
      message: "Scan berhasil",
      image: req.file.filename,
      area,
      material,
    });
  });
};