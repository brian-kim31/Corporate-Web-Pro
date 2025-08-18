import { PrismaService } from '../prisma/prisma.service';
export declare class XService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    connectAccount(clientId: string, accessToken: string, refreshToken: string, accountId: string, accountName?: string): Promise<{
        id: string;
        updatedAt: Date;
        clientId: string;
        type: import("@prisma/client").$Enums.IntegrationType;
        accessToken: string;
        refreshToken: string | null;
        accountId: string;
        accountName: string | null;
        expiresAt: Date | null;
        scopes: string[];
        status: import("@prisma/client").$Enums.IntegrationStatus;
        lastSyncAt: Date | null;
        connectedAt: Date;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
    }>;
    getAccountData(integrationId: string): Promise<{
        followers: number;
        engagement: number;
        reach: number;
        impressions: number;
        tweets: {
            engagement: number;
            reach: number;
            retweets: number;
        }[];
        lastSync: Date;
        accountInfo: {
            id: string;
            name: string | null;
        };
    }>;
}
