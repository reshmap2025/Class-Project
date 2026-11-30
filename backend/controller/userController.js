
const User = require("../models/user")

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body

        if (!name || !email || !password || !age) {
            return res.status(400).json({
                success: false,
                message: "Every field required"
            })
        }

        const existinguser = await User.findOne({ email })

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User already exist"
            })
        }

        const data = new User({
            name,
            email,
            password,
            age
        })

        await data.save()

        res.status(200).json({
            success: true,
            message: "stored successfully",
            data: data
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "registration failed",
            data: error.message
        })
    }
}


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "no user id found"
            })
        }

        if (user.password != password) {
            return res.status(400).json({
                success: false,
                message: "password is wrong"
            })
        }

        return res.status(200).json({
            success: true,
            message: "login success",
            user: {
                id: user.id,
                name: user.name,
                age: user.age
            }
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { registerUser, loginUser }
