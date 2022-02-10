import {createConnection, getConnection} from "typeorm";
import {UserEntity} from "$lib/database/entities/user.entity";
import "reflect-metadata";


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
            entities: [UserEntity],
            synchronize: true
        });
        console.log('Connection to database successfully');
    }
}

