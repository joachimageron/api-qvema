import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { In, Repository } from 'typeorm';
import { Interest } from '../interests/interest.entity';
import { SetInterestsDto } from './dto/set-interests.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(Interest) private interestsRepo: Repository<Interest>,
  ) {}

  async getProfile(userId: string): Promise<User> {
    const user = await this.usersRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateProfile(userId: string, dto: UpdateProfileDto): Promise<User> {
    const user = await this.getProfile(userId);

    if (dto.email) {
      user.email = dto.email;
    }
    if (dto.password) {
      user.password = await bcrypt.hash(dto.password, 10);
    }

    return this.usersRepo.save(user);
  }

  async setInterests(userId: string, dto: SetInterestsDto): Promise<User> {
    const user = await this.getProfile(userId);
    const interests = await this.interestsRepo.findBy({
      id: In(dto.interestIds),
    });
    user.interests = interests;
    return this.usersRepo.save(user);
  }

  async getInterests(userId: string): Promise<Interest[]> {
    const user = await this.getProfile(userId);
    return user.interests;
  }
}
