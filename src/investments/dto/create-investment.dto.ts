import { IsNumber, IsPositive, IsUUID } from 'class-validator';

export class CreateInvestmentDto {
    @IsNumber()
    @IsPositive()
    amount: number;

    @IsUUID()
    projectId: string;
}
