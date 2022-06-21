<script context="module" lang="ts">
    import type {Load} from '@sveltejs/kit';
    import {RedirectResponse} from "../../lib/response/redirect.response";

    export const load: Load = async ({session, fetch}) => {
        if (!session) {
            return new RedirectResponse(302, 'Found', '/utilisateur/connexion');
        }
        const res = await fetch('/api/user');
        const json = await res.json();

        return {
            props: {
                user: json.body
            }
        }
    };
</script>

<script lang="ts">
    import SubNav from '../_sub-navbar.component.svelte';
    import {formToObject} from "../../lib/utils/form.util";
    import {UpdateCredentialDto} from "../../lib/dto/update-credential.dto";

    export let subNav;
    export let user;
    let successMessage: string;

    export const onUpdateCredential = async (e) => {
        successMessage = '';
        const formData = new FormData(e.target);
        const data = formToObject(formData);
        const updateCredentialDto = new UpdateCredentialDto(data);
        for(const [key, value] of Object.entries(updateCredentialDto)){
            if (user[key] === value || (value === '' && user[key] === null)){
                delete updateCredentialDto[key];
            }
        }
        if (Object.keys(updateCredentialDto).length === 0) return;
        await fetch('/api/user', {
            method: 'PATCH',
            body: JSON.stringify(updateCredentialDto)
        });
        successMessage = 'Adresse de facturation modifié avec succés'
    }
</script>
<div class="container">
    <SubNav title="Mon profil" bind:resetNavigation={subNav} subTitle="true"/>
    <div class="in-container">
        <br>
        <h2>Mon profil</h2>
        <hr>
        <form>
            <ul class="form-control">
                <label for="username" class="bold">Nom d'utilisateur</label>
                <input type="text" name="username" id="username" placeholder="Entrer l'email/nom d'utilisateur"
                       value="{user.username}" disabled>
            </ul>

            <ul class="form-control">
                <label for="email" class="bold">Email</label>
                <input type="text" name="email" id="email" placeholder="Entrer l'email/nom d'utilisateur"
                       value="{user.email}" disabled>
            </ul>
        </form>
        <br>
        <h2>Mot de passe</h2>
        <hr>
        <form>
            <ul class="form-control">
                <label for="oldPassword" class="bold">Ancien mot de passe</label>
                <input type="password" name="oldPassword" id="oldPassword" placeholder="Entrer l'ancien mot de passe">
            </ul>
            <ul class="form-control">
                <label for="password" class="bold">Nouveau mot de passe</label>
                <input type="password" name="password" id="password" placeholder="Entrer le nouveau mot de passe">
            </ul>
            <ul class="form-control">
                <label for="password" class="bold">Répéter le nouveau mot de passe</label>
                <input type="password" name="password" id="password" placeholder="Répéter le nouveau mot de passe">
            </ul>
            <button type="submit" class="submit-button">
                <h2 class="text-white">
                    Changer le mot de passe
                </h2>
            </button>
        </form>
        <br>
        <br>
        <h2>Adresse de facturation</h2>
        <hr>
        <form class="credential-form" on:submit|preventDefault={onUpdateCredential}>
            <div class="container-form-1">
                <ul class="form-control">
                    <label for="name" class="bold">Nom</label>
                    <input type="text" name="name" id="name" placeholder="Entrer votre nom" value="{user.name}">
                </ul>

                <ul class="form-control">
                    <label for="firstName" class="bold">Prénom</label>
                    <input type="text" name="firstName" id="firstName" placeholder="Entrer votre prénom"
                           value="{user.firstName}">
                </ul>
            </div>
            <ul class="form-control address-form-control">
                <label for="address" class="bold">Adresse</label>
                <input type="text" name="address" id="address" placeholder="Entrer votre adresse"
                       value="{user.address}">
            </ul>
            <div class="container-form-3">
                <ul class="form-control">
                    <label for="city" class="bold">Ville</label>
                    <input type="text" name="city" id="city" placeholder="Entrer votre ville" value="{user.city}">
                </ul>

                <ul class="form-control">
                    <label for="postalCode" class="bold">Code postal</label>
                    <input type="text" name="postalCode" id="postalCode" placeholder="Entrer votre code postal"
                           value="{user.postalCode}">
                </ul>

                <ul class="form-control">
                    <label for="country" class="bold">Pays</label>
                    <input type="text" name="country" id="country" placeholder="Entrer votre pays"
                           value="{user.country}">
                </ul>
            </div>
            <button type="submit" class="submit-button">
                <h2 class="text-white">
                    Modifier
                </h2>
            </button>
        </form>
        <br>
    </div>
    {#if successMessage}
        <div class="successContainer text-white">
            <p>
                {successMessage}
            </p>
        </div>
    {/if}
</div>

<style lang="scss">
  .container {
    font-family: "SourceSansPro";
    background: url("/image/background/dark_bg_pattern.png");
    background-size: 150px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    margin: 0;
    box-shadow: 5px 5px 5px 0 rgba(0, 0, 0, 0.75);

    .in-container {
      width: 40vw;
      margin: 20px 0;
      background-color: white;
      height: 100%;
      padding: 25px;
      z-index: 2;
      h2 {
        margin: 0;
        padding: 0;
        font-family: "InterBold";
      }

      hr {
        margin: 0;
        border-bottom: black solid 1px;
      }

      .form-control {
        display: flex;
        flex-direction: column;
        padding: 0;

        label {
          margin-bottom: 5px;
        }

        input {
          height: 30px;
          border-radius: 5px;
          border: solid 1px maroon;
          padding: 5px 10px;
        }

        input:focus {
          outline: none !important;
        }
      }

      .form-control-checkbox {
        padding-left: 0;
        display: flex;
        align-items: center;

        input {
          margin-top: 5px;
        }

      }

      .submit-button {
        width: 100%;
        height: 40px;
        background-color: #B31C23;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        border: unset;

        p {
          text-align: center;
        }
      }

      .submit-button:hover {
        box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
      }

      .credential-form {
        .container-form-1{
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .container-form-3{
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
        }
        .address-form-control{
          margin: 0;
        }
      }
    }
    .successContainer{
      width: 40vw;
      background-color: green;
      border-radius: 5px;
      padding-bottom: 20px;
      padding-top: 20px;
      padding-right: 50px;
      margin-top: -20px;
      margin-bottom: 20px;
      z-index: 0;
      animation: translateDown 0.5s;
      p {
        padding-right: 25px;
        padding-left: 25px;
        margin: 0;
      }
    }
  }
</style>
