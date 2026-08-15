const cartBtn = document.querySelectorAll('.add-to-cart-btn');
const shoppingCart = document.querySelector('.shopping-cart');
const emptyCart = document.querySelector('.empty-cart')
const quantity = document.querySelector('.quantity')
const cartItems = document.querySelector('.cart-items');
const cartNumber = document.querySelector('.your-cart-number');
const confirmOrder = document.querySelector('.confirm-order-btn');
const overlay = document.querySelector('.overlay');
const modal = document.querySelector('.modal');
const allProducs = document.querySelector('.product-full-container');
const checkSvg = document.querySelector('.svg');
const confirmedTxt = document.querySelector('.order-confirmed-txt');
const enjoyFood = document.querySelector('.enjoy-food-txt');



cartBtn.forEach(btn =>{
    btn.addEventListener('click', ()=>{
        shoppingCart.style.display = 'block';
        emptyCart.style.display = 'none';
        btn.style.display = 'none';

        const product = btn.closest('.product');
        const name = product.querySelector('.product-name').textContent;
        const price = parseFloat(product.querySelector(".product-price").textContent.replace('$', ''));
        const productImage = product.querySelector('.product-img');
        const addQuantityContainer = product.querySelector('.add-quantity-container-before');
        addQuantityContainer.classList.add('add-quantity-container');
        const productInfo = product.querySelector('.Product-info img');
        productInfo.style.border = '2px solid var(--Red)';
        

        const quantityNumber = document.createElement('div');
        quantityNumber.innerHTML = '<span>1</span>'
        quantityNumber.classList.add('quantity-number');

        const quantityPlus = document.createElement('div');
        quantityPlus.classList.add('quantity-plus');
        quantityPlus.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="#fff" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"/></svg>';

        const quantityMinus = document.createElement('div');
        quantityMinus.classList.add('quantity-minus');
        quantityMinus.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2"><path fill="#fff" d="M0 .375h10v1.25H0V.375Z"/></svg>';

        const number = quantityNumber.querySelector('span');

        addQuantityContainer.append(quantityMinus);
        addQuantityContainer.append(quantityNumber);
        addQuantityContainer.append(quantityPlus);


        quantityPlus.addEventListener('click', ()=>{
            let count = parseInt(number.textContent);

            count++;

            number.textContent = count;


            const cartProduct = [...document.querySelectorAll('.cart-product-name')].find(item=> item.textContent === name);
            
            if(count > 10){
                count = 10;
                number.textContent = count;
            }

            if(cartProduct){
                const cartNumberInfo = cartProduct.nextElementSibling;

                const cartQuantity = cartNumberInfo.querySelector('.quantity');
                cartQuantity.textContent = `${count}x`;

                const untiPrice = cartQuantity.nextElementSibling;
                const oneProductTotalPrice = untiPrice.nextElementSibling;
                const total = count * price;
                oneProductTotalPrice.textContent = `$${total.toFixed(2)}`;

                numberUpdate();
                updateTotal();
            }
        })

        quantityMinus.addEventListener('click', ()=>{
            let count = parseInt(number.textContent);

            count--;

            number.textContent = count

            const cartProduct = [...document.querySelectorAll('.cart-product-name')].find(item=> item.textContent === name);

            if(count === 0){
                if(cartProduct){
                    const cartItem = cartProduct.closest('.cart-item');
                    cartItem.remove();
                }

                addQuantityContainer.innerHTML = '';

                addQuantityContainer.classList.remove('add-quantity-container');
                btn.style.display = 'flex';
                productInfo.style.border = 'none';


                if(cartItems.children.length === 0){
                    shoppingCart.style.display = 'none';
                    emptyCart.style.display = 'block';
                }

                numberUpdate();
                updateTotal();

                return;
            }

            if(cartProduct){
                const cartNumberInfo = cartProduct.nextElementSibling;

                const cartQuantity = cartNumberInfo.querySelector('.quantity');
                cartQuantity.textContent = `${count}x`;

                const untiPrice = cartQuantity.nextElementSibling;
                const oneProductTotalPrice = untiPrice.nextElementSibling;
                const total = count * price;
                oneProductTotalPrice.textContent = `$${total.toFixed(2)}`;

                numberUpdate();
                updateTotal();
            }
        })


        function updateTotal(){
            let total = 0;

            const prices = document.querySelectorAll('.one-product-total-price');
            prices.forEach(price=>{
                const p = parseFloat(price.textContent.replace('$', ''));
                total += p
            });

            document.querySelector('.order-total').textContent = `$${total.toFixed(2)}`
        }

        function numberUpdate(){
            let cart = 0
            
            const quantities = document.querySelectorAll('.quantity')
            quantities.forEach(quantity=>{
                const q = parseInt(quantity.textContent.replace('x', ''))
                cart += q
            })

            cartNumber.textContent = `Your Cart (${cart})`
        }
        

        const existingName = [...document.querySelectorAll('.cart-product-name')].find(item=> item.textContent === name);

    
        if(!existingName){
            // محصول جدید بساز
            const cartItem = document.createElement("div");
            cartItem.classList.add("cart-item");

            const removeAndProducts = document.createElement("div");
            removeAndProducts.classList.add('remove-and-products');
            
            const cartInfo = document.createElement('div');
            cartInfo.classList.add('cart-info');

            const numberInfo = document.createElement('div');
            numberInfo.classList.add('number-info-container');

            const cartRemove = document.createElement('div');
            cartRemove.classList.add('cart-info');

            const quantity = document.createElement("span");
            quantity.classList.add("quantity");
            quantity.textContent = '1x';

            const untiPrice = document.createElement('span')
            untiPrice.classList.add('unti-price')
            untiPrice.textContent = `@ $${price.toFixed(2)}`;

            const totalPrice = document.createElement('span');
            totalPrice.classList.add('one-product-total-price');
            totalPrice.textContent = `$${price.toFixed(2)}`;
            
            const productName = document.createElement("p");
            productName.classList.add("cart-product-name");
            productName.textContent = name;

            const removeBtn = document.createElement('button')
            removeBtn.classList.add('shopping-cart-remove-btn')
            removeBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="#CAAFA7" d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"/></svg>'

            const image = document.createElement('img');
            image.classList.add('cart-images');
            image.src = productImage.src

            removeBtn.addEventListener('click', ()=>{
                cartItem.remove()

                const addQuantity = product.querySelector('.add-quantity-container-before');
                
                addQuantity.innerHTML = '';
                addQuantity.classList.remove('add-quantity-container');

                const addBtn = product.querySelector('.add-to-cart-btn');

                addBtn.style.display = 'flex';
                productInfo.style.border = 'none';
                
                updateTotal()
                numberUpdate()

                if(cartItems.children.length === 0){
                    shoppingCart.style.display = 'none';
                    emptyCart.style.display = 'block';
                }
            });

            

            cartItems.append(cartItem);
            cartItem.append(cartInfo);
            cartInfo.append(productName);
            cartInfo.append(numberInfo);
            numberInfo.append(quantity);
            numberInfo.append(untiPrice);
            numberInfo.append(totalPrice);
            numberInfo.append(image);
            cartItem.append(cartRemove);
            cartRemove.append(removeBtn);

            updateTotal()
            numberUpdate()
        }
        



    });
});



confirmOrder.addEventListener('click', ()=>{

    overlay.classList.add('overlay2');
    modal.classList.add('modal2');
    checkSvg.classList.add('svg2');
    confirmedTxt.classList.add('order-confirmed-txt2');
    enjoyFood.classList.add('enjoy-food-txt2');

    const productName = document.querySelectorAll('.cart-product-name');


    productName.forEach(prName=>{

        const lineAndProducts = document.createElement('div')
        lineAndProducts.classList.add('line-and-products');
        
        const confirmedContainer = document.createElement('div');
        confirmedContainer.classList.add('confirmed-container');

        const confirmedLine = document.createElement('div');
        confirmedLine.classList.add('confirmed-line');

        const confirmedProducts = document.createElement('div');
        confirmedProducts.classList.add('confirmed-all-product');

        const orderInfo = document.createElement('div');
        orderInfo.classList.add('order-info');

        const imageContainer = document.createElement('div');
        imageContainer.classList.add('image-container');

        const infoContainer = document.createElement('div');
        infoContainer.classList.add('info-container');

        const numberInfo = document.createElement('div');
        numberInfo.classList.add('number-info');

        const priceContainer = document.createElement('div');
        priceContainer.classList.add('total-price-container');

        const totalContainer = document.createElement('div');
        totalContainer.classList.add('total-container');

        /* b */

        const confirmedName = document.createElement('p');
        confirmedName.classList.add('confirmed-product-name');

        confirmedName.textContent = prName.textContent

        const confirmedQuantity = document.createElement('span');
        confirmedQuantity.classList.add('confirmed-quantity');

        const shoppingCartNumbers = prName.nextElementSibling;
        const quantity = shoppingCartNumbers.querySelector('.quantity');

        confirmedQuantity.textContent = quantity.textContent

        const confirmedUntiPrice = document.createElement('span');
        confirmedUntiPrice.classList.add('confirmed-unti-price');

        const untiPrice = shoppingCartNumbers.querySelector('.unti-price');

        confirmedUntiPrice.textContent = untiPrice.textContent

        const confirmedTotalProduct = document.createElement('p');
        confirmedTotalProduct.classList.add('confirmed-total-Price');

        const totalPrice = shoppingCartNumbers.querySelector('.one-product-total-price');

        confirmedTotalProduct.textContent = totalPrice.textContent

        const confirmedImage = document.createElement('img');
        confirmedImage.classList.add('confirmed-product-img');

        const cartImages = shoppingCartNumbers.querySelector('.cart-images');

        confirmedImage.src = cartImages.src


        allProducs.append(lineAndProducts);
        lineAndProducts.append(confirmedContainer);
        confirmedContainer.append(confirmedProducts);
        confirmedContainer.append(priceContainer);
        confirmedProducts.append(orderInfo);
        orderInfo.append(imageContainer);
        orderInfo.append(infoContainer);
        infoContainer.append(confirmedName);
        infoContainer.append(numberInfo);
        numberInfo.append(confirmedQuantity);
        numberInfo.append(confirmedUntiPrice);
        priceContainer.append(confirmedTotalProduct);
        imageContainer.append(confirmedImage);
        lineAndProducts.append(confirmedLine);

    });

    const totalContainer = document.createElement('div');
    totalContainer.classList.add('confirmed-total-price-container');
    
    const orderTotalTxt = document.createElement('div')
    orderTotalTxt.classList.add('confirmed-order-total-txt');
    orderTotalTxt.innerHTML = '<p>Order Total</p>';

    const confirmedTotalPrice = document.createElement('span');
    confirmedTotalPrice.classList.add('confirmed-total-price');

    const totalPrice = document.querySelector('.order-total');

    confirmedTotalPrice.textContent = totalPrice.textContent

    const newOrderBtn = document.createElement('div');
    newOrderBtn.classList.add('new-order-btn');
    newOrderBtn.innerHTML = '<button>Start New Order</button>';

    allProducs.append(totalContainer);
    totalContainer.append(orderTotalTxt)
    totalContainer.append(confirmedTotalPrice);
    modal.append(newOrderBtn);

    newOrderBtn.addEventListener('click', ()=>{
        location.reload()
    })

});
