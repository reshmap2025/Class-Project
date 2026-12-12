
const express = require("express");
const router = express.Router();

const {
    getusers,
    getuserbyId,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/userController");

const upload = require("../middleware/uploadmiddleware");

router.get("/getusers", getusers);

router.get("/getuserbyid", getuserbyId);

router.patch("/updateuser", updateuserprofile);

router.post(
    "/upload-profile-photo",
    upload.single("profilePhoto"),
    uploadProfilePhoto
);

router.get("/get-profile-photo", getProfilePhoto);

module.exports = router;
