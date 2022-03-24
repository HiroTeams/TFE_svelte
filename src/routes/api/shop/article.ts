import {prisma} from "$lib/database";
import {SuccessResponse} from "$lib/response/success.response";
import {parseNumber} from "$lib/utils/number.util";

export const get = async ({url}) => {
    const query = url.searchParams;
    const categoryId = parseNumber(query.get('categoryId'));
    const articleEntity = await prisma.article;
    const maxItemPerPage = 12;
    const page = parseNumber(query.get('page')) ?? 0;
    const args = {
        take: maxItemPerPage,
        skip: page * maxItemPerPage,
        orderBy: {
            id: 'desc'
        },
        include: {
            user: {
                select: {
                    id: true,
                    username: true
                }
            }
        }
    }
    let articles;
    if (categoryId){
        // @ts-ignore
        articles = await articleEntity.findMany({
            where: {
                category: {
                    id: categoryId
                }
            },
            ...args
        });
    } else {
        // @ts-ignore
        articles = await articleEntity.findMany(args);
    }
    return new SuccessResponse(200, 'OK', articles);
}