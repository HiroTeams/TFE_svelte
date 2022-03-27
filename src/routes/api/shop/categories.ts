import {SuccessResponse} from "$lib/response/success.response";
import {prisma} from "$lib/database";
import type {RequestHandler} from "@sveltejs/kit";

// @ts-ignore
export const get: RequestHandler = async ({}) => {
    const categories = await prisma.category.findMany();
    return new SuccessResponse(200, 'OK', categories);
}
