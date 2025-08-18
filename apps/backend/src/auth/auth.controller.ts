import { Controller, Get, Query, Res, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';
import { GoogleAdsService } from '../integrations/google-ads.service';
import { GMBService } from '../integrations/gmb.service';
import { MetaService } from '../integrations/meta.service';
import { XService } from '../integrations/x.service';
import { LinkedInService } from '../integrations/linkedin.service';
import { GSCService } from '../integrations/gsc.service';

@Controller('auth')
export class OAuthController {
  constructor(
    private readonly googleAdsService: GoogleAdsService,
    private readonly gmbService: GMBService,
    private readonly metaService: MetaService,
    private readonly xService: XService,
    private readonly linkedinService: LinkedInService,
    private readonly gscService: GSCService,
  ) {}

  // Google Ads OAuth
  @Get('google-ads')
  async googleAdsAuth(@Query('client_id') clientId: string, @Res() res: Response) {
    if (!process.env.GOOGLE_ADS_CLIENT_ID) {
      throw new HttpException('Google Ads OAuth not configured', HttpStatus.SERVICE_UNAVAILABLE);
    }
    
    const authUrl = `https://accounts.google.com/oauth/authorize?client_id=${process.env.GOOGLE_ADS_CLIENT_ID}&redirect_uri=${process.env.GOOGLE_ADS_REDIRECT_URI}&scope=https://www.googleapis.com/auth/adwords&response_type=code&state=${clientId}`;
    res.redirect(authUrl);
  }

  @Get('google-ads/callback')
  async googleAdsCallback(@Query('code') code: string, @Query('state') clientId: string) {
    try {
      // In production, exchange code for tokens with Google
      // For now, simulate successful connection
      const mockTokens = {
        access_token: 'mock_access_token_' + Date.now(),
        refresh_token: 'mock_refresh_token_' + Date.now(),
        account_id: 'mock_account_' + Date.now(),
        account_name: 'Google Ads Account'
      };

      await this.googleAdsService.connectAccount(
        clientId,
        mockTokens.access_token,
        mockTokens.refresh_token,
        mockTokens.account_id,
        mockTokens.account_name
      );

      return { success: true, message: 'Google Ads connected successfully', service: 'google-ads' };
    } catch (error) {
      throw new HttpException('Failed to connect Google Ads', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Google My Business OAuth
  @Get('gmb')
  async gmbAuth(@Query('client_id') clientId: string, @Res() res: Response) {
    if (!process.env.GMB_CLIENT_ID) {
      throw new HttpException('GMB OAuth not configured', HttpStatus.SERVICE_UNAVAILABLE);
    }
    
    const authUrl = `https://accounts.google.com/oauth/authorize?client_id=${process.env.GMB_CLIENT_ID}&redirect_uri=${process.env.GMB_REDIRECT_URI}&scope=https://www.googleapis.com/auth/business.manage&response_type=code&state=${clientId}`;
    res.redirect(authUrl);
  }

  @Get('gmb/callback')
  async gmbCallback(@Query('code') code: string, @Query('state') clientId: string) {
    try {
      const mockTokens = {
        access_token: 'mock_gmb_access_' + Date.now(),
        refresh_token: 'mock_gmb_refresh_' + Date.now(),
        account_id: 'mock_gmb_account_' + Date.now(),
        account_name: 'GMB Business Profile'
      };

      await this.gmbService.connectAccount(
        clientId,
        mockTokens.access_token,
        mockTokens.refresh_token,
        mockTokens.account_id,
        mockTokens.account_name
      );

      return { success: true, message: 'GMB connected successfully', service: 'gmb' };
    } catch (error) {
      throw new HttpException('Failed to connect GMB', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Meta Business OAuth
  @Get('meta')
  async metaAuth(@Query('client_id') clientId: string, @Res() res: Response) {
    if (!process.env.META_CLIENT_ID) {
      throw new HttpException('Meta OAuth not configured', HttpStatus.SERVICE_UNAVAILABLE);
    }
    
    const authUrl = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${process.env.META_CLIENT_ID}&redirect_uri=${process.env.META_REDIRECT_URI}&scope=pages_read_engagement,pages_show_list&state=${clientId}`;
    res.redirect(authUrl);
  }

  @Get('meta/callback')
  async metaCallback(@Query('code') code: string, @Query('state') clientId: string) {
    try {
      const mockTokens = {
        access_token: 'mock_meta_access_' + Date.now(),
        refresh_token: 'mock_meta_refresh_' + Date.now(),
        account_id: 'mock_meta_account_' + Date.now(),
        account_name: 'Meta Business Account'
      };

      await this.metaService.connectAccount(
        clientId,
        mockTokens.access_token,
        mockTokens.refresh_token,
        mockTokens.account_id,
        mockTokens.account_name
      );

      return { success: true, message: 'Meta connected successfully', service: 'meta' };
    } catch (error) {
      throw new HttpException('Failed to connect Meta', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // LinkedIn OAuth
  @Get('linkedin')
  async linkedinAuth(@Query('client_id') clientId: string, @Res() res: Response) {
    if (!process.env.LINKEDIN_CLIENT_ID) {
      throw new HttpException('LinkedIn OAuth not configured', HttpStatus.SERVICE_UNAVAILABLE);
    }
    
    const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${process.env.LINKEDIN_CLIENT_ID}&redirect_uri=${process.env.LINKEDIN_REDIRECT_URI}&scope=r_liteprofile,r_organization_social&state=${clientId}`;
    res.redirect(authUrl);
  }

  @Get('linkedin/callback')
  async linkedinCallback(@Query('code') code: string, @Query('state') clientId: string) {
    try {
      const mockTokens = {
        access_token: 'mock_linkedin_access_' + Date.now(),
        refresh_token: 'mock_linkedin_refresh_' + Date.now(),
        account_id: 'mock_linkedin_account_' + Date.now(),
        account_name: 'LinkedIn Company Page'
      };

      await this.linkedinService.connectAccount(
        clientId,
        mockTokens.access_token,
        mockTokens.refresh_token,
        mockTokens.account_id,
        mockTokens.account_name
      );

      return { success: true, message: 'LinkedIn connected successfully', service: 'linkedin' };
    } catch (error) {
      throw new HttpException('Failed to connect LinkedIn', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Google Search Console OAuth
  @Get('gsc')
  async gscAuth(@Query('client_id') clientId: string, @Res() res: Response) {
    if (!process.env.GSC_CLIENT_ID) {
      throw new HttpException('GSC OAuth not configured', HttpStatus.SERVICE_UNAVAILABLE);
    }
    
    const authUrl = `https://accounts.google.com/oauth/authorize?client_id=${process.env.GSC_CLIENT_ID}&redirect_uri=${process.env.GSC_REDIRECT_URI}&scope=https://www.googleapis.com/auth/webmasters.readonly&response_type=code&state=${clientId}`;
    res.redirect(authUrl);
  }

  @Get('gsc/callback')
  async gscCallback(@Query('code') code: string, @Query('state') clientId: string) {
    try {
      const mockTokens = {
        access_token: 'mock_gsc_access_' + Date.now(),
        refresh_token: 'mock_gsc_refresh_' + Date.now(),
        account_id: 'mock_gsc_account_' + Date.now(),
        account_name: 'Google Search Console'
      };

      await this.gscService.connectAccount(
        clientId,
        mockTokens.access_token,
        mockTokens.refresh_token,
        mockTokens.account_id,
        mockTokens.account_name
      );

      return { success: true, message: 'GSC connected successfully', service: 'gsc' };
    } catch (error) {
      throw new HttpException('Failed to connect GSC', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // X (Twitter) OAuth - Note: X API is more complex, this is simplified
  @Get('x')
  async xAuth(@Query('client_id') clientId: string, @Res() res: Response) {
    if (!process.env.X_CLIENT_ID) {
      throw new HttpException('X OAuth not configured', HttpStatus.SERVICE_UNAVAILABLE);
    }
    
    // X uses OAuth 1.0a, which is more complex
    // For demo purposes, redirect to a mock success page
    res.redirect(`/onboarding?status=success&service=x&client_id=${clientId}`);
  }

  @Post('x/connect')
  async xConnect(@Body() body: { clientId: string, apiKey: string, apiSecret: string, accessToken: string, accessTokenSecret: string }) {
    try {
      const mockTokens = {
        access_token: body.accessToken,
        refresh_token: body.accessTokenSecret,
        account_id: 'mock_x_account_' + Date.now(),
        account_name: 'X (Twitter) Account'
      };

      await this.xService.connectAccount(
        body.clientId,
        mockTokens.access_token,
        mockTokens.refresh_token,
        mockTokens.account_id,
        mockTokens.account_name
      );

      return { success: true, message: 'X connected successfully', service: 'x' };
    } catch (error) {
      throw new HttpException('Failed to connect X', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}