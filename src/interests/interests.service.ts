import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateInterestDto } from './dto/create-interest.dto';
import { Interest } from './interest.entity';

@Injectable()
export class InterestsService {
  constructor(
    @InjectRepository(Interest) private interestsRepo: Repository<Interest>,
  ) {}

  findAll(): Promise<Interest[]> {
    return this.interestsRepo.find();
  }

  async create(dto: CreateInterestDto): Promise<Interest> {
    const existing = await this.interestsRepo.findOne({
      where: { name: dto.name },
    });
    if (existing) throw new ConflictException('Interest already exists');
    const interest = this.interestsRepo.create(dto);
    return this.interestsRepo.save(interest);
  }
}
