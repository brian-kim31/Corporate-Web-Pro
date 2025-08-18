import { UsersService } from './users.service';
export declare class UsersController {
    private readonly users;
    constructor(users: UsersService);
    get(id: string): Promise<{
        id: string;
        email: string;
        name: string | null;
        passwordHash: string;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
}
