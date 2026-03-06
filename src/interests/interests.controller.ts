import { Body, Controller, Get, Post } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { Role } from '../common/enums/role.enum';
import { CreateInterestDto } from './dto/create-interest.dto';
import { InterestsService } from './interests.service';

@Controller('interests')
export class InterestsController {
  constructor(private readonly interestsService: InterestsService) {}

  @Get()
  @Public()
  findAll() {
    return this.interestsService.findAll();
  }

  @Post()
  @Roles(Role.Admin)
  create(@Body() dto: CreateInterestDto) {
    return this.interestsService.create(dto);
  }
}
