import {
    ForbiddenException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from '../projects/project.entity';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { Investment } from './investment.entity';

@Injectable()
export class InvestmentsService {
    constructor(
        @InjectRepository(Investment)
        private investmentsRepo: Repository<Investment>,
        @InjectRepository(Project)
        private projectsRepo: Repository<Project>,
    ) { }

    async create(dto: CreateInvestmentDto, investorId: string): Promise<Investment> {
        const project = await this.projectsRepo.findOne({ where: { id: dto.projectId } });
        if (!project) throw new NotFoundException('Project not found');

        const investment = this.investmentsRepo.create({
            amount: dto.amount,
            projectId: dto.projectId,
            investorId,
        });
        return this.investmentsRepo.save(investment);
    }

    findAllByInvestor(investorId: string): Promise<Investment[]> {
        return this.investmentsRepo.find({
            where: { investorId },
            relations: ['project'],
        });
    }

    async findByProject(projectId: string, requesterId: string): Promise<Investment[]> {
        const project = await this.projectsRepo.findOne({ where: { id: projectId } });
        if (!project) throw new NotFoundException('Project not found');
        if (project.ownerId !== requesterId) {
            throw new ForbiddenException('You do not own this project');
        }
        return this.investmentsRepo.find({ where: { projectId } });
    }

    async remove(id: string, investorId: string): Promise<void> {
        const investment = await this.investmentsRepo.findOne({ where: { id } });
        if (!investment) throw new NotFoundException('Investment not found');
        if (investment.investorId !== investorId) {
            throw new ForbiddenException('You do not own this investment');
        }
        await this.investmentsRepo.remove(investment);
    }
}
