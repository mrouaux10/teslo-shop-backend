import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { SeedService } from './seed.service';
import { SeedAccessGuard } from './guards/seed-access.guard';

@ApiTags('Seed')
@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @Get()
  @UseGuards( SeedAccessGuard )
  executeSeed() {
    return this.seedService.runSeed()
  }
}
