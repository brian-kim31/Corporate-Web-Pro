"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    const email = 'info@corporatedigitalmarketing.agency';
    const password = 'ChangeMe123!';
    const passwordHash = await bcrypt.hash(password, 10);
    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        user = await prisma.user.create({ data: { email, name: 'Super Admin', passwordHash } });
    }
    let client = await prisma.client.findFirst({ where: { name: 'CorporateWebPro' } });
    if (!client) {
        client = await prisma.client.create({ data: { name: 'CorporateWebPro', emailDomain: 'corporatewebpro.com' } });
    }
    const membership = await prisma.membership.upsert({
        where: { userId_clientId: { userId: user.id, clientId: client.id } },
        update: { role: client_1.Role.SUPER_ADMIN },
        create: { userId: user.id, clientId: client.id, role: client_1.Role.SUPER_ADMIN },
    });
    console.log('Seeded:', { user: user.email, client: client.name, role: membership.role });
}
main().finally(() => prisma.$disconnect());
//# sourceMappingURL=index.js.map