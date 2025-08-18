import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GMBService {
  private readonly logger = new Logger(GMBService.name);

  constructor(private readonly prisma: PrismaService) {}

  async connectAccount(clientId: string, accessToken: string, refreshToken: string, accountId: string, accountName?: string) {
    try {
      // Check if integration already exists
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
      } else {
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
    } catch (error) {
      this.logger.error(`Failed to connect GMB account: ${error.message}`);
      throw error;
    }
  }

  async getAccountData(integrationId: string) {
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
    } catch (error) {
      this.logger.error(`Failed to get GMB data: ${error.message}`);
      throw error;
    }
  }
}