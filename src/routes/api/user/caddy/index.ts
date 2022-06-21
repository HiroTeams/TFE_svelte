import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import {prisma} from "$lib/database";
import {SuccessResponse} from "$lib/response/success.response";
import {isValidDto} from "$lib/utils/dto-validation.util";
import {AddCaddyDto} from "$lib/dto/add-caddy.dto";

// @ts-ignore
export const get: RequestHandler = async ({locals}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    // @ts-ignore
    const userId = locals.id;
    const userCaddy = await prisma.caddyArticle.findMany({
        include: {
            article: true
        },
        where: {
            userId
        }
    });
    return new SuccessResponse(200, 'OK', userCaddy);
}

// @ts-ignore
export const post: RequestHandler = async ({request, locals}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const body = await request.json();
    const addCaddyDto = new AddCaddyDto(body);
    const isValid = await isValidDto(addCaddyDto);
    if (isValid !== true) return isValid;
    // @ts-ignore
    const userId = locals.id;
    const articleId = addCaddyDto.articleId;

    const article = await prisma.article.findFirst({where: {id: articleId}, include: {
            caddy: {
                select: {
                    quantity: true
                }
            }
        }});
    if (!article) return new ErrorResponse(404, 'Not found', `Article id ${articleId} introuvable`);
    let inCaddyQuantity = 0;
    article.caddy.forEach((caddyArticle) => {
        inCaddyQuantity += caddyArticle.quantity;
    });
    delete article.caddy;
    // @ts-ignore
    article.inCaddyQuantity = inCaddyQuantity;

    // @ts-ignore
    if (article.inCaddyQuantity + 1 > article.quantity && article.quantity !== -1)
        return new ErrorResponse(400, 'Bad Request', `L'article est en rupture de stock`);

    const caddyEntity = prisma.caddyArticle;
    const userCaddyArticle = await caddyEntity.findFirst({
        where: {
            userId,
            articleId
        }
    });
    if (!userCaddyArticle){
        await caddyEntity.create({
            data: {
                userId,
                articleId,
                quantity: 1
            }
        })
    } else {
        await caddyEntity.update({
            where: {
                id: userCaddyArticle.id
            },
            data: {
                quantity: userCaddyArticle.quantity + 1
            }
        })
    }
    return new SuccessResponse(200, 'OK');
}
