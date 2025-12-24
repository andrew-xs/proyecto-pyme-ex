import { Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class SchedulerService {
  private readonly logger = new Logger(SchedulerService.name);

  constructor(private readonly prisma: PrismaService) {}

  @Cron("0 9 * * *")
  async handleDailyReminders() {
    const now = new Date();
    this.logger.log(`Reminder sweep at ${now.toISOString()}`);

    await this.prisma.emailJob.create({
      data: {
        type: "DAILY_SWEEP",
        payload: { ranAt: now.toISOString() },
        status: "DONE"
      }
    });
  }
}
