enum Role {
    ADMIN = "ADMIN",
    CUSTOMER = "CUSTOMER"
}

export class User {
    constructor (private id: number, private username: string, private email: string, private role: Role) {}
    validUserRole(): boolean {
        return Object.values(Role).includes(this.role); 
    }
    setRole(newRole: Role): void {
        if (Object.values(Role).includes(newRole)) {
            this.role = newRole;        
        } else {
            console.log("Invalid role. Role not updated.");
        }
    }
    createUser(username: string, email: string, role: Role): User {
        if (Object.values(Role).includes(role)) {
            const newUser = new User(Date.now(), username, email, role);            
            console.log("User created successfully.");
            return newUser;
        } else {
            console.log("Invalid role. User not created.");
            return "" as unknown as User; // Return an empty user object or handle as needed
        }
    }
    getUserInfo(): string {
        if (this.validUserRole()) {
            if (this.role === Role.ADMIN) {
                console.log("User has admin privileges.");
            } else if (this.role === Role.CUSTOMER) {
                console.log("User is a customer.");
            }
            return `User: ${this.username}, Email: ${this.email}, Role: ${this.role}`;
        } else {
            console.log("Invalid user role.");
            return `Role is not valid for User, try again using a valid role.`;
        }
    }
}