import {SuccessResponse} from "$lib/response/success.response";
import {prisma} from "$lib/database";

export const get = async () => {
    const categories = await prisma.category.findMany();
    return new SuccessResponse(200, 'OK', categories);
}
