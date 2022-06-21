// @ts-ignore
import type {RequestHandler} from "@sveltejs/kit";
import {ErrorResponse} from "$lib/response/error.response";
import {prisma} from "$lib/database";
import {SuccessResponse} from "$lib/response/success.response";
import * as paypal from "paypal-node-sdk";
// @ts-ignore
export const get: RequestHandler = async ({locals, url }) => {
    const origin = url.origin;
    if (Object.keys(locals).length === 0) return new ErrorResponse(401, 'Unauthorized');
    // @ts-ignore
    const user = await prisma.user.findFirst({where: {id: locals.id}, select: {
        address: true,
        city: true,
        country: true,
        firstName: true,
        name: true,
        postalCode: true,
        caddy: {
            select: {
                quantity: true,
                article: {
                    select: {
                        name: true,
                        price: true,
                        id: true
                    }
                }
            }
        }
    }});
    const notEmptyField = ['address', 'city', 'country', 'firstName', 'name', 'postalCode'];
    let isValid = true;
    for (const [key, value] of Object.entries(user)){
        if (notEmptyField.indexOf(key) !== -1){
            if (value === null || value === ''){
                isValid = false;
                break;
            }
        }
    }
    if (!isValid) return new ErrorResponse(400, 'Bad Request', 'Complétez votre adresse de facturation dans votre profil');


    paypal.configure({
        'mode': 'sandbox', //sandbox or live
        'client_id': 'AaJccS4Zksz4VhCrixdqY3YmS5qankZu6xV-SIKRQDUwS4ztYlU_1a78w-K46IyUIdnsmhZBrgkx9LSR',
        'client_secret': 'EH3tRtusUHGmJDfRBcRKDYQ2gKigcKiggHBK8pf1dO4fjpAoGHz_9SOZHDbVhAJ3EO_mEjCwx3qjcuNY'
    });

    const items = [];
    const invoiceArticle = [];
    let totalPrice = 0;
    for (const {quantity, article} of user.caddy){
        invoiceArticle.push({
            articleId: article.id,
            quantity,
            price : article.price
        });
        items.push({
            name: article.name,
            sku: article.id,
            price: ((article.price)/100).toFixed(2).toString(),
            currency: 'EUR',
            quantity: quantity
        });
        totalPrice += quantity*article.price;
    }
    // @ts-ignore
    totalPrice = (totalPrice/100).toFixed(2).toString();
    const newPayment = {
        "intent": "sale",
        "payer": {
            "payment_method": "paypal"
        },
        "redirect_urls": {
            "return_url": origin + '/api/order/payment/success',
            "cancel_url": origin + '/api/order/payment/cancel'
        },
        "transactions": [{
            "item_list": {
                "items": items
            },
            "amount": {
                "currency": "EUR",
                "total": totalPrice
            },
            "description": "Paiement chez HiroTeam !"
        }]
    };
    const paymentRes = await new Promise((resolve => {
        paypal.payment.create(newPayment, async function (error, payment){
            if (error) {
                throw error;
            } else {
                for(const l in payment.links){
                    if (payment.links[l].rel === 'approval_url'){
                        resolve({href: payment.links[l].href, paymentId: payment.id});
                    }
                }
            }
        });
    }));
    invoiceArticle.map((article) => {
        // @ts-ignore
        article.invoiceId = paymentRes.paymentId;
    })
    await prisma.invoice.create({
        data: {
            // @ts-ignore
            id: paymentRes.paymentId,
            // @ts-ignore
            userId: locals.id,
        }
    })
    await prisma.invoiceArticle.createMany({data: invoiceArticle});
    // @ts-ignore
    return new SuccessResponse(200, 'OK', {href: paymentRes.href});

}


