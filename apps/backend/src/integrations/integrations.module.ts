import { Module } from '@nestjs/common';
import { GoogleAdsService } from './google-ads.service';
import { GMBService } from './gmb.service';
import { MetaService } from './meta.service';
import { XService } from './x.service';
import { LinkedInService } from './linkedin.service';
import { GSCService } from './gsc.service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [
    GoogleAdsService,
    GMBService,
    MetaService,
    XService,
    LinkedInService,
    GSCService,
    PrismaService,
  ],
  exports: [
    GoogleAdsService,
    GMBService,
    MetaService,
    XService,
    LinkedInService,
    GSCService,
  ],
})
export class IntegrationsModule {}