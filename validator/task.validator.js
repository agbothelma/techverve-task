import Joi from "joi";

export const createTaskSchema = Joi.object({
    title: Joi.string().min(4).required(),
    duration: Joi.number().required(),
})

export const updateTaskSchema = Joi.object({
    title: Joi.string().optional(),
    duration: Joi.number().optional()
})