import {BaseDtoAbstact} from "$lib/dto/base-dto.abstact";
import {IsNotEmpty, IsNumber} from "class-validator";

export class AddCaddyDto extends BaseDtoAbstact{
    @IsNotEmpty()
    @IsNumber()
    articleId: number;
}
