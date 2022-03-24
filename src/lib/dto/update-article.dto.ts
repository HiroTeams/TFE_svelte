import {BaseDtoAbstact} from "$lib/dto/base-dto.abstact";
import {IsNumber, IsOptional} from "class-validator";

export class UpdateArticleDto extends BaseDtoAbstact{
    @IsOptional()
    name: string;

    @IsOptional()
    description: string;

    @IsOptional()
    @IsNumber()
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

