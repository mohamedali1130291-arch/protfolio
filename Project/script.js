// الحصول على عناصر النموذج
let code = document.getElementById('code');
let Name = document.getElementById('Name');
let manufacturer = document.getElementById('manufacturer');
let quantity = document.getElementById('quantity');
let price = document.getElementById('price');
let data = document.getElementById('data');
let submit = document.getElementById('submit');

// التحقق من وجود العناصر
console.log('العناصر:', {code, Name, manufacturer, quantity, price, data, submit});

// تحميل البيانات من localStorage
let dataPro = [];

// دالة تحميل البيانات
function loadData() {
    if (localStorage.product != null) {
        dataPro = JSON.parse(localStorage.product);
    } else {
        dataPro = [];
    }
    showData();
}

// استدعاء تحميل البيانات عند بدء التشغيل
loadData();

// دالة إضافة منتج جديد
function addProduct() {
    // التحقق من أن الحقول الأساسية غير فارغة
    if (!code.value || !Name.value || !price.value) {
        alert('الرجاء ملء الحقول الأساسية: الكود، الاسم، والسعر');
        return;
    }
    
    // إنشاء كائن المنتج
    let newPro = {
        code: code.value,
        Name: Name.value,
        manufacturer: manufacturer.value || 'غير محدد',
        quantity: quantity.value || '0',
        price: price.value,
        data: data.value || new Date().toLocaleDateString('ar-EG')
    };
    
    // إضافة للمصفوفة
    dataPro.push(newPro);
    
    // حفظ في localStorage
    localStorage.setItem('product', JSON.stringify(dataPro));
    
    // مسح الحقول
    clearInputs();
    
    // تحديث الجدول
    showData();
    
    console.log('تمت الإضافة بنجاح', dataPro);
}

// ربط زر الإضافة بدالة الإضافة
submit.onclick = function(event) {
    event.preventDefault(); // منع أي سلوك افتراضي للزر
    addProduct();
};

// دالة مسح الحقول
function clearInputs() {
    code.value = '';
    Name.value = '';
    manufacturer.value = '';
    quantity.value = '';
    price.value = '';
    data.value = '';
}

// دالة عرض البيانات في الجدول
function showData() {
    // البحث عن tbody
    let tbody = document.getElementById('data-table');
    
    // إذا لم يجد tbody بهذا الاسم، جرب البحث عن tbody العادي
    if (!tbody) {
        tbody = document.querySelector('tbody');
    }
    
    // التحقق من وجود tbody
    if (!tbody) {
        console.error('لم يتم العثور على عنصر tbody في الصفحة');
        return;
    }
    
    let tableContent = '';
    
    if (dataPro.length === 0) {
        tableContent = '<tr><td colspan="7" style="text-align: center">لا توجد منتجات حالياً</td></tr>';
    } else {
        for (let i = 0; i < dataPro.length; i++) {
            tableContent += `
            <tr>
                <td>${dataPro[i].code}</td>
                <td>${dataPro[i].Name}</td>
                <td>${dataPro[i].manufacturer}</td>
                <td>${dataPro[i].quantity}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].data}</td>
                <td>
                    <button onclick="deleteProduct(${i})" style="background-color: red; color: white; border: none; padding: 5px 10px; cursor: pointer;">حذف</button>
                </td>
            </tr>
            `;
        }
    }
    
    tbody.innerHTML = tableContent;
}

// دالة حذف منتج
window.deleteProduct = function(index) {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
        dataPro.splice(index, 1);
        localStorage.setItem('product', JSON.stringify(dataPro));
        showData();
    }
}