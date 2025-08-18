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
var GSCService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GSCService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let GSCService = GSCService_1 = class GSCService {
    prisma;
    logger = new common_1.Logger(GSCService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async connectAccount(clientId, accessToken, refreshToken, accountId, accountName) {
        try {
            return await this.prisma.integrationAccount.upsert({
                where: {
                    clientId_type: { clientId, type: 'GOOGLE_SEARCH_CONSOLE' }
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
                    type: 'GOOGLE_SEARCH_CONSOLE',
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
            this.logger.error(`Failed to connect GSC account: ${error.message}`);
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
                keywords: {
                    total: 150,
                    top3: 25,
                    top10: 45,
                    top20: 80
                },
                traffic: {
                    clicks: 8500,
                    impressions: 125000,
                    ctr: 6.8,
                    averagePosition: 12.5
                },
                pages: [
                    { url: '/', clicks: 1200, impressions: 15000, position: 8.2 },
                    { url: '/services', clicks: 800, impressions: 12000, position: 15.1 }
                ],
                lastSync: new Date(),
                accountInfo: {
                    id: integration.accountId,
                    name: integration.accountName
                }
            };
        }
        catch (error) {
            this.logger.error(`Failed to get GSC data: ${error.message}`);
            throw error;
        }
    }
};
exports.GSCService = GSCService;
exports.GSCService = GSCService = GSCService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GSCService);
//# sourceMappingURL=gsc.service.js.map