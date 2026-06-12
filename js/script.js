const products = [

    {
        id: 1,
        name: "Notebook Gamer",
        price: 4500,
        image: "https://t2.tudocdn.net/725263?w=646&h=284"
    },

    {
        id: 2,
        name: "Monitor 27",
        price: 1200,
        image: "https://fujiokadistribuidor.vteximg.com.br/arquivos/ids/288203"
    },

    {
        id: 3,
        name: "Teclado Mecânico",
        price: 350,
        image: "data:image/jpeg;base64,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Y3CW0i/C2MopJcTNOKtPqW8bma1AoCsO3TN2UgWDAneVnJOLS6FcjjoaXRmuW5oqUlQo9wADZSZfXHqXc4dSvj8WKjhgGACjkEE+kRtvHYGVk02q/dmVlKLcafP7M6IztbW01PdpNpOqN2TeO72s5+HxgWr1lmsTV2ANxqKEXHdwZeO+6Kpx1yb8PuXMXnCsjKFe5UgXU8kWl1dl1KCdqiqcWqmmb3tfUAbkdm3Al5PVw6l8auC82bZpmSVNAQFdJubggeqw7/fGK4zTo2xJxmmSYLNqaUQhViQqi+k7WFjM9MuhnokVcpxq0nu41Cy7AHexbY245980yJuvBI0yJuvBHXyLFLUzTCMtwPlFAWP+Mp7+ZVbJ2USaTs9TzIqIAgH4LN8lo1MRUZsPSZixJJprc+ZNuZBJUPRygP8AutH4a/xAtfrML0eoHjC0fhr/ABBLpbBuj1Ac4Wj8Nf4gKmzI6OUPstH4a/xAtGp6PYe9vktG/wDhr/Ekhmfo3Q+y0fhrBA+jdD7LR+GsAfRuh9lo/DWAZHRyh9ko/wDIv8SHY2B6N0PslH4a/wAQgY+jdD7LR+GskD6N0PstH4awB9GqH2Wj8JYBhOj2HPGFo/DX+IK0ZPRzDjnC0e7+7X+JG5DTW4Xo5hzuMJR+Gv8AEE0zDdHsONvktH4a+7wgjdG30aofZKPw1/iCdLNfo7hzt8lo9/8Adr3fhLJkc6Mno1h/slH4a/xFk0wejmH2/stHf/dLBZcDDdG8OOcLR+Gv8SUTxMr0aw5F/klH4a/xIsGE6O4c8YWj8Jf4ksFnLshoJXpsMNSVg6kEUluCCLEbbGQD6DIIEAQDg4ij6Vj5n95BarNalHaLJcWa0qFpAatitQv/AK8pISpmyUdosjSRtQ7V/dFkUSaJIoaIFDRAo2Wl5frKthGGp+UlMGNEkgaIAK90EWR0MPb9IIbo3qUL/mJFkXsKVHa0WHI1qYe5/wBeMC7olFHaSNW5ElDe/v8A8pNC+JI9HaTQjI0GH3EF0KlC8LZllxMpR2tIoijWlh7SSWSUqHpFPmP3kEHfkECAIBRqUrsfeYJMGiPCCDC0PKCXxMdRvxANmoeUACgLcQQYWh5SCQaHlJCMtR8oIMih5CQDAoeXjHMBqHlJYM9RtxAMLQ8pCBg0N+JJHMy1DygkLRFuIIMCh5QAaHlAZnqB4QSDQHhAAowAaMACiLcQAtGAZWluPeIBegCAIBoVgGNEAaIA0QBogDTAGiANEAaYA0QBogDRAGiANEAaIA0QBogDRAGiANEAaIA0QBogDRAGiAZ0wDeAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgCAIAgH//Z"
    },

    {
        id: 4,
        name: "Mouse Gamer",
        price: 180,
        image: "data:image/jpeg;base64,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"
    }

];

let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

let discount = 0;

const productsContainer =
    document.getElementById(
        "products"
    );

const cartItems =
    document.getElementById(
        "cartItems"
    );

const cartCount =
    document.getElementById(
        "cartCount"
    );

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}

function renderProducts() {

    productsContainer.innerHTML = "";

    products.forEach(product => {

        const card =
            document.createElement("div");

        card.classList.add(
            "product"
        );

        card.innerHTML = `

<img src="${product.image}">

<div class="product-content">

<h3>${product.name}</h3>

<p>
R$ ${product.price.toFixed(2)}
</p>

<button onclick="addToCart(${product.id})">

Adicionar

</button>

</div>

`;

        productsContainer.appendChild(card);

    });

}

function addToCart(id) {

    const product =
        products.find(
            p => p.id === id
        );

    const existing =
        cart.find(
            item => item.id === id
        );

    if (existing) {

        existing.qty++;

    } else {

        cart.push({

            ...product,
            qty: 1

        });

    }

    saveCart();

    renderCart();

}

function renderCart() {

    cartItems.innerHTML = "";

    let subtotal = 0;

    cart.forEach(item => {

        subtotal +=
            item.price * item.qty;

        const div =
            document.createElement("div");

        div.classList.add(
            "cart-item"
        );

        div.innerHTML = `

<h4>
${item.name}
</h4>

<p>
R$ ${item.price}
</p>

<div class="qty-controls">

<button
onclick="changeQty(${item.id},-1)">
-
</button>

<span>
${item.qty}
</span>

<button
onclick="changeQty(${item.id},1)">
+
</button>

</div>

`;

        cartItems.appendChild(div);

    });

    cartCount.textContent =
        cart.reduce(
            (sum, item) =>
                sum + item.qty,
            0
        );

    const shipping =
        subtotal > 1000
            ? 0
            : 30;

    document.getElementById(
        "subtotal"
    ).textContent =
        `R$ ${subtotal.toFixed(2)}`;

    document.getElementById(
        "shipping"
    ).textContent =
        `R$ ${shipping.toFixed(2)}`;

    document.getElementById(
        "discount"
    ).textContent =
        `R$ ${discount.toFixed(2)}`;

    document.getElementById(
        "total"
    ).textContent =
        `R$ ${(subtotal + shipping - discount)
            .toFixed(2)}`;

}

function changeQty(id, value) {

    const item =
        cart.find(
            i => i.id === id
        );

    item.qty += value;

    if (item.qty <= 0) {

        cart =
            cart.filter(
                i => i.id !== id
            );

    }

    saveCart();

    renderCart();

}

document
    .getElementById(
        "applyCoupon"
    )
    .addEventListener(
        "click",
        () => {

            const code =
                document
                    .getElementById(
                        "couponInput"
                    )
                    .value
                    .trim()
                    .toUpperCase();

            if (code === "TECH10") {

                discount = 10;

                alert(
                    "Cupom aplicado!"
                );

            } else {

                alert(
                    "Cupom inválido!"
                );

            }

            renderCart();

        }
    );

renderProducts();
renderCart();