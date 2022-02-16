import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import {getConnection} from "typeorm";
import {ArticleEntity} from "$lib/database/entities/article.entity";
import {SuccessResponse} from "$lib/response/success.response";
import {AddArticleDto} from "$lib/dto/add-article.dto";
import {isValidDto} from "$lib/utils/dto-validation.util";
import * as fs from 'fs';
import {editFileName} from "$lib/utils/random.utils";

// @ts-ignore
export const get: RequestHandler = async ({locals}: {local: App.Locals}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const connection = getConnection();
    const articleRepository = connection.getRepository(ArticleEntity);
    const articles = await articleRepository.createQueryBuilder('article')
        .where('article.userId = :userId', {userId: locals.id})
        .leftJoinAndSelect('article.category', 'category')
        .getMany();
    return new SuccessResponse(200, 'OK', articles);
};

// @ts-ignore
export const post: RequestHandler = async ({request, locals}) => {
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    const body = await request.json();
    const addArticleDto = new AddArticleDto(body);
    const isValid = await isValidDto(addArticleDto);
    if(isValid !== true) return isValidDto;
    const connection = getConnection();
    const articleRepository = connection.getRepository(ArticleEntity);
    // @ts-ignore
    const newArticle = articleRepository.create({
        ...addArticleDto,
        user: locals.id,
        category: addArticleDto.categoryId,
    });
    if(addArticleDto.image){
        if (!addArticleDto.imageName.match(/\.(jpg|jpeg|png|gif)$/)) {
            return new ErrorResponse(400, 'Bad request', "Format de l'image invalide");
        }
        newArticle.image = editFileName(addArticleDto.imageName)
        //saveFile
        fs.writeFile('src/cdn/article-image/' + newArticle.image, addArticleDto.image, {encoding: "base64"}, _=> {});
    }
    newArticle.file = editFileName(addArticleDto.fileName);
    fs.writeFile(`src/cdn/file/` + newArticle.file, addArticleDto.file,{encoding: "base64"}, _=> {});

    articleRepository.save(newArticle);
    return new SuccessResponse(201,'Created');
}
