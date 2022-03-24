export const formToObject = (formData: FormData) => {
    const data = {};
    // @ts-ignore
    for (let field of formData) {
        const [key, value] = field;
        data[key] = value;
    }
    return data;
}