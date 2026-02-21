import {IsInt, IsString, Length, Min} from 'class-validator'

export class CreateProductDto {
    @IsString()
    @Length(2, 100)
    title: string;

    @IsInt()
    @Min(1)
    price: number;
}