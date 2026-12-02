import { Controller, Get, Module } from "@nestjs/common";
import { DatabaseModule } from "./database/database.module";
import { LeadsModule } from "./leads/leads.module";

@Controller()
class HealthController {
  @Get("health")
  health() {
    return { ok: true };
  }
}

@Module({
  imports: [DatabaseModule, LeadsModule],
  controllers: [HealthController],
})
export class AppModule {}
