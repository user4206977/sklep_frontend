let products = [
    { id: 1, name: "Laptop", category: "Elektronika", price: 4500.00 },
    { id: 2, name: "Klawiatura", category: "Akcesoria", price: 250.00 },
    { id: 3, name: "Monitor", category: "Elektronika", price: 1200.00 },
    { id: 4, name: "Mysz", category: "Akcesoria", price: 80.00 }
];

const productForm = document.getElementById('productForm');
const pName = document.getElementById('pName');
const pCategory = document.getElementById('pCategory');
const pPrice = document.getElementById('pPrice');
const successAlert = document.getElementById('successAlert');
const searchInp = document.getElementById('searchInp');
const productCount = document.getElementById('productCount');
const productsGrid = document.getElementById('productsGrid');

function renderProducts(filterText = "") {
    productsGrid.innerHTML = "";
    const query = filterText.toLowerCase().trim();
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query)
    );

    productCount.textContent = filtered.length;

    filtered.forEach(product => {
        const col = document.createElement('div');
        col.className = "col-12 col-sm-6 col-lg-4";
        
        col.innerHTML = `
            <div class="card-product shadow-sm">
                <h5>${product.name}</h5>
                <p class="text-muted small mb-1">Kategoria: ${product.category}</p>
                <p class="font-weight-bold mb-3">Cena: ${product.price.toFixed(2)} zł</p>
                <button class="btn btn-danger w-100 btn-sm" onclick="deleteProduct(${product.id})">Usuń</button>
            </div>
        `;
        productsGrid.appendChild(col);
    });
}

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    renderProducts(searchInp.value);
}

function validateFields(name, category, price) {
    let isValid = true;
    const nameTrimmed = name.trim();

    if (name.length !== nameTrimmed.length || nameTrimmed.length < 3 || nameTrimmed.length > 30) {
        pName.classList.add('is-invalid');
        isValid = false;
    } 
    else {
        pName.classList.remove('is-invalid');
    }

    if (category.trim().length < 3 || category.trim().length > 20) {
        pCategory.classList.add('is-invalid');
        isValid = false;
    } 
    else {
        pCategory.classList.remove('is-invalid');
    }

    const priceNum = parseFloat(price);
    const decimalPlaces = (price.split('.')[1] || '').length;

    if (isNaN(priceNum) || priceNum <= 0 || decimalPlaces > 2) {
        pPrice.classList.add('is-invalid');
        isValid = false;
    } 
    else {
        pPrice.classList.remove('is-invalid');
    }

    return isValid;
}

productForm.addEventListener('submit', function(e) {
    e.preventDefault();

    if (validateFields(pName.value, pCategory.value, pPrice.value)) {
        const newProduct = {
            id: Date.now(),
            name: pName.value.trim(),
            category: pCategory.value.trim(),
            price: parseFloat(pPrice.value)
        };

        products.push(newProduct);
        productForm.reset();
        
        pName.classList.remove('is-invalid');
        pCategory.classList.remove('is-invalid');
        pPrice.classList.remove('is-invalid');

        successAlert.classList.remove('d-none');
        setTimeout(() => successAlert.classList.add('d-none'), 2000);

        renderProducts(searchInp.value);
    }
});

searchInp.addEventListener('input', function() {
    renderProducts(this.value);
});

renderProducts();
