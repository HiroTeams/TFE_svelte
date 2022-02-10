import {IsEmail, IsNotEmpty, MinLength} from "class-validator";

export class RegisterDto{
    constructor(object: object) {
        for (const [key, value] of Object.entries(object)) {
            this[key] = value;
        }
    }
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
