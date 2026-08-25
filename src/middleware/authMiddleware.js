import jwt from "jsonwebtoken";

const JWT_SECRET = "voicenest-secret-key"; // this is 

export function verifyToken(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader) {

        return res.status(401).json({

            message: "Token missing."

        });

    }

    const token = authHeader.split(" ")[1];

    try {

        const decoded = jwt.verify(

            token,

            JWT_SECRET

        );

        req.user = decoded;

        next();

    }

    catch {

        return res.status(401).json({

            message: "Invalid token."

        });

    }

}