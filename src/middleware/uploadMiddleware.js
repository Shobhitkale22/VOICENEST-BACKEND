import multer from "multer"; // this is a middleware for handling multipart/form-data, which is primarily used for uploading files.
import path from "path"; // this module provides utilities for working with file and directory paths, allowing you to manipulate and resolve file paths in a platform-independent way.

const storage = multer.diskStorage({

    destination(req, file, cb) {

        cb(null, "uploads");

    },

    filename(req, file, cb) {

        const extension = path.extname(file.originalname);

        const filename =

            Date.now() + extension;

        cb(null, filename);

    }

});

const upload = multer({

    storage

});

export default upload;