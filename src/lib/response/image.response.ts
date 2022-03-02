export class ImageResponse{
    public headers = {
        'content-type': 'image/png'
    };
    public status: number = 200;
    public body: Buffer;
    constructor(
        image: Buffer
    ) {
        this.body = image;
    }
}