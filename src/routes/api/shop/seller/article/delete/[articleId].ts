// @ts-ignore
import type {RequestHandler} from "@sveltejs/kit";
import {SuccessResponse} from "$lib/response/success.response";
import {ErrorResponse} from "$lib/response/error.response";
import {prisma} from "$lib/database";
import fs from "fs";
import {CdnPathEnum, CdnPrivatePathEnum} from "$lib/enum/cdn-path.enum";

// @ts-ignore
export const del: RequestHandler = async ({locals, params}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const articleId = parseInt(params.articleId);
    if (isNaN(articleId)) {
        return new ErrorResponse(400, 'Bad request');
    }
    const selectedArticle = await prisma.article.findFirst({where: {id: articleId}});
    if (!selectedArticle) return new ErrorResponse(404, 'Not found', `Article id ${articleId} introuvable`);
    // @ts-ignore
    if (locals.id !== selectedArticle.userId) return new ErrorResponse(401, 'Unauthorized');
    fs.unlink(CdnPathEnum.article + selectedArticle.image, _ => {
    });
    fs.unlink(CdnPrivatePathEnum.file + selectedArticle.file, _ => {
    });
    await prisma.article.delete({where: {id: articleId}});
    return new SuccessResponse(200, 'Ok');
}
