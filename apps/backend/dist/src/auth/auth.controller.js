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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OAuthController = void 0;
const common_1 = require("@nestjs/common");
const google_ads_service_1 = require("../integrations/google-ads.service");
const gmb_service_1 = require("../integrations/gmb.service");
const meta_service_1 = require("../integrations/meta.service");
const x_service_1 = require("../integrations/x.service");
const linkedin_service_1 = require("../integrations/linkedin.service");
const gsc_service_1 = require("../integrations/gsc.service");
let OAuthController = class OAuthController {
    googleAdsService;
    gmbService;
    metaService;
    xService;
    linkedinService;
    gscService;
    constructor(googleAdsService, gmbService, metaService, xService, linkedinService, gscService) {
        this.googleAdsService = googleAdsService;
        this.gmbService = gmbService;
        this.metaService = metaService;
        this.xService = xService;
        this.linkedinService = linkedinService;
        this.gscService = gscService;
    }
    async googleAdsAuth(clientId, res) {
        if (!process.env.GOOGLE_ADS_CLIENT_ID) {
            throw new common_1.HttpException('Google Ads OAuth not configured', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        const authUrl = `https://accounts.google.com/oauth/authorize?client_id=${process.env.GOOGLE_ADS_CLIENT_ID}&redirect_uri=${process.env.GOOGLE_ADS_REDIRECT_URI}&scope=https://www.googleapis.com/auth/adwords&response_type=code&state=${clientId}`;
        res.redirect(authUrl);
    }
    async googleAdsCallback(code, clientId) {
        try {
            const mockTokens = {
                access_token: 'mock_access_token_' + Date.now(),
                refresh_token: 'mock_refresh_token_' + Date.now(),
                account_id: 'mock_account_' + Date.now(),
                account_name: 'Google Ads Account'
            };
            await this.googleAdsService.connectAccount(clientId, mockTokens.access_token, mockTokens.refresh_token, mockTokens.account_id, mockTokens.account_name);
            return { success: true, message: 'Google Ads connected successfully', service: 'google-ads' };
        }
        catch (error) {
            throw new common_1.HttpException('Failed to connect Google Ads', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async gmbAuth(clientId, res) {
        if (!process.env.GMB_CLIENT_ID) {
            throw new common_1.HttpException('GMB OAuth not configured', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        const authUrl = `https://accounts.google.com/oauth/authorize?client_id=${process.env.GMB_CLIENT_ID}&redirect_uri=${process.env.GMB_REDIRECT_URI}&scope=https://www.googleapis.com/auth/business.manage&response_type=code&state=${clientId}`;
        res.redirect(authUrl);
    }
    async gmbCallback(code, clientId) {
        try {
            const mockTokens = {
                access_token: 'mock_gmb_access_' + Date.now(),
                refresh_token: 'mock_gmb_refresh_' + Date.now(),
                account_id: 'mock_gmb_account_' + Date.now(),
                account_name: 'GMB Business Profile'
            };
            await this.gmbService.connectAccount(clientId, mockTokens.access_token, mockTokens.refresh_token, mockTokens.account_id, mockTokens.account_name);
            return { success: true, message: 'GMB connected successfully', service: 'gmb' };
        }
        catch (error) {
            throw new common_1.HttpException('Failed to connect GMB', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async metaAuth(clientId, res) {
        if (!process.env.META_CLIENT_ID) {
            throw new common_1.HttpException('Meta OAuth not configured', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        const authUrl = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${process.env.META_CLIENT_ID}&redirect_uri=${process.env.META_REDIRECT_URI}&scope=pages_read_engagement,pages_show_list&state=${clientId}`;
        res.redirect(authUrl);
    }
    async metaCallback(code, clientId) {
        try {
            const mockTokens = {
                access_token: 'mock_meta_access_' + Date.now(),
                refresh_token: 'mock_meta_refresh_' + Date.now(),
                account_id: 'mock_meta_account_' + Date.now(),
                account_name: 'Meta Business Account'
            };
            await this.metaService.connectAccount(clientId, mockTokens.access_token, mockTokens.refresh_token, mockTokens.account_id, mockTokens.account_name);
            return { success: true, message: 'Meta connected successfully', service: 'meta' };
        }
        catch (error) {
            throw new common_1.HttpException('Failed to connect Meta', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async linkedinAuth(clientId, res) {
        if (!process.env.LINKEDIN_CLIENT_ID) {
            throw new common_1.HttpException('LinkedIn OAuth not configured', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${process.env.LINKEDIN_CLIENT_ID}&redirect_uri=${process.env.LINKEDIN_REDIRECT_URI}&scope=r_liteprofile,r_organization_social&state=${clientId}`;
        res.redirect(authUrl);
    }
    async linkedinCallback(code, clientId) {
        try {
            const mockTokens = {
                access_token: 'mock_linkedin_access_' + Date.now(),
                refresh_token: 'mock_linkedin_refresh_' + Date.now(),
                account_id: 'mock_linkedin_account_' + Date.now(),
                account_name: 'LinkedIn Company Page'
            };
            await this.linkedinService.connectAccount(clientId, mockTokens.access_token, mockTokens.refresh_token, mockTokens.account_id, mockTokens.account_name);
            return { success: true, message: 'LinkedIn connected successfully', service: 'linkedin' };
        }
        catch (error) {
            throw new common_1.HttpException('Failed to connect LinkedIn', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async gscAuth(clientId, res) {
        if (!process.env.GSC_CLIENT_ID) {
            throw new common_1.HttpException('GSC OAuth not configured', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        const authUrl = `https://accounts.google.com/oauth/authorize?client_id=${process.env.GSC_CLIENT_ID}&redirect_uri=${process.env.GSC_REDIRECT_URI}&scope=https://www.googleapis.com/auth/webmasters.readonly&response_type=code&state=${clientId}`;
        res.redirect(authUrl);
    }
    async gscCallback(code, clientId) {
        try {
            const mockTokens = {
                access_token: 'mock_gsc_access_' + Date.now(),
                refresh_token: 'mock_gsc_refresh_' + Date.now(),
                account_id: 'mock_gsc_account_' + Date.now(),
                account_name: 'Google Search Console'
            };
            await this.gscService.connectAccount(clientId, mockTokens.access_token, mockTokens.refresh_token, mockTokens.account_id, mockTokens.account_name);
            return { success: true, message: 'GSC connected successfully', service: 'gsc' };
        }
        catch (error) {
            throw new common_1.HttpException('Failed to connect GSC', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async xAuth(clientId, res) {
        if (!process.env.X_CLIENT_ID) {
            throw new common_1.HttpException('X OAuth not configured', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        res.redirect(`/onboarding?status=success&service=x&client_id=${clientId}`);
    }
    async xConnect(body) {
        try {
            const mockTokens = {
                access_token: body.accessToken,
                refresh_token: body.accessTokenSecret,
                account_id: 'mock_x_account_' + Date.now(),
                account_name: 'X (Twitter) Account'
            };
            await this.xService.connectAccount(body.clientId, mockTokens.access_token, mockTokens.refresh_token, mockTokens.account_id, mockTokens.account_name);
            return { success: true, message: 'X connected successfully', service: 'x' };
        }
        catch (error) {
            throw new common_1.HttpException('Failed to connect X', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.OAuthController = OAuthController;
__decorate([
    (0, common_1.Get)('google-ads'),
    __param(0, (0, common_1.Query)('client_id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "googleAdsAuth", null);
__decorate([
    (0, common_1.Get)('google-ads/callback'),
    __param(0, (0, common_1.Query)('code')),
    __param(1, (0, common_1.Query)('state')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "googleAdsCallback", null);
__decorate([
    (0, common_1.Get)('gmb'),
    __param(0, (0, common_1.Query)('client_id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "gmbAuth", null);
__decorate([
    (0, common_1.Get)('gmb/callback'),
    __param(0, (0, common_1.Query)('code')),
    __param(1, (0, common_1.Query)('state')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "gmbCallback", null);
__decorate([
    (0, common_1.Get)('meta'),
    __param(0, (0, common_1.Query)('client_id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "metaAuth", null);
__decorate([
    (0, common_1.Get)('meta/callback'),
    __param(0, (0, common_1.Query)('code')),
    __param(1, (0, common_1.Query)('state')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "metaCallback", null);
__decorate([
    (0, common_1.Get)('linkedin'),
    __param(0, (0, common_1.Query)('client_id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "linkedinAuth", null);
__decorate([
    (0, common_1.Get)('linkedin/callback'),
    __param(0, (0, common_1.Query)('code')),
    __param(1, (0, common_1.Query)('state')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "linkedinCallback", null);
__decorate([
    (0, common_1.Get)('gsc'),
    __param(0, (0, common_1.Query)('client_id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "gscAuth", null);
__decorate([
    (0, common_1.Get)('gsc/callback'),
    __param(0, (0, common_1.Query)('code')),
    __param(1, (0, common_1.Query)('state')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "gscCallback", null);
__decorate([
    (0, common_1.Get)('x'),
    __param(0, (0, common_1.Query)('client_id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "xAuth", null);
__decorate([
    (0, common_1.Post)('x/connect'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OAuthController.prototype, "xConnect", null);
exports.OAuthController = OAuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [google_ads_service_1.GoogleAdsService,
        gmb_service_1.GMBService,
        meta_service_1.MetaService,
        x_service_1.XService,
        linkedin_service_1.LinkedInService,
        gsc_service_1.GSCService])
], OAuthController);
//# sourceMappingURL=auth.controller.js.map