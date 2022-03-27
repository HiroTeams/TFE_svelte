import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import {prisma} from "$lib/database";
import {SuccessResponse} from "$lib/response/success.response";

// @ts-ignore
export const del: RequestHandler = async ({locals, params}) => {
    console.log('test')
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const quantity = parseInt(params.quantity) ?? 1;
    const articleId = parseInt(params.articleId);
    if (isNaN(quantity) || isNaN(articleId)) {
        return new ErrorResponse(400, 'Bad request');
    }
    // @ts-ignore
    const userId = locals.id;
    const caddyEntity = prisma.caddyArticle;
    const userCaddyArticle = await caddyEntity.findFirst({
        where: {
            userId,
            articleId
        }
    });
    if (userCaddyArticle) {
        const finalQuantity = userCaddyArticle.quantity - quantity;
        if (finalQuantity <= 0) {
            await caddyEntity.delete({
                where: {
                    id: userCaddyArticle.id
                }
            });
        } else {
            await caddyEntity.update({
                where: {
                    id: userCaddyArticle.id
                },
                data: {
                    quantity: finalQuantity
                }
            });
        }
    }
    return new SuccessResponse(200, 'OK');
}
