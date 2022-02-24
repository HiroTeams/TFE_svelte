import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import * as fs from 'fs';

const IMAGE_PATH = {
    article: 'cdn/article-image/'
};

// @ts-ignore
export const get: RequestHandler = ({params}) => {
    const type = params.type;
    if (!Object.keys(IMAGE_PATH).includes(type)) return new ErrorResponse(404, 'Not found');
    const imageName = params.image;


}