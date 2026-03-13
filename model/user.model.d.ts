declare enum Role {
    ADMIN = "ADMIN",
    CUSTOMER = "CUSTOMER"
}
export declare class User {
    private id;
    private username;
    private email;
    private role;
    constructor(id: number, username: string, email: string, role: Role);
    validUserRole(): boolean;
    setRole(newRole: Role): void;
    createUser(username: string, email: string, role: Role): User;
    getUserInfo(): string;
}
export {};
//# sourceMappingURL=user.model.d.ts.map