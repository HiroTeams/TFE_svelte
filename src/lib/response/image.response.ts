export class ImageResponse{
    public headers: object;
    public status: number = 200;
    public body: Buffer;
    constructor(
        image: Buffer,
        headers = {}
    ) {
        this.body = image;
        this.headers = {
            ...headers,
            'content-type': 'image/png'
        }
    }
}