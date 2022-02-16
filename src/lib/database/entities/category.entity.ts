import {Column, Entity, OneToMany, PrimaryGeneratedColumn} from "typeorm";
import {ArticleEntity} from "$lib/database/entities/article.entity";

@Entity('category')
export class CategoryEntity {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: 'varchar'
    })
    name: string;

    @OneToMany(
        type => ArticleEntity,
        (article) => article.category,
        {
            nullable: true,
            cascade: ["remove"],
            onDelete: 'CASCADE',
            eager: true,
        }
    )
    articles: ArticleEntity[];
}
