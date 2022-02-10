import type {RequestHandler} from "@sveltejs/kit";
import {LoginDto} from "$lib/dto/login.dto";
import {isValidDto} from "$lib/utils/dto-validation.util";
import {getConnection} from "typeorm";
import {UserEntity} from "$lib/database/entities/user.entity";
import {ErrorResponse} from "$lib/response/error.response";
import * as bcrypt from 'bcrypt';
import * as dotenv from "dotenv";
import * as jwt from "jsonwebtoken";
import {SuccessResponse} from "$lib/response/success.response";
dotenv.config();

// @ts-ignore
export const post: RequestHandler = async ({request, url}) => {
    const body = await request.json();
    const loginDto = new LoginDto(body);
    const isValid = await isValidDto(loginDto);
    if (isValid !== true) return isValid;

    const connection = getConnection();
    const userRepository = connection.getRepository(UserEntity);

    const targetUser = await userRepository.createQueryBuilder('user')
        .where('user.email = :email OR user.username = :email', {email: loginDto.email})
        .getOne();
    if(!targetUser)
        return new ErrorResponse(401, 'Unauthorized', "Email ou mot de passe incorrect");

    const hashedPassword= await bcrypt.hash(loginDto.password, targetUser.salt);
    if (hashedPassword !== targetUser.password)
        return new ErrorResponse(401, 'Unauthorized', "Email ou mot de passe incorrect");

    const payload = {
        id: targetUser.id,
        role: targetUser.role
    };
    let token: string;
    if (url.searchParams.get('permanent') === 'true'){
        token = await jwt.sign(payload, process.env.SECRET);
    } else {
        token = await jwt.sign(payload, process.env.SECRET, { expiresIn: '1d' });
    }
    return new SuccessResponse(200, 'OK', {
        token
    });

}
