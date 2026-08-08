const users = [];

export function getUsers() {

    return users;

}

export function addUser(user) {

    users.push(user);

}

export function findUserByEmail(email) {

    return users.find(

        user => user.email === email

    );

}