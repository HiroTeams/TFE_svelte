// @ts-ignore
import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import {SuccessResponse} from "$lib/response/success.response";
import {prisma} from "$lib/database";

// @ts-ignore
export const get: RequestHandler = async ({locals, params}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const id = params.id;
    // @ts-ignore
    const invoice = await prisma.invoice.findFirst({
        where: {id: id, userId: locals.id, isPay: true}, include: {
            invoiceArticle: {
                include: {
                    article: true
                }
            },
            user: {
                select:{
                    firstName: true,
                    name: true,
                    address: true,
                    city: true,
                    postalCode: true,
                    country: true,
                    email: true
                }
            }
        }, orderBy: {
            createdAt: 'desc'
        }
    });
    return new SuccessResponse(200, 'OK', invoice);
}
