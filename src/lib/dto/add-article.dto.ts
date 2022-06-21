import {BaseDtoAbstact} from "$lib/dto/base-dto.abstact";
import {IsNotEmpty, IsNumber, IsOptional, IsPositive} from "class-validator";

export class AddArticleDto extends BaseDtoAbstact{

    @IsNotEmpty()
    name: string;

    @IsOptional()
    description: string;

    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    price: number;

    @IsNotEmpty()
    @IsNumber()
    quantity: number;

    @IsNotEmpty()
    @IsNumber()
    categoryId: number;

    @IsOptional()
    imageName: string;

    @IsOptional()
    image: string;

    @IsNotEmpty()
    fileName: string;

    @IsNotEmpty()
    file: string;
}

