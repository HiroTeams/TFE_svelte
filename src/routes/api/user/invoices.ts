// @ts-ignore
import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import {SuccessResponse} from "$lib/response/success.response";
import {prisma} from "$lib/database";

// @ts-ignore
export const get: RequestHandler = async ({locals}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');

    // @ts-ignore
    const invoice = await prisma.invoice.findMany({where: {userId: locals.id, isPay: true}, include: {
        invoiceArticle: {
            include: {
                article: true
            }
        }
    }, orderBy: {
            createdAt: 'desc'
        }});
    return new SuccessResponse(200, 'OK', invoice);
}
