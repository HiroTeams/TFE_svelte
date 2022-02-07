<script>
    import SubNav from '$lib/component/sub-navbar.component.svelte';
</script>
<SubNav/>
<div class="container">
    <div class="form">
        <div class="form-header text-white">
            <h2 style="margin: 0">Connecte toi !</h2>
            <p >Tu es nouveau ? <a href="/utilisateur/inscription">Inscris-toi ici.</a></p>
        </div>
        <div class="form-body">
            <form>
                <ul class="form-control">
                    <label for="email" class="bold">Email/nom d'utilisateur</label>
                    <input type="text" name="email" id="email" placeholder="Entrez votre email/nom d'utilisateur">
                </ul>
                <ul class="form-control">
                    <label for="password" class="bold">Mot de passe</label>
                    <input type="password" name="password" id="password" placeholder="Entrez mot de passer">
                </ul>
                <p class="font-14">
                    Mot de passe oublié ? Clique ici.
                </p>
                <div class="submit-button">
                    <p class="text-white">
                        Connexion
                    </p>
                </div>
            </form>
        </div>
    </div>
</div>

<style lang="scss">
  .font-14{
    font-size: 14px;
  }
  .bold{
    font-weight: bold;
  }
  .text-white{
    color: white;
  }
  .container {
    height: 80vh;
    background-color: #5C0009;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0;
    box-shadow: 5px 5px 5px 0 rgba(0, 0, 0, 0.75);

    .form {
      width: 500px;
      background-color: white;
      border-radius: 5px;
      padding-bottom: 20px;
      .form-header {
        padding-right: 25px;
        padding-left: 25px;
        padding-top: 20px;

        border-bottom: solid 1px black;
        background-image: linear-gradient(to top, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url("/image/background/red_cube.jpeg");
      }

      .form-body {
        padding-right: 25px;
        padding-left: 25px;

        .form-control {
          display: flex;
          flex-direction: column;
          padding: 0;
          label{
            margin-bottom: 5px;
          }
          input{
            height: 30px;
            border-radius: 0;
            border: solid 1px black;;
          }
        }
        .submit-button{
          width: 100%;
          height: 40px;
          background-color: green;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          p{
            text-align: center;
          }
        }
      }
    }
  }
</style>