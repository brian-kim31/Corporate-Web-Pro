import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MetaService {
  private readonly logger = new Logger(MetaService.name);

  constructor(private readonly prisma: PrismaService) {}

  async connectAccount(clientId: string, accessToken: string, refreshToken: string, accountId: string, accountName?: string) {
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
    } catch (error) {
      this.logger.error(`Failed to connect Meta account: ${error.message}`);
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
    } catch (error) {
      this.logger.error(`Failed to get Meta data: ${error.message}`);
      throw error;
    }
  }
}