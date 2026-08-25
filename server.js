import dotenv from "dotenv"; // this import statement imports the dotenv package, which is used to load environment variables from a .env file into process.env. This allows you to manage configuration settings for your application in a centralized and secure manner.

dotenv.config();

import app from "./src/app.js"; // this import statement imports the Express application instance from the app.js file located in the src directory.

import {
    connectDatabase
} from "./src/config/database.js";


const PORT =
    process.env.PORT || 5000;


async function startServer() {

    try {

        await connectDatabase();

        app.listen(
            PORT,
            () => {

                console.log(
                    ` VoiceNest Backend Running on Port ${PORT}`
                );

            }
        );

    }

    catch (error) {

        console.error(
            " Failed to start VoiceNest Backend:"  // error logging
        );

        console.error(
            error.message
        );

    }

}


startServer(); // this function call starts the server and connects to the database and actually runs the backend server on the specified port.