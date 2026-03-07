import { Controller, Delete, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { AdminService } from './admin.service';

@Controller('admin')
@Roles(Role.Admin)
export class AdminController {
    constructor(private readonly adminService: AdminService) { }

    @Get('users')
    findAllUsers() {
        return this.adminService.findAllUsers();
    }

    @Delete('users/:id')
    removeUser(@Param('id', ParseUUIDPipe) id: string) {
        return this.adminService.removeUser(id);
    }

    @Get('investments')
    findAllInvestments() {
        return this.adminService.findAllInvestments();
    }
}
