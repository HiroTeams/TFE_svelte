import {IsEmail, IsNotEmpty, MinLength} from "class-validator";
import {BaseDtoAbstact} from "$lib/dto/base-dto.abstact";

export class RegisterDto extends BaseDtoAbstact{
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    username: string;

    @IsNotEmpty()
    @MinLength(8, {
        message: 'Le mot de passe doit contenir au moins 8 caractères',
    })
    password: string;

    @IsNotEmpty()
    confirmPassword: string;
}
