import Joi from "joi";

export const registerBodyValidator = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    role: Joi.string().valid('developer', 'admin').optional()
})

export const loginBodyValidator = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required()
})