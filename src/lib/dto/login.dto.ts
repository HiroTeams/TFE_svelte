import {IsNotEmpty} from "class-validator";

export class LoginDto{
    constructor(object: object) {
        for (const [key, value] of Object.entries(object)) {
            this[key] = value;
        }
    }
    @IsNotEmpty()
    email: string;

    @IsNotEmpty()
    password: string;
}
