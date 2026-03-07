import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from '../common/enums/role.enum';
import { User } from '../users/user.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { Project } from './project.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project) private projectsRepo: Repository<Project>,
    @InjectRepository(User) private usersRepo: Repository<User>,
  ) {}

  create(dto: CreateProjectDto, ownerId: string): Promise<Project> {
    const project = this.projectsRepo.create({ ...dto, ownerId });
    return this.projectsRepo.save(project);
  }

  findAll(): Promise<Project[]> {
    return this.projectsRepo.find();
  }

  async findOne(id: string): Promise<Project> {
    const project = await this.projectsRepo.findOne({ where: { id } });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async update(
    id: string,
    dto: UpdateProjectDto,
    userId: string,
  ): Promise<Project> {
    const project = await this.findOne(id);
    if (project.ownerId !== userId) {
      throw new ForbiddenException('You do not own this project');
    }
    Object.assign(project, dto);
    return this.projectsRepo.save(project);
  }

  async remove(id: string, userId: string, userRole: Role): Promise<void> {
    const project = await this.findOne(id);
    if (project.ownerId !== userId && userRole !== Role.Admin) {
      throw new ForbiddenException('You do not own this project');
    }
    await this.projectsRepo.remove(project);
  }

  async findRecommended(userId: string): Promise<Project[]> {
    const user = await this.usersRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    if (!user.interests || user.interests.length === 0) return [];

    const interestNames = user.interests.map((i) => i.name);
    return this.projectsRepo
      .createQueryBuilder('project')
      .leftJoinAndSelect('project.category', 'category')
      .where('category.name IN (:...names)', { names: interestNames })
      .getMany();
  }
}
