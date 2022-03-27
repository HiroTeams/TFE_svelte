import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import {AddArticleDto} from "$lib/dto/add-article.dto";
import {isValidDto} from "$lib/utils/dto-validation.util";
import {editFileName} from "$lib/utils/random.utils";
import fs from "fs";
import {CdnPathEnum, CdnPrivatePathEnum} from "$lib/enum/cdn-path.enum";
import {prisma} from "$lib/database";
import {SuccessResponse} from "$lib/response/success.response";

// @ts-ignore
export const post: RequestHandler = async ({request, locals}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const body = await request.json();
    const addArticleDto = new AddArticleDto(body);
    const isValid = await isValidDto(addArticleDto);
    if (isValid !== true) return isValidDto;
    if (addArticleDto.image) {
        if (!addArticleDto.imageName){
            return new ErrorResponse(400, 'Bad request', "Nom de l'image requis");
        }
        if (!addArticleDto.imageName.match(/\.(jpg|jpeg|png|gif)$/)) {
            return new ErrorResponse(400, 'Bad request', "Format de l'image invalide");
        }
        const image = editFileName(addArticleDto.imageName);
        //saveFile
        fs.writeFile(CdnPathEnum.article + image, addArticleDto.image, {encoding: "base64"}, _ => {
        });
        addArticleDto.image = image;
        delete addArticleDto.imageName;
    }
    const file = editFileName(addArticleDto.fileName);
    fs.writeFile(CdnPrivatePathEnum.file + file, addArticleDto.file, {encoding: "base64"}, _ => {
    });
    addArticleDto.file = file;
    delete addArticleDto.fileName;
    addArticleDto.price = Math.floor(addArticleDto.price);
    await prisma.article.create({
        data: {
            // @ts-ignore
            userId: locals.id,
            ...addArticleDto

        }
    });
    return new SuccessResponse(201, 'Created');
}