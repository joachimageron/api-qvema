import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseUUIDPipe,
    Post,
} from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { User } from '../users/user.entity';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { InvestmentsService } from './investments.service';

@Controller('investments')
export class InvestmentsController {
    constructor(private readonly investmentsService: InvestmentsService) { }

    @Post()
    @Roles(Role.Investor)
    create(@Body() dto: CreateInvestmentDto, @CurrentUser() user: User) {
        return this.investmentsService.create(dto, user.id);
    }

    @Get()
    @Roles(Role.Investor)
    findAll(@CurrentUser() user: User) {
        return this.investmentsService.findAllByInvestor(user.id);
    }

    @Get('project/:id')
    findByProject(
        @Param('id', ParseUUIDPipe) projectId: string,
        @CurrentUser() user: User,
    ) {
        return this.investmentsService.findByProject(projectId, user.id);
    }

    @Delete(':id')
    @Roles(Role.Investor)
    remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: User) {
        return this.investmentsService.remove(id, user.id);
    }
}
