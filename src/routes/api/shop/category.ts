import {getConnection} from "typeorm";
import {CategoryEntity} from "$lib/database/entities/category.entity";
import {SuccessResponse} from "$lib/response/success.response";

export const get = async () => {
    const connection = getConnection();
    const categoryRepository = connection.getRepository(CategoryEntity);
    const categories = await categoryRepository.find({loadEagerRelations: false});
    return new SuccessResponse(200, 'OK', categories);
}
