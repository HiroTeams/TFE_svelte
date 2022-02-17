import type {RequestHandler} from "@sveltejs/kit";
import {RegisterDto} from "$lib/dto/register.dto";
import {isValidDto} from "$lib/utils/dto-validation.util";
import {SuccessResponse} from "$lib/response/success.response";
import {ErrorResponse} from "$lib/response/error.response";
import * as bcrypt from 'bcrypt';
import {prisma} from "$lib/database";

// @ts-ignore
export const post: RequestHandler = async ({request}) => {
    const body = await request.json();
    const registerDto = new RegisterDto(body);
    const isValid = await isValidDto(registerDto);
    if (isValid !== true) return isValid;
    if (registerDto.password !== registerDto.confirmPassword) {
        return new ErrorResponse(401,
            'Unauthorized',
            "La confirmation de mot de passe n'est pas identique au mot de passe"
        );
    }
    const salt = await bcrypt.genSalt();
    const password = await bcrypt.hash(registerDto.password, salt);
    delete registerDto.confirmPassword;
    try {
        const newUser = await prisma.user.create({
            data: {
                ...registerDto,
                salt,
                password
            }
        });

    } catch (e) {
        return new ErrorResponse(409, 'Conflict', "Email ou nom d'utilisateur déjà utilisé");
    }
    return new SuccessResponse(201, 'Created');
}

