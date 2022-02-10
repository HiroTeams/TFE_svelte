// @ts-ignore
import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";
import {UserRoleEnum} from "$lib/enum/user-role.enum";

@Entity('user')// @ts-ignore
export class UserEntity{

    @PrimaryGeneratedColumn()
    id: string;

    @Column({
        unique: true,
        type: "varchar"
    })
    email: string;

    @Column({
        unique: true,
        type: "varchar"
    })
    username: string;

    @Column({
        type: "varchar"
    })
    password: string;

    @Column({
        type: "varchar"
    })
    salt: string;

    @Column({
        type: 'enum',
        enum: UserRoleEnum,
        default: UserRoleEnum.CLIENT
    })
    role: string;
}
