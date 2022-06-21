// @ts-ignore
import type {RequestHandler} from "@sveltejs/kit";
import {prisma} from "$lib/database";
import * as paypal from "paypal-node-sdk";

// @ts-ignore
export const get: RequestHandler = async ({locals, url }) => {
    const query = url.searchParams;
    const paymentId = query.get('paymentId');
    const PayerID = query.get('PayerID');
    const invoiceArticles = await prisma.invoiceArticle.findMany({where: {invoiceId: paymentId}});

    let totalPrice = 0;
    for (const article of invoiceArticles){
        totalPrice+= article.price * article.quantity;
    }
    const payment = {
        "payer_id": PayerID,
        "transactions": [{
            "amount": {
                "currency": "EUR",
                "total": (totalPrice/100).toFixed(2).toString()
            }
        }]
    }
    const res = await new Promise(resolve => {
        paypal.payment.execute(paymentId, payment, function (err, payment) {
            if (err) {
                console.error(err);
                resolve(false)
            } else {
                resolve(true);
            }
        })
    });
    const invoice = await prisma.invoice.update({where: {id: paymentId}, data: {isPay: true}});
    prisma.caddyArticle.deleteMany({where: {userId: invoice.userId}}).finally()
    for (const article of invoiceArticles){
        const dbArticle = await prisma.article.findFirst({
        where: {
            id: article.articleId
        }});
       prisma.article.update({where: {id: article.articleId}, data: {quantity: dbArticle.quantity - article.quantity}}).finally();
    }
    const origin = url.origin;
    return {
        headers: {
            location: origin + '/utilisateur/mes-achats',
        },
        status: 302
    }
}
