<script lang="ts" context="module">
    import {RedirectResponse} from "../../lib/response/redirect.response";
    import type {Load} from "@sveltejs/kit";

    export const load: Load = ({session}) => {
        if (session) {
            return new RedirectResponse(302, 'Found', '/');
        }
        return {
            props: {}
        }
    }
</script>
<script lang="ts">
    import SubNav from '../_sub-navbar.component.svelte';
    import {isValidForm} from "../../lib/utils/dto-validation.util";
    import {RegisterDto} from "../../lib/dto/register.dto";
    import {goto} from '$app/navigation';
    import {formToObject} from "../../lib/utils/form.util";

    export let errorsMessages: Array<string> = [];

    export const onRegister = async (e) => {
        errorsMessages = [];
        const formData = new FormData(e.target);
        const data = formToObject(formData);
        for (const key of Object.keys(data)){
            document.getElementById(key).classList.remove('border-red');
        }
        const errors = await isValidForm(new RegisterDto(data));
        if (errors.length !== 0) {
            for (const id of errors) {
                document.getElementById(id).classList.add('shake', 'border-red');
                setTimeout(() => {
                    document.getElementById(id).classList.remove('shake');
                }, 350)
            }
            return;
        }
        const submit = await fetch('/api/user/register', {
            method: 'post',
            body: JSON.stringify(data)
        });
        const res = await submit.json();
        if (res.status === 201) {
            goto('/utilisateur/connexion?register=true&username=' + data['username']);
        } else {
            errorsMessages = res.message;
        }
    }
</script>
<SubNav title="Inscription"/>
<div class="container">
    <div class="form">
        <div class="form-header text-white">
            <h2 style="margin: 0;">Créer ton compte !</h2>
            <p class="text-light">Tu as déjà un compte ? <a href="/utilisateur/connexion" class="text-light">Connecte-toi
                ici.</a></p>
        </div>
        <div class="form-body">
            <form on:submit|preventDefault={onRegister}>
                <ul class="form-control">
                    <label for="email" class="bold">Adresse email</label>
                    <input type="text" name="email" id="email" placeholder="Entrer l'email">
                </ul>
                <ul class="form-control">
                    <label for="email" class="bold">Nom d'utilisateur</label>
                    <input type="text" name="username" id="username" placeholder="Entrer le nom d'utilisateur">
                </ul>
                <ul class="form-control">
                    <label for="password" class="bold">Mot de passe</label>
                    <input type="password" name="password" id="password" placeholder="Entrer le mot de passer">
                </ul>
                <ul class="form-control">
                    <label for="confirmPassword" class="bold">Confirmation du mot de passe</label>
                    <input type="password" name="confirmPassword" id="confirmPassword"
                           placeholder="Entrer de nouveau le mot de passer">
                </ul>

                <button type="submit" class="submit-button">
                    <h2 class="text-white">
                        Inscription
                    </h2>
                </button>
            </form>
        </div>
    </div>
    {#if errorsMessages.length !== 0}
        <div class="errorContainer text-white">
            <p>
                {#each errorsMessages as error}
                    {error} <br>
                {/each}
            </p>
        </div>
    {/if}
</div>

<style lang="scss">


  h2 {
    font-family: "SyperMercadoOne" !important;
  }

  .bold {
    font-weight: bold;
  }

  .text-white {
    color: white;
  }

  .text-light {
    color: #f8f9fa;
  }


  .container {
    padding-top: 50px;
    padding-bottom: 50px;
    font-family: "SourceSansPro";
    background: url("/image/background/dark_bg_pattern.png");
    background-size: 150px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    margin: 0;
    box-shadow: 5px 5px 5px 0 rgba(0, 0, 0, 0.75);

    .form {
      z-index: 1;
      width: 40vw;
      background-color: white;
      border-radius: 5px;
      padding-bottom: 20px;
      box-shadow: 5px 5px 15px 5px rgba(0, 0, 0, 0.4);
      margin: 0;

      .form-header {
        margin: 0;
        border-radius: 5px 5px 0 0;
        padding-right: 25px;
        padding-left: 25px;
        padding-top: 20px;
        border-bottom: solid 1px black;
        background-image: linear-gradient(to top, rgba(92, 0, 9, 0.2), rgba(92, 0, 9, 0.2)), url("/image/background/red_cube.jpeg");

        p {
          margin-top: 5px;
        }
      }

      .form-body {
        padding-top: 15px;
        padding-right: 25px;
        padding-left: 25px;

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

        .submit-button {
          margin-top: 25px;
          width: 100%;
          height: 40px;
          background-color: #B31C23;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: unset;
        }

        .submit-button:hover {
          box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
        }
      }
    }
  }

  .errorContainer {
    width: 40vw;
    background-color: red;
    border-radius: 5px;
    padding-bottom: 20px;
    padding-top: 20px;
    margin-top: -5px;
    z-index: 0;
    animation: translateDown 0.5s;

    p {
      padding-right: 25px;
      padding-left: 25px;
      margin: 0;
    }
  }


</style>
