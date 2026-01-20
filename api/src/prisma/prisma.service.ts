import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'

@Injectable()
export class PrismaService
    extends PrismaClient
    implements OnModuleInit, OnModuleDestroy {
    constructor() {
        super({
            log: ['query', 'info', 'warn', 'error'], // REQUIRED in Prisma v7
        })
    }

    async onModuleInit() {
        try {
            await this.$connect()
            console.log('Prisma connected ✅ 😁')
        } catch (error) {
            console.error('Database error ❌', error)
        }
    }

    async enableShutdownHooks() {
        this.$on('beforeExit', async () => {
            await this.$disconnect()
        })
    }

    async onModuleDestroy() {
        await this.$disconnect()
    }
}
