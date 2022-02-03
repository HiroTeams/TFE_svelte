<div class="footer-body">
    <div class="row">
        <div class="col-4">
            <img src="/image/" alt="">
        </div>
        <div class="col-4">
            2
        </div>
        <div class="col-4">
            3
        </div>
    </div>
</div>

<style lang="scss">
  .footer-body {
    background-color: #B31C23;
  }

  .row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: minmax(100px, auto);

    .col-4 {
      
    }
  }
</style>