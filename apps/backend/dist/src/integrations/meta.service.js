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
var MetaService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetaService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MetaService = MetaService_1 = class MetaService {
    prisma;
    logger = new common_1.Logger(MetaService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async connectAccount(clientId, accessToken, refreshToken, accountId, accountName) {
        try {
            return await this.prisma.integrationAccount.upsert({
                where: {
                    clientId_type: { clientId, type: 'FACEBOOK' }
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
                    type: 'FACEBOOK',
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
            this.logger.error(`Failed to connect Meta account: ${error.message}`);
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
                facebook: {
                    followers: 2500,
                    engagement: 8.5,
                    reach: 15000,
                    impressions: 25000
                },
                instagram: {
                    followers: 1800,
                    engagement: 12.3,
                    reach: 12000,
                    impressions: 18000
                },
                lastSync: new Date(),
                accountInfo: {
                    id: integration.accountId,
                    name: integration.accountName
                }
            };
        }
        catch (error) {
            this.logger.error(`Failed to get Meta data: ${error.message}`);
            throw error;
        }
    }
};
exports.MetaService = MetaService;
exports.MetaService = MetaService = MetaService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MetaService);
//# sourceMappingURL=meta.service.js.map