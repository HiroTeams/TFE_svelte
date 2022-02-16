// @ts-ignore
import {Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn} from "typeorm";
import {UserRoleEnum} from "$lib/enum/user-role.enum";
import {ArticleEntity} from "$lib/database/entities/article.entity";
import {CategoryEntity} from "$lib/database/entities/category.entity";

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

    @OneToMany(
        type => ArticleEntity,
        (article) => article.user,
        {
            nullable: true,
            cascade: ["remove"],
            onDelete: 'CASCADE',
            eager: true,
        }
    )
    articles: ArticleEntity[];
}
