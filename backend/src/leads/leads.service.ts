import { BadRequestException, Injectable, Logger } from "@nestjs/common";
import { DatabaseService } from "../database/database.service";
import { sendConsultationEmail } from "./consultation-email";
import { CreateConsultationRequestDto } from "./create-consultation-request.dto";

function todayInKolkata() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

@Injectable()
export class LeadsService {
  private readonly logger = new Logger(LeadsService.name);

  constructor(private readonly database: DatabaseService) {}

  async create(input: CreateConsultationRequestDto) {
    if (input.preferredDate < todayInKolkata()) {
      throw new BadRequestException("Choose today or a future date.");
    }

    const hours = Number(input.preferredTime.slice(0, 2));
    const minutes = Number(input.preferredTime.slice(3, 5));
    if (hours > 23 || minutes > 59) {
      throw new BadRequestException("Choose a valid time.");
    }

    const result = await this.database.query<{ id: string }>(
      `INSERT INTO consultation_requests
        (name, whatsapp, email, interest, consultation_type, preferred_date, preferred_time, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id`,
      [
        input.name.trim(),
        input.whatsapp,
        input.email.trim(),
        input.interest,
        input.consultationType,
        input.preferredDate,
        input.preferredTime,
        input.message.trim(),
      ],
    );

    const id = result.rows[0]?.id;
    if (!id) {
      throw new BadRequestException("The consultation request could not be saved.");
    }

    let notified = false;
    try {
      const emailResult = await sendConsultationEmail(input, id);
      notified = emailResult === "sent";
      if (emailResult === "activation-required") {
        this.logger.warn(
          "Consultation email is waiting for a one-time activation in the practitioner inbox.",
        );
      }
    } catch (error) {
      this.logger.error("Consultation email could not be sent.", error instanceof Error ? error.stack : String(error));
    }

    return { id, notified };
  }
}
