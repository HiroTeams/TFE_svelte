// @ts-ignore
import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import {prisma} from "$lib/database";
import {SuccessResponse} from "$lib/response/success.response";
import {UpdateArticleDto} from "$lib/dto/update-article.dto";
import {isValidDto} from "$lib/utils/dto-validation.util";
import {UpdateCredentialDto} from "$lib/dto/update-credential.dto";

// @ts-ignore
export const get: RequestHandler = async ({locals}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    // @ts-ignore
    const userId = locals.id;
    const user = await prisma.user.findFirst({where: {id: userId}});
    delete user.password;
    delete user.salt;
    return new SuccessResponse(200, 'OK', user);
}

// @ts-ignore
export const patch: RequestHandler = async ({request, locals}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const body = await request.json();
    const updateCredentialDto = new UpdateCredentialDto(body);
    const isValid = await isValidDto(updateCredentialDto);
    if (isValid !== true) return isValidDto;
    // @ts-ignore
    const userId = locals.id;
    await prisma.user.update({where: {id: userId}, data: updateCredentialDto});
    return new SuccessResponse(200, 'Ok');
}
