import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { OAuthController } from './auth.controller';
import { PrismaService } from '../prisma/prisma.service';
import { IntegrationsModule } from '../integrations/integrations.module';

@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: process.env.JWT_SECRET || 'dev',
        signOptions: { expiresIn: '7d' },
      }),
    }),
    IntegrationsModule,
  ],
  controllers: [OAuthController],
  providers: [AuthService, PrismaService],
  exports: [AuthService],
})
export class AuthModule {}
