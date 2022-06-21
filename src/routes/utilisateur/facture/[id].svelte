<script context="module" lang="ts">
    import type {Load} from "@sveltejs/kit";
    import {RedirectResponse} from "../../../lib/response/redirect.response";

    export const load: Load = async ({params, fetch, session}) => {
        const {id} = params;
        if (!session) {
            return new RedirectResponse(302, 'Found', '/utilisateur/connexion');
        }
        const res = await fetch('/api/user/invoice/' + id);
        const json = await res.json();
        return {
            props: {
                invoice: json.body
            }
        };
    }
</script>
<script lang="ts">
    export let invoice;


    const getTotal = () => {
        let total = 0;
        for (const article of invoice.invoiceArticle){
            total += article.price;
        }
        return total;
    }

    const onDownload = async () => {
        var element = document.getElementById('invoice-box');
        var opt = {
            margin:       1,
            filename:     'myfile.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2 },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };


        const pdf = html2pdf().set(opt).from(element)
        console.log(pdf)

    }
</script>
<body>
<div class="invoice-box" id="invoice-box">
    <table>
        <tr class="top">
            <td colspan="2">
                <table>
                    <tr>
                        <td class="title">
                            <img src="/logo/logo_HiroTeam.png" alt="logo" style="width: 100%; max-width: 150px"/>
                            <img src="/logo/download.svg" alt="download" height="35px" style="margin-bottom: -8px" class="download" on:click={onDownload}>
                        </td>

                        <td>
                            Date: {new Date(invoice.createdAt).toLocaleDateString('en-GB')} <br><br>
                            Identifiant commande:<br/>
                            {invoice.id}<br><br>

                        </td>
                    </tr>
                </table>
            </td>
        </tr>

        <tr class="information">
            <td colspan="2">
                <table>
                    <tr>
                        <td>
                            HiroTeam<br/>
                            Rue des Wallons 59<br/>
                            4000 Liège
                        </td>
                        <td>
                            {invoice.user.firstName} {invoice.user.name}<br/>
                            {invoice.user.email} <br>
                            {invoice.user.address}<br>
                            {invoice.user.postalCode} {invoice.user.city}<br>
                            {invoice.user.country}<br>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>

        <tr class="heading">
            <td>Méthode de paiment</td>

            <td></td>
        </tr>

        <tr class="details">
            <td>Paypal</td>

        </tr>

        <tr class="heading">
            <td>Article(s)</td>
            <td>Prix</td>
        </tr>
        {#each invoice.invoiceArticle as article}
            <tr class="item">
                <td>{article.article.name} x {article.quantity}</td>
                <td>{article.price/100}€</td>
            </tr>
        {/each}
        <tr class="total">
            <td></td>
            <td>Total: {getTotal() / 100}€</td>
        </tr>
    </table>
</div>
</body>
<style lang="scss">
    body {
        font-family: 'Helvetica Neue', 'Helvetica', Helvetica, Arial, sans-serif;
        text-align: center;
        color: #777;
    }

    body h1 {
        font-weight: 300;
        margin-bottom: 0px;
        padding-bottom: 0px;
        color: #000;
    }

    body h3 {
        font-weight: 300;
        margin-top: 10px;
        margin-bottom: 20px;
        font-style: italic;
        color: #555;
    }

    body a {
        color: #06f;
    }

    .invoice-box {
        max-width: 800px;
        aspect-ratio: 1/1.4142;
        margin: auto;
        padding: 30px;
        border: 1px solid #eee;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);
        font-size: 16px;
        line-height: 24px;
        font-family: 'Helvetica Neue', 'Helvetica', Helvetica, Arial, sans-serif;
        color: #555;
    }

    .invoice-box table {
        width: 100%;
        line-height: inherit;
        text-align: left;
        border-collapse: collapse;
    }

    .invoice-box table td {
        padding: 5px;
        vertical-align: top;
    }

    .invoice-box table tr td:nth-child(2) {
        text-align: right;
    }

    .invoice-box table tr.top table td {
        padding-bottom: 20px;
    }

    .invoice-box table tr.top table td.title {
        font-size: 45px;
        line-height: 45px;
        color: #333;
    }

    .invoice-box table tr.information table td {
        padding-bottom: 40px;
    }

    .invoice-box table tr.heading td {
        background: #eee;
        border-bottom: 1px solid #ddd;
        font-weight: bold;
    }

    .invoice-box table tr.details td {
        padding-bottom: 20px;
    }

    .invoice-box table tr.item td {
        border-bottom: 1px solid #eee;
    }

    .invoice-box table tr.item.last td {
        border-bottom: none;
    }

    .invoice-box table tr.total td:nth-child(2) {
        border-top: 2px solid #eee;
        font-weight: bold;
    }

    @media only screen and (max-width: 600px) {
        .invoice-box table tr.top table td {
            width: 100%;
            display: block;
            text-align: center;
        }

        .invoice-box table tr.information table td {
            width: 100%;
            display: block;
            text-align: center;
        }
    }
    .download{
      cursor: pointer;
    }
</style>
