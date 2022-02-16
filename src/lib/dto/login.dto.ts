import {IsNotEmpty} from "class-validator";
import {BaseDtoAbstact} from "$lib/dto/base-dto.abstact";

export class LoginDto extends BaseDtoAbstact{
    @IsNotEmpty()
    email: string;

    @IsNotEmpty()
    password: string;
}
