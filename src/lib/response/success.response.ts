export class SuccessResponse{
    public body: object;
    constructor(
        public status: number,
        message: string,
        body?: object,
        public headers?: object
    ) {
        this.body = {status, message, body};
    }
}
