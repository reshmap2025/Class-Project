const express = require("express");
const router = express.Router();

const {
    getusers,
    getMyDetails,
    updateuserprofile
} = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizerole = require("../middleware/rolemiddleware");
router.get(
    "/getusers",
    authmiddleware,
    authorizerole("admin"),
    getusers
);


router.get(
    "/mydetails",
    authmiddleware,
    getMyDetails
);

router.patch(
    "/updateuser",
    authmiddleware,
    authorizerole("admin"),
    updateuserprofile
);

module.exports = router;