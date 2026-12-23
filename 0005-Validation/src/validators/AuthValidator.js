import { body, validationResult } from "express-validator"


export const registerValidation =  [
     body("email")
        .exists().withMessage("Email is Required")
        .isEmail().withMessage("Invalid Email Address"),
     body('phone')
        .exists().withMessage("phone Number is required")
        .isMobilePhone("en-In").withMessage("Invalid phone number"),
      body("password")
        .exists().withMessage("password is required")
        .trim().isLength({ min: 6 }).withMessage("password at least 6 character long"),

        (req, res, next) =>{
            const errors = validationResult(req)
            if(!errors.isEmpty()){
                return res. status(400).json({
                    message:"Invalid Request",
                    errors: errors.array()
                })
            }
            next()
        }
    ]

    