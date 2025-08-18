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
var GoogleAdsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleAdsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let GoogleAdsService = GoogleAdsService_1 = class GoogleAdsService {
    prisma;
    logger = new common_1.Logger(GoogleAdsService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async connectAccount(clientId, accessToken, refreshToken, accountId, accountName) {
        try {
            return await this.prisma.integrationAccount.upsert({
                where: {
                    clientId_type: { clientId, type: 'GOOGLE_ADS' }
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
                    type: 'GOOGLE_ADS',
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
            this.logger.error(`Failed to connect Google Ads account: ${error.message}`);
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
                campaigns: [
                    { id: '1', name: 'Brand Awareness Campaign', status: 'ENABLED', budget: 1000 },
                    { id: '2', name: 'Performance Campaign', status: 'ENABLED', budget: 2000 }
                ],
                metrics: {
                    impressions: 50000,
                    clicks: 2500,
                    conversions: 125,
                    cpc: 2.50,
                    ctr: 5.0,
                    conversionRate: 5.0
                },
                lastSync: new Date(),
                accountInfo: {
                    id: integration.accountId,
                    name: integration.accountName
                }
            };
        }
        catch (error) {
            this.logger.error(`Failed to get Google Ads data: ${error.message}`);
            throw error;
        }
    }
    async refreshToken(integrationId) {
        this.logger.log(`Refreshing token for integration: ${integrationId}`);
    }
};
exports.GoogleAdsService = GoogleAdsService;
exports.GoogleAdsService = GoogleAdsService = GoogleAdsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GoogleAdsService);
//# sourceMappingURL=google-ads.service.js.map