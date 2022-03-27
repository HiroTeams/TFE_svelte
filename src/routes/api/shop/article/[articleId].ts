import type {RequestHandler} from "@sveltejs/kit";
import {prisma} from "../../../../lib/database";
import {parseNumber} from "../../../../lib/utils/number.util";
import {ErrorResponse} from "../../../../lib/response/error.response";
import {SuccessResponse} from "../../../../lib/response/success.response";

// @ts-ignore
export const get: RequestHandler = async ({params}) => {
    const articleId = parseInt(params.articleId);
    if (isNaN(articleId)) return new ErrorResponse(400, 'Bad request', "Article id doit être numérique");

    const article = await prisma.article.findFirst({where: {id: articleId}, include: {
            user: {
                select: {
                    id: true,
                    username: true
                }
            }
        }});
    if (!article) return new ErrorResponse(404, 'Not found', `Article id ${articleId} introuvable`);
    return new SuccessResponse(200, 'OK', article);
}
