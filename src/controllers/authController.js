import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import {
    addUser,
    findUserByEmail
} from "../models/userStore.js";

const JWT_SECRET = "voicenest-secret-key";

export async function signup(req, res) {

    try {

        const {
            name,
            email,
            password
        } = req.body;

        const existingUser =
            await findUserByEmail(email);

        if (existingUser) {

            return res.status(400).json({

                message:
                    "User already exists."

            });

        }

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

        const newUser = {    // this is the user document format in which user will be stored in the database. It includes an id, name, email, and hashed password. 

            id: Date.now(),

            name,

            email:
                email.toLowerCase().trim(), // this is done to ensure that the email is stored in a consistent format

            password:
                hashedPassword

        };

        await addUser(newUser);

        res.status(201).json({

            message:
                "Account created successfully."

        });

    }

    catch (error) {

        console.error(
            "Signup Error:",
            error
        );

        res.status(500).json({

            message:
                error.message

        });

    }

}

export async function login(req, res) {

    try {

        const {
            email,
            password
        } = req.body;

        const user =
            await findUserByEmail(email);

        if (!user) {

            return res.status(401).json({

                message:
                    "Invalid credentials."

            });

        }

        const validPassword =
            await bcrypt.compare(

                password,

                user.password

            );

        if (!validPassword) {

            return res.status(401).json({

                message:
                    "Invalid credentials."

            });

        }

        const token =
            jwt.sign(

                {
                    id: user.id,

                    email: user.email
                },

                JWT_SECRET,

                {
                    expiresIn: "24h"
                }

            );

        res.status(200).json({

            message:
                "Login successful.",

            token,

            user: {

                id:
                    user.id,

                name:
                    user.name,

                email:
                    user.email

            }

        });

    }

    catch (error) { // this is error handling 

        console.error(
            "Login Error:",
            error
        );

        res.status(500).json({

            message:
                error.message

        });

    }

}