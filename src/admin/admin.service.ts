import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Investment } from '../investments/investment.entity';
import { User } from '../users/user.entity';

@Injectable()
export class AdminService {
    constructor(
        @InjectRepository(User) private usersRepo: Repository<User>,
        @InjectRepository(Investment) private investmentsRepo: Repository<Investment>,
    ) { }

    findAllUsers(): Promise<User[]> {
        return this.usersRepo.find();
    }

    async removeUser(id: string): Promise<void> {
        const user = await this.usersRepo.findOne({ where: { id } });
        if (!user) throw new NotFoundException('User not found');
        await this.usersRepo.remove(user);
    }

    findAllInvestments(): Promise<Investment[]> {
        return this.investmentsRepo.find({ relations: ['investor', 'project'] });
    }
}
