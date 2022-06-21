import Prisma, * as PrismaScope from "@prisma/client";
const PrismaClient = Prisma?.PrismaClient || PrismaScope?.PrismaClient;
export const prisma = new PrismaClient();

/*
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

*/
