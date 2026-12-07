const User = require("../models/user");
const getusers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



const getMyDetails = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User details fetched successfully",
            data: user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const updateuserprofile = async (req, res, next) => {
    try {
        const { id, name, email, age } = req.body;

        const update = {};

        if (id === undefined) {
            return res.status(400).json({
                success: false,
                message: "Need id to update"
            });
        }

        if (name !== undefined) update.name = name;
        if (email !== undefined) update.email = email;
        if (age !== undefined) update.age = age;

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update || No new data to update"
            });
        }

        const updateduser = await User.findByIdAndUpdate(
            id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updateduser) {
            return res.status(404).json({
                success: false,
                message: "No user id found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Data updated",
            data: updateduser
        });

    } catch (error) {
        next(error);
    }
};



module.exports = {
    getusers,
    getMyDetails,
    updateuserprofile
};