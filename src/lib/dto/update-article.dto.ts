import {BaseDtoAbstact} from "$lib/dto/base-dto.abstact";
import {IsNotEmpty, IsNumber, IsOptional, IsPositive} from "class-validator";

export class UpdateArticleDto extends BaseDtoAbstact{

    @IsNotEmpty()
    @IsNumber()
    id: number;

    @IsOptional()
    name: string;

    @IsOptional()
    description: string;

    @IsOptional()
    @IsNumber()
    @IsPositive()
    price: number;

    @IsOptional()
    @IsNumber()
    quantity: number;

    @IsOptional()
    @IsNumber()
    categoryId: number;

    @IsOptional()
    imageName: string;

    @IsOptional()
    image: string;

    @IsOptional()
    fileName: string;

    @IsOptional()
    file: string;
}

