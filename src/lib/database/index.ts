import {createConnection, getConnection} from "typeorm";
import {UserEntity} from "$lib/database/entities/user.entity";
import "reflect-metadata";
import {CategoryEntity} from "$lib/database/entities/category.entity";
import {ArticleEntity} from "$lib/database/entities/article.entity";


let startConnection;
try {
    startConnection = getConnection();
} catch (e) {
}

export const initDatabase = async () => {
    if (!startConnection) {
       await createConnection({
            type: 'mysql',
            host: 'hiroteam.fr',
            port: 3306,
            username: 'TFE_site',
            password: '3nGaDPeRYmipbmLD',
            database: 'TFE_site',
            entities: [UserEntity, CategoryEntity, ArticleEntity],
            synchronize: true
        });
        console.log('Connection to database successfully');
    }
}

