import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  async log(
    action: string,
    entityType: string,
    entityId: string,
    actorId?: string,
    before?: Record<string, any>,
    after?: Record<string, any>,
    ipAddress?: string,
  ) {
    return this.prisma.auditLog.create({
      data: {
        action,
        entityType,
        entityId,
        actorId: actorId || null,
        beforeSnapshot: before || undefined,
        afterSnapshot: after || undefined,
        ipAddress: ipAddress || null,
      },
    });
  }
}
