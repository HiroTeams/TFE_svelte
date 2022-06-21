<div class="footer-body">
    <div class="row">
        <div class="column-1">
            <img src="/logo/logo_HiroTeam_hibou.png" alt="logo hiroteam hibou">
        </div>
        <div class="column-2 text-white">
            <h3>Contact</h3>
            <hr>
            <p>
                <span class="underline bold">Discord des gérants</span> <br>
                WillyduGang#6947 <br>
                RomainSav#9558 <br><br>
                <span class="underline bold">E-mail</span>: team.hiroshima.dev@gmail.com <br>

            </p>
            <a href="https://discord.gg/WuwsuUA" target="_blank">
                <div class="btn-dark">
                    <h3 class="text-white">Notre serveur </h3>
                    <img src="/logo/discord.png" alt="discord">
                </div>
            </a>
        </div>
        <div class="column-3 text-white">
            <h3>Navigation</h3>
            <hr>
            <p>
                <a href="/" class="text-white underline-reset">Accueil</a> <br>
                <a href="/boutique" class="text-white underline-reset">Boutique</a> <br>
                <a href="https://github.com/HiroshimaTeam" class="text-white underline-reset"> Nos plugins</a> <br>
                <a href="/utilisateur/connexion" class="text-white underline-reset">Connexion</a> <br>
                <a href="/utilisateur/inscription" class="text-white underline-reset">Inscription</a> <br>
                <a href="/utilisateur/espace-vendeur" class="text-white underline-reset">Vendeur</a> <br>
            </p>
        </div>
    </div>
</div>

<style lang="scss">
  h3 {
    font-family: "InterBold" !important;
  }

  .footer-body {
    background-color: #B31C23;
  }

  .text-white {
    color: white;
    font-family: "SourceSansPro";
  }

  .underline {
    text-decoration: underline;
  }

  .underline-reset {
    text-decoration: none !important;
  }

  .bold {
    font-weight: bold;
  }

  .row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: minmax(100px, auto);
    height: 275px;
    hr {
      margin-right: 75px;
      margin-top: -15px;
    }

    .column-1 {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      img {
        height: 50%;
      }
    }

    .column-2 {
      .btn-dark {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 80%;
        background-color: #53544B;
        cursor: pointer;

        img {
          height: 50px;
        }
      }

      .btn-dark:hover {
        box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
      }

      .btn-dark:visited {
        text-decoration: none !important;
      }
    }
  }
</style>
