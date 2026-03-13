var Role;
(function (Role) {
    Role["ADMIN"] = "ADMIN";
    Role["CUSTOMER"] = "CUSTOMER";
})(Role || (Role = {}));
export class User {
    id;
    username;
    email;
    role;
    constructor(id, username, email, role) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.role = role;
    }
    validUserRole() {
        return Object.values(Role).includes(this.role);
    }
    setRole(newRole) {
        if (Object.values(Role).includes(newRole)) {
            this.role = newRole;
        }
        else {
            console.log("Invalid role. Role not updated.");
        }
    }
    createUser(username, email, role) {
        if (Object.values(Role).includes(role)) {
            const newUser = new User(Date.now(), username, email, role);
            console.log("User created successfully.");
            return newUser;
        }
        else {
            console.log("Invalid role. User not created.");
            return ""; // Return an empty user object or handle as needed
        }
    }
    getUserInfo() {
        if (this.validUserRole()) {
            if (this.role === Role.ADMIN) {
                console.log("User has admin privileges.");
            }
            else if (this.role === Role.CUSTOMER) {
                console.log("User is a customer.");
            }
            return `User: ${this.username}, Email: ${this.email}, Role: ${this.role}`;
        }
        else {
            console.log("Invalid user role.");
            return `Role is not valid for User, try again using a valid role.`;
        }
    }
}
//# sourceMappingURL=user.model.js.map