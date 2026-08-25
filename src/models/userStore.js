import User from "./User.js";

export function getUsers() {

    return User.find();

}

export function addUser(user) {

    return User.create(user);

}

export function findUserByEmail(email) {

    return User.findOne({

        email: email.toLowerCase().trim()

    });

}