"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var LinkedInService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkedInService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let LinkedInService = LinkedInService_1 = class LinkedInService {
    prisma;
    logger = new common_1.Logger(LinkedInService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async connectAccount(clientId, accessToken, refreshToken, accountId, accountName) {
        try {
            return await this.prisma.integrationAccount.upsert({
                where: {
                    clientId_type: { clientId, type: 'LINKEDIN' }
                },
                update: {
                    accessToken,
                    refreshToken,
                    accountId,
                    accountName,
                    connectedAt: new Date(),
                    status: 'ACTIVE',
                    metadata: { lastConnected: new Date().toISOString() }
                },
                create: {
                    clientId,
                    type: 'LINKEDIN',
                    accessToken,
                    refreshToken,
                    accountId,
                    accountName,
                    status: 'ACTIVE',
                    metadata: { lastConnected: new Date().toISOString() }
                }
            });
        }
        catch (error) {
            this.logger.error(`Failed to connect LinkedIn account: ${error.message}`);
            throw error;
        }
    }
    async getAccountData(integrationId) {
        try {
            const integration = await this.prisma.integrationAccount.findUnique({
                where: { id: integrationId }
            });
            if (!integration) {
                throw new Error('Integration not found');
            }
            return {
                followers: 3200,
                engagement: 6.8,
                reach: 18000,
                impressions: 22000,
                posts: [
                    { type: 'Article', engagement: 45, reach: 1200 },
                    { type: 'Video', engagement: 78, reach: 2100 }
                ],
                lastSync: new Date(),
                accountInfo: {
                    id: integration.accountId,
                    name: integration.accountName
                }
            };
        }
        catch (error) {
            this.logger.error(`Failed to get LinkedIn data: ${error.message}`);
            throw error;
        }
    }
};
exports.LinkedInService = LinkedInService;
exports.LinkedInService = LinkedInService = LinkedInService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LinkedInService);
//# sourceMappingURL=linkedin.service.js.map