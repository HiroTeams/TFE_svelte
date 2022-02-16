import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn
} from "typeorm";
import {CategoryEntity} from "$lib/database/entities/category.entity";
import {UserEntity} from "$lib/database/entities/user.entity";

@Entity('article')
export class ArticleEntity{
    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: "varchar"
    })
    name: string;

    @Column({
        type: "varchar"
    })
    description: string;

    @Column({
        type: "int"
    })
    price: number;

    @Column({
        type: "int"
    })
    quantity: number;

    @Column({
        type: "varchar",
    })
    image: string;

    @Column({
        type: "varchar",
        default: 'default_image.png'
    })
    file: string;

    @ManyToOne(
        type => CategoryEntity,
        (category) => category.articles,
        {
            nullable: false
        }
    )
    category: CategoryEntity;

    @ManyToOne(
        type => UserEntity,
        (user) => user.articles,
        {
            nullable: false
        }
    )
    user: UserEntity;
}
