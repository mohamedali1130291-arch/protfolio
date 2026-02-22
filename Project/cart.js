// ملف الجافاسكريبت الرئيسي لمتجر الأدوية

// الحصول على عناصر الصفحة
const productDom = document.getElementById("productDom");
const cartBtn = document.getElementById("cartBtn");
const itemCounter = document.getElementById("itemCounter");
const cartDom = document.getElementById('cart-contant');
const clearBtn = document.getElementById("clearCart");
const confirmOrderBtn = document.getElementById("confirmOrderBtn");
const checkoutModalEl = document.getElementById('checkoutModal');
const checkoutForm = document.getElementById('checkoutForm');
const customerNameInput = document.getElementById('customerName');
const customerPhoneInput = document.getElementById('customerPhone');
const customerAddressInput = document.getElementById('customerAddress');
const totalSpan = document.getElementById("total");
const emptyCartMessage = document.getElementById('emptyCartMessage');
const cartItemsContainer = document.getElementById('cartItemsContainer');

// عناصر نافذة عرض المنتج
const productViewModal = new bootstrap.Modal(document.getElementById('productViewModal'));
const productDetailsContent = document.getElementById('productDetailsContent');
const addFromViewBtn = document.getElementById('addFromViewBtn');
const checkoutModal = checkoutModalEl ? new bootstrap.Modal(checkoutModalEl) : null;

// عناصر نافذة تأكيد الحذف
const confirmDeleteModal = new bootstrap.Modal(document.getElementById('confirmDeleteModal'));
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

// متغيرات عامة
let currentViewProductId = null;
let itemToDelete = null;

// بيانات المنتجات
const productData = {
    "status": "success",
    "items": [
        { "id": 1, "title": "Acifix-400", "price": 450, "image": "./images/1.jpg", "description": "دواء لعلاج حموضة المعدة وقرحة المعدة. يحتوي على المادة الفعالة Rabeprazole." },
        { "id": 2, "title": "Imatil", "price": 100, "image": "./images/2.jpg", "description": "دواء مضاد للهيستامين لعلاج الحساسية وحساسية الجلد." },
        { "id": 3, "title": "Reckeweg r19", "price": 120, "image": "./images/3.jpg", "description": "علاج مثلي (هوميوباثي) لتساقط الشعر وتقوية بصيلات الشعر." },
        { "id": 4, "title": "Flexivan-ER1", "price": 1100, "image": "./images/4.png", "description": "مكمل غذائي لدعم صحة المفاصل والعظام، يحتوي على الجلوكوزامين والكوندرويتين." },
        { "id": 5, "title": "Maxman", "price": 2200, "image": "./images/5.jpg", "description": "مكمل غذائي طبيعي لتعزيز الطاقة والحيوية للرجال." },
        { "id": 6, "title": "Max Pro 20", "price": 80, "image": "./images/6.jpg", "description": "مكمل بروتين لدعم بناء العضلات والتعافي بعد التمرين." },
        { "id": 7, "title": "MyCofree-250", "price": 330, "image": "./images/7.jpg", "description": "دواء مضاد حيوي واسع المجال لعلاج الالتهابات البكتيرية." },
        { "id": 8, "title": "Napa Extend", "price": 55, "image": "./images/8.jpg", "description": "مسكن للألم وخافض للحرارة، يحتوي على الباراسيتامول." },
        { "id": 9, "title": "Ostocal 500mg", "price": 130, "image": "./images/9.jpg", "description": "مكمل كالسيوم لدعم صحة العظام والأسنان، يحتوي على فيتامين د." },
        { "id": 10, "title": "Seclo 20", "price": 50, "image": "./images/10.jpg", "description": "دواء لعلاج قرحة المعدة والارتجاع المريئي، يحتوي على المادة الفعالة Omeprazole." },
        { "id": 11, "title": "panadol", "price": 2200, "image": "./images/5.webp", "description": "مسكن الاام حيوي وفعال." },
        { "id": 12, "title": "Seclo 20", "price": 50, "image": "./images/13.jpg", "description": "دواء لعلاج قرحة المعدة والارتجاع المريئي، يحتوي على المادة الفعالة Omeprazole." },
        { "id": 13, "title": "Seclo 20", "price": 50, "image": "./images/14.jpg", "description": "دواء لعلاج قرحة المعدة والارتجاع المريئي، يحتوي على المادة الفعالة Omeprazole." },
        { "id": 14, "title": "Seclo 20", "price": 50, "image": "./images/14.webp", "description": "دواء لعلاج قرحة المعدة والارتجاع المريئي، يحتوي على المادة الفعالة Omeprazole." },
        { "id": 15, "title": "Seclo 20", "price": 50, "image": "./images/15.webp", "description": "دواء لعلاج قرحة المعدة والارتجاع المريئي، يحتوي على المادة الفعالة Omeprazole." },
        { "id": 16, "title": "Seclo 20", "price": 50, "image": "./images/16.webp", "description": "دواء لعلاج قرحة المعدة والارتجاع المريئي، يحتوي على المادة الفعالة Omeprazole." },
        { "id": 17, "title": "panadol", "price": 2200, "image": "./images/17.webp", "description": "مسكن الاام حيوي وفعال." },
        { "id": 18, "title": "panadol", "price": 2200, "image": "./images/18.webp", "description": "مسكن الاام حيوي وفعال." },
        { "id": 19, "title": "panadol", "price": 2200, "image": "./images/19.webp", "description": "مسكن الاام حيوي وفعال." },
        { "id": 20, "title": "panadol", "price": 2200, "image": "./images/20.webp", "description": "مسكن الاام حيوي وفعال." },
        { "id": 21, "title": "panadol", "price": 2200, "image": "./images/21.png", "description": "مسكن الاام حيوي وفعال." },
        { "id": 22, "title": "panadol", "price": 2200, "image": "./images/22.webp", "description": "مسكن الاام حيوي وفعال." },
        { "id": 23, "title": "panadol", "price": 2200, "image": "./images/23.webp", "description": "مسكن الاام حيوي وفعال." },
    
    ]
};

// Inventory localStorage key used by admin.js
const INVENTORY_KEY = 'adminProducts_v1';

function getInventoryProducts(){
    try{
        const list = JSON.parse(localStorage.getItem(INVENTORY_KEY)) || [];
        if(!list.length) return productData.items;
        return list.map(p => ({
            id: p.id,
            title: p.name,
            price: Number(p.price) || 0,
            image: p.image || './images/placeholder.png',
            description: p.manufacturer || '',
            quantity: Number(p.quantity) || 0
        }));
    }catch(e){
        return productData.items;
    }
}

// ----------------------------------------
// فئة التخزين المحلي (LocalStorage)
// ----------------------------------------
class Storage {
    // حفظ عنصر في السلة
    static saveCart(item) {
        let carts = Storage.getCart();
        const inv = JSON.parse(localStorage.getItem(INVENTORY_KEY)) || [];
        const invItem = inv.find(i => i.id == item.id);

        // current quantity in cart
        const existingItem = carts.find(i => i.id == item.id);
        const currentQty = existingItem ? (existingItem.quantity || 0) : 0;
        const desiredQty = currentQty + 1;

        if (invItem && desiredQty > (Number(invItem.quantity) || 0)) {
            // not enough stock
            return false;
        }

        if (existingItem) {
            existingItem.quantity = desiredQty;
        } else {
            const newItem = Object.assign({}, item);
            newItem.quantity = 1;
            carts.push(newItem);
        }

        localStorage.setItem("cart", JSON.stringify(carts));
        return true;
    }
    
    // الحصول على محتويات السلة
    static getCart() {
        let cartItem = localStorage.getItem("cart");
        return cartItem ? JSON.parse(cartItem) : [];
    }
    
    // حذف عنصر من السلة
    static removeFromCart(id) {
        let carts = Storage.getCart();
        carts = carts.filter(item => item.id != id);
        localStorage.setItem("cart", JSON.stringify(carts));
        return carts;
    }
    
    // تحديث كمية عنصر في السلة
    static updateQuantity(id, quantity) {
        let carts = Storage.getCart();
        const inv = JSON.parse(localStorage.getItem(INVENTORY_KEY)) || [];
        const invItem = inv.find(i => i.id == id);
        if (invItem && quantity > (Number(invItem.quantity) || 0)) {
            UI.showToast('الكمية المطلوبة أكبر من المتاح في المخزن', 'warning');
            return carts;
        }
        const item = carts.find(i => i.id == id);
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                carts = carts.filter(i => i.id != id);
            }
        }
        localStorage.setItem("cart", JSON.stringify(carts));
        return carts;
    }
    
    // تفريغ السلة بالكامل
    static clearCart() {
        localStorage.removeItem("cart");
    }
}

// ----------------------------------------
// فئة واجهة المستخدم
// ----------------------------------------
class UI {
    // عرض جميع المنتجات
    static displayProducts(products) {
        let results = "";
        products.forEach(({ title, price, image, id, quantity }) => {
            results += `
                <div class="card shadow p-3 mb-5 rounded" style="width: 15rem;">
                    <img src="${image}" class="card-img-top" alt="${title}" style="height:150px; object-fit:cover;">
                    <div class="card-body text-center">
                        <h5 class="card-title">${title}</h5>
                        <p class="fw-bold text-primary">${price} جنيه</p>
                        <div class="d-flex justify-content-between gap-2">
                            ${Number(quantity) <= 0 ?
                            `<button class="btn btn-secondary flex-grow-1" disabled>نفذت الكمية</button>` :
                            `<button style="padding-left:.7px;" class="btn btn-primary flex-grow-1 addToCart" data-id="${id}">
                                <i class="fas fa-cart-plus me-1"></i>أضف للسلة
                            </button>`}
                            <button class="btn btn-secondary viewProduct" data-id="${id}">
                                عرض
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        productDom.innerHTML = results;
        
        // ربط الأزرار
        UI.bindAddToCart(products);
        UI.bindViewButtons(products);
    }

    // ربط أحداث أزرار "أضف للسلة"
    static bindAddToCart(products) {
        const buttons = document.querySelectorAll(".addToCart");
        buttons.forEach(button => {
            const id = button.dataset.id;
            const cart = Storage.getCart();
            const inCart = cart.find(item => item.id == id);
            
            if (inCart) {
                button.innerHTML = '<i class="fas fa-check me-1"></i>في السلة';
                button.classList.remove('btn-primary');
                button.classList.add('btn-success');
            }

            button.addEventListener("click", (e) => {
                e.stopPropagation();
                const productToAdd = products.find(p => p.id == id);
                if (productToAdd) {
                    const ok = Storage.saveCart(productToAdd);
                    if (!ok) {
                        UI.showToast('الكمية غير كافية في المخزن', 'warning');
                        return;
                    }

                    // تحديث مظهر الزر
                    button.innerHTML = '<i class="fas fa-check me-1"></i>في السلة';
                    button.classList.remove('btn-primary');
                    button.classList.add('btn-success');

                    UI.updateCartCounter();
                    UI.refreshCartDisplay();
                    UI.showToast("تمت إضافة المنتج إلى السلة", "success");
                }
            });
        });
    }
    
    // ربط أحداث أزرار "عرض" - كنص وليس أيقونة
    static bindViewButtons(products) {
        const viewButtons = document.querySelectorAll(".viewProduct");
        viewButtons.forEach(button => {
            button.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                const id = button.dataset.id;
                const product = products.find(p => p.id == id);
                if (product) {
                    UI.showProductDetails(product);
                }
            });
        });
    }
    
    // عرض تفاصيل المنتج
    static showProductDetails(product) {
        currentViewProductId = product.id;
        const cart = Storage.getCart();
        const inCart = cart.find(item => item.id == product.id);
        
        productDetailsContent.innerHTML = `
            <div class="text-center">
                <img src="${product.image}" alt="${product.title}" style="max-width: 100%; height: 200px; object-fit: contain;" class="mb-3 rounded border p-2">
                <h4 class="mb-2">${product.title}</h4>
                <p class="text-primary fw-bold fs-4 mb-3">${product.price} جنيه</p>
                <hr>
                <div class="text-start">
                    <h6 class="mb-2">الوصف:</h6>
                    <p class="text-muted">${product.description || "لا يوجد وصف متاح لهذا المنتج."}</p>
                </div>
            </div>
        `;
        
        if (inCart) {
            addFromViewBtn.innerHTML = '<i class="fas fa-check me-1"></i>المنتج في السلة';
            addFromViewBtn.classList.remove('btn-primary');
            addFromViewBtn.classList.add('btn-success');
        } else {
            addFromViewBtn.innerHTML = '<i class="fas fa-cart-plus me-1"></i>أضف للسلة';
            addFromViewBtn.classList.remove('btn-success');
            addFromViewBtn.classList.add('btn-primary');
        }
        
        productViewModal.show();
    }

    // تحديث عرض السلة
    static refreshCartDisplay() {
        const items = Storage.getCart();
        
        if (items.length === 0) {
            cartItemsContainer.style.display = 'none';
            emptyCartMessage.style.display = 'block';
            cartDom.innerHTML = '';
            totalSpan.innerText = '0 جنيه';
        } else {
            cartItemsContainer.style.display = 'block';
            emptyCartMessage.style.display = 'none';
            
            let totalRow = "";
            let overallTotal = 0;
            
            items.forEach((item) => {
                const itemTotal = item.price * (item.quantity || 1);
                overallTotal += itemTotal;
                
                totalRow += `
                    <tr data-id="${item.id}">
                        <td style="width: 70px;">
                            <img src="${item.image}" class="cart-image rounded" alt="${item.title}">
                        </td>
                        <td class="fw-bold">${item.title}</td>
                        <td>${item.price} جنيه</td>
                        <td class="text-center">
                            <div class="input-group input-group-sm" style="width: 100px; margin: 0 auto;">
                                <button class="btn btn-outline-secondary decrease-qty" type="button">-</button>
                                <input type="text" class="form-control text-center quantity-input" value="${item.quantity || 1}" readonly>
                                <button class="btn btn-outline-secondary increase-qty" type="button">+</button>
                            </div>
                        </td>
                        <td class="text-center fw-bold text-primary item-total">${itemTotal} جنيه</td>
                        <td class="text-center">
                            <button class="btn btn-danger btn-sm delete-item" data-id="${item.id}" title="حذف المنتج">
                                <i >حذف</i>
                            </button>
                        </td>
                    </tr>
                `;
            });
            
            cartDom.innerHTML = totalRow;
            totalSpan.innerText = `${overallTotal} جنيه`;
            
            UI.bindCartEvents();
        }
    }
    
    // ربط أحداث السلة
    static bindCartEvents() {
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const row = e.target.closest('tr');
                const id = row.dataset.id;
                const input = row.querySelector('.quantity-input');
                let qty = parseInt(input.value) + 1;
                
                Storage.updateQuantity(id, qty);
                UI.refreshCartDisplay();
                UI.updateCartCounter();
                UI.showToast("تم تحديث الكمية", "info");
            });
        });
        
        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const row = e.target.closest('tr');
                const id = row.dataset.id;
                const input = row.querySelector('.quantity-input');
                let qty = parseInt(input.value) - 1;
                
                if (qty > 0) {
                    Storage.updateQuantity(id, qty);
                    UI.refreshCartDisplay();
                    UI.updateCartCounter();
                } else {
                    itemToDelete = id;
                    confirmDeleteModal.show();
                }
            });
        });
        
        document.querySelectorAll('.delete-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = btn.dataset.id;
                itemToDelete = id;
                confirmDeleteModal.show();
            });
        });
    }

    static updateCartCounter() {
        const cart = Storage.getCart();
        const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
        itemCounter.innerText = totalItems;
    }

    static confirmDelete() {
        if (itemToDelete) {
            Storage.removeFromCart(itemToDelete);
            
            const productBtn = document.querySelector(`.addToCart[data-id="${itemToDelete}"]`);
            if (productBtn) {
                productBtn.innerHTML = '<i class="fas fa-cart-plus me-1"></i>أضف للسلة';
                productBtn.classList.remove('btn-success');
                productBtn.classList.add('btn-primary');
            }
            
            UI.refreshCartDisplay();
            UI.updateCartCounter();
            
            if (currentViewProductId == itemToDelete) {
                addFromViewBtn.innerHTML = '<i class="fas fa-cart-plus me-1"></i>أضف للسلة';
                addFromViewBtn.classList.remove('btn-success');
                addFromViewBtn.classList.add('btn-primary');
            }
            
            UI.showToast("تم حذف المنتج من السلة", "danger");
            itemToDelete = null;
        }
        confirmDeleteModal.hide();
    }

    static clearCart() {
        if (Storage.getCart().length === 0) {
            UI.showToast("السلة فارغة بالفعل", "warning");
            return;
        }
        
        if (confirm("هل أنت متأكد من تفريغ السلة بالكامل؟")) {
            Storage.clearCart();
            UI.refreshCartDisplay();
            UI.updateCartCounter();
            
            document.querySelectorAll(".addToCart").forEach(btn => {
                btn.innerHTML = '<i class="fas fa-cart-plus me-1"></i>أضف للسلة';
                btn.classList.remove('btn-success');
                btn.classList.add('btn-primary');
            });
            
            if (currentViewProductId) {
                addFromViewBtn.innerHTML = '<i class="fas fa-cart-plus me-1"></i>أضف للسلة';
                addFromViewBtn.classList.remove('btn-success');
                addFromViewBtn.classList.add('btn-primary');
            }
            
            UI.showToast("تم تفريغ السلة", "info");
        }
    }
    
    static showToast(message, type = "success") {
        const toastColors = {
            success: "#28a745",
            danger: "#dc3545",
            warning: "#ffc107",
            info: "#17a2b8"
        };
        
        let toast = document.getElementById('customToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'customToast';
            document.body.appendChild(toast);
        }
        
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            background-color: ${toastColors[type] || "#28a745"};
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 9999;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            animation: slideIn 0.3s ease;
            direction: rtl;
        `;
        
        toast.style.display = 'block';
        
        setTimeout(() => {
            toast.style.display = 'none';
        }, 2000);
    }

    static openCheckout() {
        const items = Storage.getCart();
        if (!items || items.length === 0) {
            UI.showToast("السلة فارغة. أضف منتجات أولاً.", "warning");
            return;
        }
        if (checkoutModal) {
            // مسح حقول النموذج السابقة
            if (customerNameInput) customerNameInput.value = '';
            if (customerPhoneInput) customerPhoneInput.value = '';
            if (customerAddressInput) customerAddressInput.value = '';
            checkoutModal.show();
        }
    }

    static async submitOrder() {
        const name = customerNameInput ? customerNameInput.value.trim() : '';
        const phone = customerPhoneInput ? customerPhoneInput.value.trim() : '';
        const address = customerAddressInput ? customerAddressInput.value.trim() : '';

        if (!name || !phone || !address) {
            UI.showToast('الرجاء ملء جميع حقول العميل', 'warning');
            return;
        }

        const items = Storage.getCart();
        if (!items || items.length === 0) {
            UI.showToast('السلة فارغة. لا يوجد شيء لإرساله.', 'warning');
            if (checkoutModal) checkoutModal.hide();
            return;
        }

        const total = items.reduce((acc, it) => acc + (it.price * (it.quantity || 1)), 0);

        // الحصول على طريقة الدفع المحددة
        const paymentEl = document.querySelector('input[name="paymentMethod"]:checked');
        const paymentMethod = paymentEl ? paymentEl.value : 'دفع كاش عند الاستلام';

        const payload = {
            customer: { name, phone, address },
            items,
            total,
            paymentMethod,
            createdAt: new Date().toISOString()
        };

        console.log('Order payload:', payload);

        try {
            UI.showToast('جاري إرسال الطلب...', 'info');
            const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('Network response was not ok');

            const data = await res.json();
            console.log('Mock API response:', data);

            // تكوين رسالة الواتساب حسب المطلوب
            let message = "🔔 لديك طلب جديد من عميل!\n";
            message += `الاسم: ${name}\n`;
            message += `العنوان: ${address}\n`;
            message += `الهاتف: ${phone}\n\n`;
            message += `قائمة المنتجات:\n`;
            items.forEach(it => {
                const qty = it.quantity || 1;
                const rowTotal = it.price * qty;
                message += `- ${it.title} x${qty} = ${rowTotal} جنيه\n`;
            });
            message += `\nالإجمالي: ${total} جنيه\n\n`;
            message += `💳 طريقة الدفع: ${paymentMethod}`;
            message += `\n\nالمخزن تم تحديثه تلقائياً.`;

            const encoded = encodeURIComponent(message);
            // رقم الواتساب المطلوب (تحويل للرقم الدولي بدون +)
            const waNumber = '201025703626';
            const waLink = `https://wa.me/${waNumber}?text=${encoded}`;

            // افتح رابط الواتساب لإرسال الرسالة
            window.open(waLink, '_blank');

            // تحديث المخزن بناءً على الكمية المباعة
            try{
                const inv = JSON.parse(localStorage.getItem(INVENTORY_KEY)) || [];
                items.forEach(it => {
                    const entry = inv.find(i => i.id == it.id);
                    if (entry) {
                        entry.quantity = Math.max(0, (Number(entry.quantity) || 0) - (it.quantity || 1));
                    }
                });
                localStorage.setItem(INVENTORY_KEY, JSON.stringify(inv));
            }catch(e){ console.error('Failed update inventory', e); }

            UI.showToast('تم تأكيد الطلب وفتح واتساب — المخزن تم تحديثه تلقائياً', 'success');

            // تنظيف السلة
            Storage.clearCart();
            UI.refreshCartDisplay();
            UI.updateCartCounter();

            // تحديث أزرار المنتجات حسب المخزون
            const fresh = getInventoryProducts();
            UI.displayProducts(fresh);

            if (checkoutModal) checkoutModal.hide();
        } catch (err) {
            console.error(err);
            UI.showToast('فشل في إرسال الطلب. حاول لاحقاً.', 'danger');
        }
    }
}

// ----------------------------------------
// تشغيل التطبيق
// ----------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const products = getInventoryProducts();
    
    UI.displayProducts(products);
    UI.updateCartCounter();
    UI.refreshCartDisplay();
    
    cartBtn.addEventListener("click", () => {
        UI.refreshCartDisplay();
    });
    
    clearBtn.addEventListener("click", () => {
        UI.clearCart();
    });
    
    confirmDeleteBtn.addEventListener("click", () => {
        UI.confirmDelete();
    });

    if (confirmOrderBtn) {
        confirmOrderBtn.addEventListener("click", () => {
            UI.openCheckout();
        });
    }

    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            UI.submitOrder();
        });
    }
    
    addFromViewBtn.addEventListener("click", () => {
        if (!currentViewProductId) return;
        const product = products.find(p => p.id == currentViewProductId);
        if (!product) return;
        const ok = Storage.saveCart(product);
        if (!ok) {
            UI.showToast('الكمية غير كافية في المخزن', 'warning');
            return;
        }

        UI.updateCartCounter();
        UI.refreshCartDisplay();

        const productBtn = document.querySelector(`.addToCart[data-id="${currentViewProductId}"]`);
        if (productBtn) {
            productBtn.innerHTML = '<i class="fas fa-check me-1"></i>في السلة';
            productBtn.classList.remove('btn-primary');
            productBtn.classList.add('btn-success');
        }

        addFromViewBtn.innerHTML = '<i class="fas fa-check me-1"></i>المنتج في السلة';
        addFromViewBtn.classList.remove('btn-primary');
        addFromViewBtn.classList.add('btn-success');

        UI.showToast("تمت إضافة المنتج إلى السلة", "success");
    });
});

// If inventory changes in another tab (admin update), refresh products list live
window.addEventListener('storage', (e) => {
    if (e.key === INVENTORY_KEY) {
        const fresh = getInventoryProducts();
        UI.displayProducts(fresh);
    }
});

// إضافة حركات CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .cart-image {
        width: 50px;
        height: 50px;
        object-fit: cover;
        border: 1px solid #dee2e6;
    }
    
    .delete-item {
        transition: all 0.2s;
        width: 35px;
        height: 35px;
        border-radius: 50% !important;
        padding: 0 !important;
        display: inline-flex !important;
        align-items: center;
        justify-content: center;
    }
    
    .delete-item:hover {
        transform: scale(1.1);
    }
    
    .quantity-input {
        background-color: #f8f9fa;
        font-weight: bold;
    }
`;
document.head.appendChild(style);