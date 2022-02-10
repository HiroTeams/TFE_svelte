import {validateOrReject, ValidationError} from "class-validator";
import {ErrorResponse} from "$lib/response/error.response";

export const isValidDto = async (dto: object): Promise<true|ErrorResponse> => {
    try {
        await validateOrReject(dto, {
            whitelist: true,
            forbidNonWhitelisted: true,
        });
        // @ts-ignore
    } catch (errors: Array<ValidationError>) {
        const messages = [];
        for (const error of errors){
            messages.push(...Object.values(error.constraints))
        }
        // @ts-ignore
        return new ErrorResponse(400, 'Bad Request', ...messages)
    }
    return true;
}

export const isValidForm = async (dto: object): Promise<Array<string>> => {
    const allErrors = [];
    try {
        await validateOrReject(dto);
        // @ts-ignore
    } catch (errors: Array<ValidationError>) {
        for (const error of errors){
            allErrors.push(error.property)
        }
    }
    return allErrors;
}
