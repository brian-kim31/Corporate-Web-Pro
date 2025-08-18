import { ClientsService } from './clients.service';
export declare class ClientsController {
    private readonly clients;
    constructor(clients: ClientsService);
    list(): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        emailDomain: string | null;
    }[]>;
}
