import { Body, Controller, Get, Logger, Post, Put } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from './user.entity';
import { SetInterestsDto } from './dto/set-interests.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    private readonly logger = new Logger(UsersController.name);

    constructor(private readonly usersService: UsersService) { }

    @Get('profile')
    getProfile(@CurrentUser() user: User) {
        return this.usersService.getProfile(user.id);
    }

    @Put('profile')
    updateProfile(@CurrentUser() user: User, @Body() dto: UpdateProfileDto) {
        return this.usersService.updateProfile(user.id, dto);
    }

    @Post('interests')
    setInterests(@CurrentUser() user: User, @Body() dto: SetInterestsDto) {
        return this.usersService.setInterests(user.id, dto);
    }

    @Get('interests')
    getInterests(@CurrentUser() user: User) {
        return this.usersService.getInterests(user.id);
    }
}
