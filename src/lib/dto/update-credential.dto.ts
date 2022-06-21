import {BaseDtoAbstact} from "$lib/dto/base-dto.abstact";
import {IsOptional} from "class-validator";

export class UpdateCredentialDto extends BaseDtoAbstact{
    @IsOptional()
    name: string;

    @IsOptional()
    firstName: string;

    @IsOptional()
    address: string;

    @IsOptional()
    city: string;

    @IsOptional()
    postalCode: string;

    @IsOptional()
    country: string;
}
