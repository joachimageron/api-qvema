import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from '../projects/project.entity';
import { Investment } from './investment.entity';
import { InvestmentsController } from './investments.controller';
import { InvestmentsService } from './investments.service';

@Module({
    imports: [TypeOrmModule.forFeature([Investment, Project])],
    controllers: [InvestmentsController],
    providers: [InvestmentsService],
})
export class InvestmentsModule { }
