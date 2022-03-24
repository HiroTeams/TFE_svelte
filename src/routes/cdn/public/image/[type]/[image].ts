import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import * as fs from 'fs';
import {CdnPathEnum} from "$lib/enum/cdn-path.enum";
import sharp from 'sharp';
import {ImageResponse} from "$lib/response/image.response";
import {parseNumber} from "$lib/utils/number.util";

// @ts-ignore
export const get: RequestHandler = async ({params, url}) => {
    const type = params.type;
    if (!Object.keys(CdnPathEnum).includes(type)) return new ErrorResponse(404, 'Not found');
    const imageName = params.image;
    const imagePath = CdnPathEnum[type] + imageName;
    let image: Buffer;
    try {
        image = fs.readFileSync(imagePath);
    } catch (e) {
        return new ErrorResponse(404, 'Not found');
    }
    const query = url.searchParams;
    const width = parseNumber(query.get('width'));
    const height = parseNumber(query.get('height'));
    const resize = {
        height,
        width
    }
    image = await sharp(image)
        .resize(resize)
        .toBuffer();
    return new ImageResponse(image, {
        "Cache-Control": "max-age=600"
    });
}
