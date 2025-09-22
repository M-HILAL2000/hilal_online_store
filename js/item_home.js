fetch('products.json')
.then(response => response.json())
.then(data => {

    const cart = JSON.parse(localStorage.getItem('cart')) || []

    const swiper_item_sale = document.getElementById('swiper_items_sale');

    data.forEach(product => {
        
        if (product.old_price) {

          const isInCart = cart.some(cartItem => cartItem.id === product.id)

     const percent_desc = Math.floor((product.old_price - product.price) / product.old_price * 100);

     swiper_item_sale.innerHTML += `

    <div class="swiper-slide product">

        <span class="sale_present">%${percent_desc}</span>

        <div class="img_product">
          <a href="#"><img src="${product.img}" alt=""></a>
        </div>

        <div class="stars">
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="far fa-star"></i>
        </div>

        <p class="name_product"><a href="#">${product.name}</a></p>
        
        <div class="price">
          <p><span>Price: $${product.price}</span></p>
          <p class="old_price">$${product.old_price}</p>
        </div>

        <div class="icons">
          <span class="btn_add_cart ${isInCart ? 'active' : ''}" data-id="${product.id}">
            <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item In Cart' : 'Add To Cart'}
          </span>
          <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
        </div>

      </div>
            `;
        }
    });

    // ########################################### Electronics

    const swiper_item_electronics = document.getElementById('swiper_items_electronics');
    data.forEach(product => {
        
        if (product.catetory === "electronics") {
          const isInCart = cart.some(cartItem => cartItem.id === product.id)

          const old_price_paragaraph = product.old_price ? `<p class="old_price">$${product.old_price}</p>` : "";
          const percent_disc_div = product.old_price ? ` <span class="sale_present">%${Math.floor((product.old_price - product.price) / product.old_price * 100)}</span>` : "";

        swiper_item_electronics.innerHTML += `

    <div class="swiper-slide product">
            ${percent_disc_div}
        <div class="img_product">
          <a href="#"><img src="${product.img}" alt=""></a>
        </div>

        <div class="stars">
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="far fa-star"></i>
        </div>

        <p class="name_product"><a href="#">${product.name}</a></p>
        
        <div class="price">
          <p><span>Price: $${product.price}</span></p>
          ${old_price_paragaraph}
        </div>

        <div class="icons">
          <span class="btn_add_cart ${isInCart ? 'active' : ''}" data-id="${product.id}">
            <i class="fa-solid fa-cart-shopping"></i>  ${isInCart ? 'Item In Cart' : 'Add To Cart'}
          </span>
          <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
        </div>

      </div>
            `;
        }
    });

    // ########################################### Appliances
    const swiper_items_appliances = document.getElementById('swiper_items_appliances');
    data.forEach(product => {
        
        if (product.catetory === "appliances") {
          const isInCart = cart.some(cartItem => cartItem.id === product.id)

          const old_price_paragaraph = product.old_price ? `<p class="old_price">$${product.old_price}</p>` : "";
          const percent_disc_div = product.old_price ? ` <span class="sale_present">%${Math.floor((product.old_price - product.price) / product.old_price * 100)}</span>` : "";



          swiper_items_appliances.innerHTML += `

    <div class="swiper-slide product">
           ${percent_disc_div}
        <div class="img_product">
          <a href="#"><img src="${product.img}" alt=""></a>
        </div>

        <div class="stars">
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="far fa-star"></i>
        </div>

        <p class="name_product"><a href="#">${product.name}</a></p>
        
        <div class="price">
          <p><span>Price: $${product.price}</span></p>
          ${old_price_paragaraph}
        </div>

        <div class="icons">
          <span class="btn_add_cart ${isInCart ? 'active' : ''}" data-id="${product.id}">
            <i class="fa-solid fa-cart-shopping"></i>  ${isInCart ? 'Item In Cart' : 'Add To Cart'}
          </span>
          <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
        </div>

      </div>
            `;
        }
    });

    // ################################### mobiles
    const swiper_items_mobiles = document.getElementById('swiper_items_mobiles');

    data.forEach(product => {
        
        if (product.catetory === "mobiles") {
          const isInCart = cart.some(cartItem => cartItem.id === product.id)

          const old_price_paragaraph = product.old_price ? `<p class="old_price">$${product.old_price}</p>` : "";
          const percent_disc_div = product.old_price ? ` <span class="sale_present">%${Math.floor((product.old_price - product.price) / product.old_price * 100)}</span>` : "";


          swiper_items_mobiles.innerHTML += `

    <div class="swiper-slide product">
          ${percent_disc_div}
        <div class="img_product">
          <a href="#"><img src="${product.img}" alt=""></a>
        </div>

        <div class="stars">
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="filled fas fa-star"></i>
           <i class="far fa-star"></i>
        </div>

        <p class="name_product"><a href="#">${product.name}</a></p>
        
        <div class="price">
          <p><span>Price: $${product.price}</span></p>
          ${old_price_paragaraph}
        </div>

        <div class="icons">
          <span class="btn_add_cart ${isInCart ? 'active' : ''}" data-id="${product.id}">
            <i class="fa-solid fa-cart-shopping"></i>  ${isInCart ? 'Item In Cart' : 'Add To Cart'}
          </span>
          <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
        </div>

      </div>
            `;
        }
    });

});