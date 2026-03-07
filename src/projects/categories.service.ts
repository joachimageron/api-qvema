import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
    constructor(
        @InjectRepository(Category) private categoriesRepo: Repository<Category>,
    ) { }

    findAll(): Promise<Category[]> {
        return this.categoriesRepo.find();
    }

    async findOne(id: string): Promise<Category> {
        const category = await this.categoriesRepo.findOne({ where: { id } });
        if (!category) throw new NotFoundException('Category not found');
        return category;
    }

    async create(dto: CreateCategoryDto): Promise<Category> {
        const existing = await this.categoriesRepo.findOne({
            where: { name: dto.name },
        });
        if (existing) throw new ConflictException('Category already exists');
        const category = this.categoriesRepo.create(dto);
        return this.categoriesRepo.save(category);
    }

    async remove(id: string): Promise<void> {
        const category = await this.findOne(id);
        await this.categoriesRepo.remove(category);
    }
}
