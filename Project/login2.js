const users = {
    "mohamed": "1234",
    "ahmed": "1224",
    "sara": "1234"
};

function login() {
    let user = document.getElementById("username").value.toLowerCase().trim();
    let pass = document.getElementById("password").value.trim();

    // التحقق من الحقول الفارغة
    if (!user || !pass) {
        document.getElementById("msg").style.color = "orange";
        document.getElementById("msg").innerText = "الرجاء إدخال الاسم والباسورد ⚠️";
        return;
    }

    if (users[user] && users[user] === pass) {
        document.getElementById("msg").style.color = "green";
        document.getElementById("msg").innerText = "تم تسجيل الدخول بنجاح ✔️ جاري التحويل...";
        
        // الانتقال إلى الصفحة الأخرى
        window.location.href = "add.html";
        
    } else {
        document.getElementById("msg").style.color = "red";
        document.getElementById("msg").innerText = "الاسم أو الباسورد غير صحيح ❌";
        document.getElementById("password").value = ""; // مسح الباسورد
        document.getElementById("password").focus(); // التركيز على حقل الباسورد
    }
}

// منع إرسال النموذج بالطريقة التقليدية
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    login();
});