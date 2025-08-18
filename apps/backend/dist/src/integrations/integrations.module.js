"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntegrationsModule = void 0;
const common_1 = require("@nestjs/common");
const google_ads_service_1 = require("./google-ads.service");
const gmb_service_1 = require("./gmb.service");
const meta_service_1 = require("./meta.service");
const x_service_1 = require("./x.service");
const linkedin_service_1 = require("./linkedin.service");
const gsc_service_1 = require("./gsc.service");
const prisma_service_1 = require("../prisma/prisma.service");
let IntegrationsModule = class IntegrationsModule {
};
exports.IntegrationsModule = IntegrationsModule;
exports.IntegrationsModule = IntegrationsModule = __decorate([
    (0, common_1.Module)({
        providers: [
            google_ads_service_1.GoogleAdsService,
            gmb_service_1.GMBService,
            meta_service_1.MetaService,
            x_service_1.XService,
            linkedin_service_1.LinkedInService,
            gsc_service_1.GSCService,
            prisma_service_1.PrismaService,
        ],
        exports: [
            google_ads_service_1.GoogleAdsService,
            gmb_service_1.GMBService,
            meta_service_1.MetaService,
            x_service_1.XService,
            linkedin_service_1.LinkedInService,
            gsc_service_1.GSCService,
        ],
    })
], IntegrationsModule);
//# sourceMappingURL=integrations.module.js.map