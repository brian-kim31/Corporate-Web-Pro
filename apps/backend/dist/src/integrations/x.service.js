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
var XService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.XService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let XService = XService_1 = class XService {
    prisma;
    logger = new common_1.Logger(XService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async connectAccount(clientId, accessToken, refreshToken, accountId, accountName) {
        try {
            return await this.prisma.integrationAccount.upsert({
                where: {
                    clientId_type: { clientId, type: 'TWITTER' }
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
                    type: 'TWITTER',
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
            this.logger.error(`Failed to connect X account: ${error.message}`);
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
                followers: 4200,
                engagement: 9.2,
                reach: 25000,
                impressions: 35000,
                tweets: [
                    { engagement: 67, reach: 1800, retweets: 12 },
                    { engagement: 89, reach: 2200, retweets: 18 }
                ],
                lastSync: new Date(),
                accountInfo: {
                    id: integration.accountId,
                    name: integration.accountName
                }
            };
        }
        catch (error) {
            this.logger.error(`Failed to get X data: ${error.message}`);
            throw error;
        }
    }
};
exports.XService = XService;
exports.XService = XService = XService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], XService);
//# sourceMappingURL=x.service.js.map