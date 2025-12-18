import { User } from "../model/user.model.js"
import { loginBodyValidator, registerBodyValidator } from "../validator/auth.validator.js"
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const registerUser = async (req, res) => {
    const { error, value } = registerBodyValidator.validate(req.body)
    
    if(error) {
        res.status(400).json({
            message: "Bad Request Body"
        })
        return;
    }

    const userExist = await checkUserEmailExist(value.email)

    if(userExist) {
        res.status(400).json({
            message: "User with email already exist"
        })
        return;
    }

    try {
        const salt = await bcrypt.genSalt(10)

        const hashedPassword = await bcrypt.hash(value.password, salt)

        const user = await User.create({
            ...value,
            password: hashedPassword
        })

        res.status(201).json({
            message: 'User registered successfully',
            data: user
        })
    } catch (error) {
        res.status(500).json({
            message: 'Internal server error'
        })
        console.log(error)
    }
}

export const loginUser = async (req, res) => {
    // validate body
    const { error, value } = loginBodyValidator.validate(req.body);

    if(error) {
        res.status(400).json({
            message: "Bad Request Body"
        })
        return;
    }


    try {
        // check if the user actually exist
        const user = await checkUserEmailExist(value.email)

        if(!user) {
            res.status(404).json({
                message: "User not found"
            })
            return;
        }

        const passwordCorrect = await bcrypt.compare(value.password, user.password)

        if(!passwordCorrect) {
            return res.status(400).json({
                message: "Invalid Credential"
            })
        }

        const payload = {
            id: user._id,
            role: user.role
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
            expiresIn: `${process.env.JWT_EXPIRATION_TIME}h`
        })

        res.status(200).json({
            message: "User successfully logged In",
            data: token
        })
    } catch (error) {
        res.status(500).json({
            message: 'Internal server error'
        })
    }
}

const checkUserEmailExist = async (email) => {
    try {
        const user = await User.findOne({ email: email })

        return user
    } catch (error) {
        res.status(500).json({
            message: 'Internal server error'
        })
    }
}