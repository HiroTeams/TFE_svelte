<script lang="ts" context="module">
    import type {Load} from '@sveltejs/kit';
    import {RedirectResponse} from "../../lib/response/redirect.response";

    export const load: Load = ({url, session}) => {
        if(session){
            return new RedirectResponse(302, 'Found', '/');
        }
        const query = url.searchParams;
        return {
            props: {
                justRegister: query.get('register') == 'true',
                username: query.get('username') ?? ''
            }
        }
    };

</script>
<script lang="ts">
    import SubNav from '../_sub-navbar.component.svelte';
    import {isValidForm} from "$lib/utils/dto-validation.util";
    import {LoginDto} from "$lib/dto/login.dto";
    import {login} from "$lib/front-service/auth.front-service";
    import {getStores} from "$app/stores";
    import {formToObject} from "../../lib/utils/form.util";
    export let justRegister: boolean;
    export let username: string;
    export let errorsMessages = [];

    const {session} = getStores();

    export const onLogin = async (e) => {
        errorsMessages = [];
        justRegister = false;
        const formData = new FormData(e.target);
        const data = formToObject(formData);
        for (const key of Object.keys(data)){
            document.getElementById(key).classList.remove('border-red');
        }
        const permanent = data["permanent"];
        if(permanent){
            delete data["permanent"];
        }
        const errors = await isValidForm(new LoginDto(data));
        if (errors.length !== 0) {
            for (const id of errors) {
                document.getElementById(id).classList.add('shake', 'border-red');
                setTimeout(() => {
                    document.getElementById(id).classList.remove('shake');
                }, 350)
            }
            return;
        }
        const submit = await fetch('/api/user/login' + (permanent ? '?permanent=true' : ''), {
            method: 'post',
            body: JSON.stringify(data)
        });
        const res = await submit.json();
        if(res.status === 200){
            const body = res.body;
            login(body, session);
        } else {
            errorsMessages = res.message;
        }

    }
</script>
<SubNav title="Connexion"/>
<div class="container">
    <div class="form">
        <div class="form-header text-white">
            <h2 style="margin: 0;">Connecte toi !</h2>
            <p class="text-light">Tu es nouveau ? <a href="/utilisateur/inscription" class="text-light">Inscris-toi
                ici.</a></p>
        </div>
        <div class="form-body" on:submit|preventDefault={onLogin}>
            <form>
                <ul class="form-control">
                    <label for="email" class="bold">Email/nom d'utilisateur</label>
                    <input type="text" name="email" id="email" placeholder="Entrer l'email/nom d'utilisateur" value="{username}">
                </ul>
                <ul class="form-control">
                    <label for="password" class="bold">Mot de passe</label>
                    <input type="password" name="password" id="password" placeholder="Entrer le mot de passer">
                </ul>
                <ul class="form-control-checkbox">
                    <input type="checkbox" name="permanent" id="permanent">
                    <label for="permanent">Rester connecter</label>
                </ul>
                <p class="font-14">
                    Mot de passe oublié ? <a href="/" class="text-black">Clique ici</a>.
                </p>
                <button type="submit" class="submit-button">
                    <h2 class="text-white">
                        Connexion
                    </h2>
                </button>
            </form>
        </div>
    </div>
    {#if justRegister}
        <div class="successRegisterContainer text-white">
            <p>
                Tu as bien crée ton compte ! Connecte toi pour continuer.
            </p>
        </div>
    {/if}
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

  .font-14 {
    font-size: 14px;
  }

  .container {
    font-family: "SourceSansPro";
    height: 80vh;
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

      .form-header {
        border-radius: 5px 5px 0 0;
        padding-right: 25px;
        padding-left: 25px;
        padding-top: 20px;
        border-bottom: solid 1px black;
        background-image: linear-gradient(to top, rgba(92, 0, 9, 0.2), rgba(92, 0, 9, 0.2)), url("/image/background/red_cube.jpeg");

        p {
          margin-top: 2px;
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
        .form-control-checkbox{
          padding-left: 0;
          display: flex;
          align-items: center;
          input{
            margin-top: 5px;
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

          p {
            text-align: center;
          }
        }

        .submit-button:hover {
          box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
        }
      }
    }
    .successRegisterContainer{
      width: 40vw;
      background-color: green;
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
  }

</style>
