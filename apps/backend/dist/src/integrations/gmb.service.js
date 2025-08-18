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
var GMBService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GMBService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let GMBService = GMBService_1 = class GMBService {
    prisma;
    logger = new common_1.Logger(GMBService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async connectAccount(clientId, accessToken, refreshToken, accountId, accountName) {
        try {
            const existingIntegration = await this.prisma.integrationAccount.findFirst({
                where: {
                    clientId,
                    type: 'GMB'
                }
            });
            if (existingIntegration) {
                return await this.prisma.integrationAccount.update({
                    where: { id: existingIntegration.id },
                    data: {
                        accessToken,
                        refreshToken,
                        accountId,
                        accountName,
                        connectedAt: new Date(),
                        status: 'ACTIVE',
                        lastSyncAt: new Date()
                    }
                });
            }
            else {
                return await this.prisma.integrationAccount.create({
                    data: {
                        clientId,
                        type: 'GMB',
                        accessToken,
                        refreshToken,
                        accountId,
                        accountName,
                        status: 'ACTIVE'
                    }
                });
            }
        }
        catch (error) {
            this.logger.error(`Failed to connect GMB account: ${error.message}`);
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
                profileViews: {
                    search: 1500,
                    maps: 800
                },
                directionRequests: 120,
                websiteClicks: 300,
                callClicks: 200,
                reviews: {
                    total: 45,
                    averageRating: 4.2,
                    recent: [
                        { rating: 5, comment: 'Great service!', date: new Date() },
                        { rating: 4, comment: 'Good experience', date: new Date() }
                    ]
                },
                lastSync: new Date(),
                accountInfo: {
                    id: integration.accountId,
                    name: integration.accountName
                }
            };
        }
        catch (error) {
            this.logger.error(`Failed to get GMB data: ${error.message}`);
            throw error;
        }
    }
};
exports.GMBService = GMBService;
exports.GMBService = GMBService = GMBService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GMBService);
//# sourceMappingURL=gmb.service.js.map