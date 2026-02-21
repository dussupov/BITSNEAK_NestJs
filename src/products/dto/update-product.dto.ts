import {IsInt, IsString, Length, Min, IsOptional} from 'class-validator'

export class UpdateProductDto {
    @IsOptional()
    @IsString()
    @Length(2, 100)
    title?: string;

    @IsOptional()
    @IsInt()
    @Min(1)
    price: number;
}