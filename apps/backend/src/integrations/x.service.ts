import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class XService {
  private readonly logger = new Logger(XService.name);

  constructor(private readonly prisma: PrismaService) {}

  async connectAccount(clientId: string, accessToken: string, refreshToken: string, accountId: string, accountName?: string) {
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
    } catch (error) {
      this.logger.error(`Failed to connect X account: ${error.message}`);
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
    } catch (error) {
      this.logger.error(`Failed to get X data: ${error.message}`);
      throw error;
    }
  }
}