// admin.js - CRUD for products stored in localStorage
(function(){
  const LS_KEY = 'adminProducts_v1';

  // Form elements
  const productForm = document.getElementById('productForm');
  const addBtn = document.getElementById('addBtn');
  const resetBtn = document.getElementById('resetBtn');
  const productsTbody = document.getElementById('productsTbody');

  const idInput = document.getElementById('productId');
  const codeInput = document.getElementById('code');
  const nameInput = document.getElementById('name');
  const manufacturerInput = document.getElementById('manufacturer');
  const priceInput = document.getElementById('price');
  const quantityInput = document.getElementById('quantity');
  const expiryInput = document.getElementById('expiry');
  const imageInput = document.getElementById('image');

  function readStorage(){
    try{
      return JSON.parse(localStorage.getItem(LS_KEY)) || [];
    }catch(e){ return []; }
  }
  function writeStorage(arr){ localStorage.setItem(LS_KEY, JSON.stringify(arr)); }

  function resetForm(){
    idInput.value = '';
    productForm.reset();
    addBtn.innerHTML = '<i class="fa fa-plus me-2"></i>إضافة / حفظ المنتج';
  }

  function renderTable(){
    const list = readStorage();
    productsTbody.innerHTML = '';
    if(!list.length){
      productsTbody.innerHTML = '<tr><td colspan="10" class="text-center text-muted">لا توجد منتجات بعد</td></tr>';
      return;
    }

    list.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><img src="${p.image||'images/placeholder.png'}" class="table-img" alt=""></td>
        <td>${escapeHtml(p.code||'')}</td>
        <td>${escapeHtml(p.name||'')}</td>
        <td>${escapeHtml(p.manufacturer||'')}</td>
        <td>${p.quantity||0}</td>
        <td>
          ${p.quantity <= 0 ? '<span class="badge bg-danger">نفذت الكمية</span>' : (p.quantity < 5 ? '<span class="badge bg-warning text-dark">قليل (أقل من 5)</span>' : '<span class="badge bg-success">متوفر</span>')}
        </td>
        <td>${p.price||0}</td>
        <td>${p.expiry||''}</td>
        <td>${(p.price||0) * (p.quantity||0)} جنيه</td>
        <td class="actions">
          <button class="btn btn-sm btn-outline-primary edit-btn" data-id="${p.id}"><i class="fa fa-pen"></i></button>
          <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${p.id}"><i class="fa fa-trash"></i></button>
        </td>
      `;
      productsTbody.appendChild(tr);
    });

    // bind action buttons
    document.querySelectorAll('.delete-btn').forEach(btn => btn.addEventListener('click', onDelete));
    document.querySelectorAll('.edit-btn').forEach(btn => btn.addEventListener('click', onEdit));
  }

  function escapeHtml(s){ if(!s) return ''; return s.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  function onDelete(e){
    const id = e.currentTarget.dataset.id;
    if(!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
    let list = readStorage();
    list = list.filter(p => p.id != id);
    writeStorage(list);
    renderTable();
  }

  function onEdit(e){
    const id = e.currentTarget.dataset.id;
    const list = readStorage();
    const p = list.find(x=> x.id == id);
    if(!p) return;
    idInput.value = p.id;
    codeInput.value = p.code || '';
    nameInput.value = p.name || '';
    manufacturerInput.value = p.manufacturer || '';
    priceInput.value = p.price || 0;
    quantityInput.value = p.quantity || 1;
    expiryInput.value = p.expiry || '';
    // Note: file inputs cannot be populated for security; keep existing image in storage
    addBtn.innerHTML = '<i class="fa fa-floppy-disk me-2"></i>حفظ التعديل';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function readImageAsDataURL(file){
    return new Promise((resolve, reject)=>{
      if(!file) return resolve(null);
      const fr = new FileReader();
      fr.onload = ()=> resolve(fr.result);
      fr.onerror = reject;
      fr.readAsDataURL(file);
    });
  }

  async function onAddOrUpdate(){
    const code = codeInput.value.trim();
    const name = nameInput.value.trim();
    const manufacturer = manufacturerInput.value.trim();
    const price = Number(priceInput.value) || 0;
    const quantity = Number(quantityInput.value) || 0;
    const expiry = expiryInput.value || '';
    const imgFile = imageInput.files && imageInput.files[0];

    if(!code || !name){ alert('الرجاء تعبئة الحقول الأساسية (الكود والاسم)'); return; }

    let list = readStorage();
    const existingId = idInput.value;

    let imageData = null;
    if(imgFile) {
      imageData = await readImageAsDataURL(imgFile);
    }

    if(existingId){
      // update
      list = list.map(p => {
        if(p.id == existingId){
          return Object.assign({}, p, {
            code, name, manufacturer, price, quantity, expiry,
            image: imageData || p.image || ''
          });
        }
        return p;
      });
    } else {
      const newItem = {
        id: Date.now().toString(),
        code, name, manufacturer, price, quantity, expiry,
        image: imageData || ''
      };
      list.push(newItem);
    }

    writeStorage(list);
    resetForm();
    renderTable();
  }

  // events
  addBtn.addEventListener('click', () => { onAddOrUpdate().catch(console.error); });
  resetBtn.addEventListener('click', resetForm);

  // init
  renderTable();
  // expose for debugging
  window.adminProducts = { readStorage, writeStorage, renderTable };

  // listen for storage changes (e.g., purchases on products page)
  window.addEventListener('storage', (e) => {
    if (e.key === LS_KEY) renderTable();
  });

})();
