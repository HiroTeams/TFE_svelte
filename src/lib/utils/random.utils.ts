import { extname } from 'path';

export const editFileName = (originalFileName: string) => {
    let name = originalFileName.split(' ').join('_');
    name =  name.split('.')[0];
    const fileExtName = extname(originalFileName);
    const randomName = Date.now();
    return `${name}-${randomName}${fileExtName}`;
}
