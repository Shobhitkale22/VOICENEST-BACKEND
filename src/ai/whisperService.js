import { spawn } from "child_process";

export function generateTranscript(audioPath) {

    return new Promise((resolve, reject) => {

        const process = spawn(

            "python",

            [

                "./python/transcribe.py",

                audioPath

            ]

        );

        let transcript = "";

        process.stdout.on(

            "data",

            (data) => {

                transcript += data.toString();

            }

        );

        process.stderr.on(

            "data",

            (error) => {

                console.error(

                    error.toString()

                );

            }

        );

        process.on(

            "close",

            (code) => {

                if (code === 0) {

                    resolve(

                        transcript.trim()

                    );

                }

                else {

                    reject(

                        "Whisper Failed"

                    );

                }

            }

        );

    });

}