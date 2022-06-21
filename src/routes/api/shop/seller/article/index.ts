import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import {AddArticleDto} from "$lib/dto/add-article.dto";
import {isValidDto} from "$lib/utils/dto-validation.util";
import {editFileName} from "$lib/utils/random.utils";
import fs from "fs";
import {CdnPathEnum, CdnPrivatePathEnum} from "$lib/enum/cdn-path.enum";
import {prisma} from "$lib/database";
import {SuccessResponse} from "$lib/response/success.response";
import {UpdateArticleDto} from "$lib/dto/update-article.dto";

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
    if (addArticleDto.quantity < -1){
        addArticleDto.quantity = -1;
    }
    await prisma.article.create({
        data: {
            // @ts-ignore
            userId: locals.id,
            ...addArticleDto

        }
    });
    return new SuccessResponse(201, 'Created');
}

// @ts-ignore
export const patch: RequestHandler = async ({request, locals}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const body = await request.json();
    const updateArticleDto = new UpdateArticleDto(body);
    const isValid = await isValidDto(updateArticleDto);
    if (isValid !== true) return isValidDto;
    const selectedArticle = await prisma.article.findFirst({where: {id: updateArticleDto.id}});
    if (!selectedArticle) return new ErrorResponse(404, 'Not found', `Article id ${selectedArticle.id} introuvable`);
    // @ts-ignore
    if (locals.id !== selectedArticle.userId) return new ErrorResponse(401, 'Unauthorized');
    if (updateArticleDto.image) {
        if (!updateArticleDto.imageName){
            return new ErrorResponse(400, 'Bad request', "Nom de l'image requis");
        }
        if (!updateArticleDto.imageName.match(/\.(jpg|jpeg|png|gif)$/)) {
            return new ErrorResponse(400, 'Bad request', "Format de l'image invalide");
        }
        fs.unlink(CdnPathEnum.article + selectedArticle.image, _ => {
        });
        const image = editFileName(updateArticleDto.imageName);
        //saveFile
        fs.writeFile(CdnPathEnum.article + image, updateArticleDto.image, {encoding: "base64"}, _ => {
        });
        updateArticleDto.image = image;
        delete updateArticleDto.imageName;
    }
    if(updateArticleDto.file){
        if (!updateArticleDto.fileName){
            return new ErrorResponse(400, 'Bad request', "Nom de fichier requis");
        }
        fs.unlink(CdnPrivatePathEnum.file + selectedArticle.file, _ => {
        });
        const file = editFileName(updateArticleDto.fileName);
        fs.writeFile(CdnPrivatePathEnum.file + file, updateArticleDto.file, {encoding: "base64"}, _ => {
        });
        updateArticleDto.file = file;
        delete updateArticleDto.fileName;
    }
    if (updateArticleDto.hasOwnProperty('quantity')){
        if (updateArticleDto.quantity < -1){
            updateArticleDto.quantity = -1;
        }
    }
    await prisma.article.update({where: {id: updateArticleDto.id}, data: updateArticleDto});
    return new SuccessResponse(200, 'Ok');
}

