import type { Response } from 'express';
import { GoogleAdsService } from '../integrations/google-ads.service';
import { GMBService } from '../integrations/gmb.service';
import { MetaService } from '../integrations/meta.service';
import { XService } from '../integrations/x.service';
import { LinkedInService } from '../integrations/linkedin.service';
import { GSCService } from '../integrations/gsc.service';
export declare class OAuthController {
    private readonly googleAdsService;
    private readonly gmbService;
    private readonly metaService;
    private readonly xService;
    private readonly linkedinService;
    private readonly gscService;
    constructor(googleAdsService: GoogleAdsService, gmbService: GMBService, metaService: MetaService, xService: XService, linkedinService: LinkedInService, gscService: GSCService);
    googleAdsAuth(clientId: string, res: Response): Promise<void>;
    googleAdsCallback(code: string, clientId: string): Promise<{
        success: boolean;
        message: string;
        service: string;
    }>;
    gmbAuth(clientId: string, res: Response): Promise<void>;
    gmbCallback(code: string, clientId: string): Promise<{
        success: boolean;
        message: string;
        service: string;
    }>;
    metaAuth(clientId: string, res: Response): Promise<void>;
    metaCallback(code: string, clientId: string): Promise<{
        success: boolean;
        message: string;
        service: string;
    }>;
    linkedinAuth(clientId: string, res: Response): Promise<void>;
    linkedinCallback(code: string, clientId: string): Promise<{
        success: boolean;
        message: string;
        service: string;
    }>;
    gscAuth(clientId: string, res: Response): Promise<void>;
    gscCallback(code: string, clientId: string): Promise<{
        success: boolean;
        message: string;
        service: string;
    }>;
    xAuth(clientId: string, res: Response): Promise<void>;
    xConnect(body: {
        clientId: string;
        apiKey: string;
        apiSecret: string;
        accessToken: string;
        accessTokenSecret: string;
    }): Promise<{
        success: boolean;
        message: string;
        service: string;
    }>;
}
