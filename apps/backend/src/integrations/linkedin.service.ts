import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LinkedInService {
  private readonly logger = new Logger(LinkedInService.name);

  constructor(private readonly prisma: PrismaService) {}

  async connectAccount(clientId: string, accessToken: string, refreshToken: string, accountId: string, accountName?: string) {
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
    } catch (error) {
      this.logger.error(`Failed to connect LinkedIn account: ${error.message}`);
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
    } catch (error) {
      this.logger.error(`Failed to get LinkedIn data: ${error.message}`);
      throw error;
    }
  }
}