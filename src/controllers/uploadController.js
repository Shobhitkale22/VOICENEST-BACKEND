import {

    generateTranscript

} from "../ai/whisperService.js";

export async function uploadAudio(req, res) {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "No audio received."

            });

        }

        const transcript =

            await generateTranscript(

                req.file.path

            );
            console.log("========== TRANSCRIPT ==========");
console.log(transcript);
console.log("===============================");

        res.status(200).json({ // frontend recives this msg 

            success: true,

            filename: req.file.filename,

            transcript

        });

    }

    catch (error) { // catch error if anything gets wrong 

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Transcription Failed"

        });

    }

}