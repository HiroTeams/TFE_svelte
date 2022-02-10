import type {RequestHandler} from "@sveltejs/kit";
import {RegisterDto} from "$lib/dto/register.dto";
import "reflect-metadata";
import {isValidDto} from "$lib/utils/dto-validation.util";
import {SuccessResponse} from "$lib/response/success.response";
import {getConnection} from "typeorm";
import {UserEntity} from "$lib/database/entities/user.entity";
import {ErrorResponse} from "$lib/response/error.response";
import * as bcrypt from 'bcrypt';

// @ts-ignore
export const post: RequestHandler = async ({request}) => {
    const body = await request.json();
    const registerDto = new RegisterDto(body);
    const isValid = await isValidDto(registerDto);
    if (isValid !== true) return isValid;
    if(registerDto.password !== registerDto.confirmPassword){
        return new ErrorResponse(401,
            'Unauthorized',
            "La confirmation de mot de passe n'est pas identique au mot de passe"
        );
    }
    const connection = getConnection();
    const userRepository = connection.getRepository(UserEntity);
    const newUser = userRepository.create({...registerDto});
    newUser.salt = await bcrypt.genSalt();
    newUser.password = await bcrypt.hash(newUser.password, newUser.salt);
    try {
        await userRepository.save(newUser);
    } catch (e) {
        return new ErrorResponse(409, 'Conflict', "Email ou nom d'utilisateur déjà utilisé");
    }
    return new SuccessResponse(201, 'Created');
}

