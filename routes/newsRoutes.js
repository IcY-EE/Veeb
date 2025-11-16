const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const {
    newsHome,
    newsAddForm,
    newsAddPost
} = require("../controllers/newsControllers");


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "public/newsphotos");
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });


router.route("/").get(newsHome);


router.route("/add")
    .get(newsAddForm)
    .post(upload.single("photoInput"), newsAddPost);

module.exports = router;
