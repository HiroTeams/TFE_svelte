export class ErrorResponse{
    public body: object;
    constructor(
        public status: number,
        error: string,
        ...message: Array<string>
    ) {
        this.body = {status, error, message};
    }
}
