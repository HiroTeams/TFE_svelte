import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import {SuccessResponse} from "$lib/response/success.response";
import {isValidDto} from "$lib/utils/dto-validation.util";
import {prisma} from "$lib/database";
import {parseNumber} from "$lib/utils/number.util";
import {UpdateArticleDto} from "$lib/dto/update-article.dto";

// @ts-ignore
export const get: RequestHandler = async ({locals, url}: { local: App.Locals }) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const maxItemPerPage = 12;
    const query = url.searchParams;
    const page = parseNumber(query.get('page')) ?? 0;
    const articles = await prisma.article.findMany({
        where: {userId: locals.id},
        include: {
            category: true
        },
        take: maxItemPerPage,
        skip: page * maxItemPerPage,
        orderBy: {
            id: 'desc'
        }
    });
    return new SuccessResponse(200, 'OK', articles);
};


// @ts-ignore
export const patch: RequestHandler = async ({request, locals}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const body = await request.json();
    const updateArticleDto = new UpdateArticleDto(body);
    const isValid = await isValidDto(updateArticleDto);
    if (isValid !== true) return isValidDto;

}