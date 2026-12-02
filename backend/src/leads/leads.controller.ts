import { Body, Controller, Post } from "@nestjs/common";
import { CreateConsultationRequestDto } from "./create-consultation-request.dto";
import { LeadsService } from "./leads.service";

@Controller("consultation-requests")
export class LeadsController {
  constructor(private readonly leads: LeadsService) {}

  @Post()
  create(@Body() body: CreateConsultationRequestDto) {
    return this.leads.create(body);
  }
}
