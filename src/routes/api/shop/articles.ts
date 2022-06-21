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
            },
            caddy: {
                select: {
                    id: true,
                    quantity: true,
                    user: {
                        select: {
                            updatedAt: true,
                            id: true
                        }
                    }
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
    articles.forEach((article) => {
        let inCaddyQuantity = 0;
        const alreadyDeletedUserArticle = [];
        article.caddy.forEach((caddyArticle) => {
            const lastUserInteractionTime: Date = caddyArticle.user.updatedAt;
            const timeNow = new Date();
            lastUserInteractionTime.setMinutes(lastUserInteractionTime.getMinutes() + 5);
            if (lastUserInteractionTime > timeNow){
                inCaddyQuantity += caddyArticle.quantity;
            } else {
                const userId = caddyArticle.user.id;
                if (alreadyDeletedUserArticle.indexOf(userId) === -1){
                    prisma.caddyArticle.deleteMany({where: {userId: caddyArticle.user.id}}).finally();
                    alreadyDeletedUserArticle.push(userId);
                }
            }
        });
        delete article.caddy;
        article.inCaddyQuantity = inCaddyQuantity;
    });
    return new SuccessResponse(200, 'OK', articles);
}
