function openOrder(itemName) {
    // فتح نافذة الطلب وتحديد اسم الصنف
    document.getElementById('orderTitle').innerText = "طلب: " + itemName;
    document.getElementById('orderModal').style.display = 'flex';
    
    // إعادة ضبط الحالة الأصلية (إظهار زر التأكيد وإخفاء العداد)
    document.getElementById('submitBtn').style.display = 'inline-block';
    document.getElementById('timerContainer').style.display = 'none';
    document.getElementById('countdown').innerText = 7;
    
    // مسح الخانات
    document.getElementById('userName').value = '';
    document.getElementById('userPhone').value = '';
    document.getElementById('userAddress').value = '';
}

function closeOrder() {
    // إغلاق النافذة
    document.getElementById('orderModal').style.display = 'none';
}

function startOrder() {
    // التأكد من ملء البيانات
    if(document.getElementById('userName').value == '' || document.getElementById('userPhone').value == '' || document.getElementById('userAddress').value == ''){
        alert("رجاءً املأ كل البيانات");
        return;
    }

    // إخفاء زر التأكيد وإظهار العداد
    document.getElementById('submitBtn').style.display = 'none';
    document.getElementById('timerContainer').style.display = 'block';
    
    let timeLeft = 7;
    let countdownDisplay = document.getElementById('countdown');
    
    let timer = setInterval(function() {
        timeLeft--;
        countdownDisplay.innerText = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            alert("تم إرسال طلبك بنجاح من مطبخ أم جاست! (الاسم: " + document.getElementById('userName').value + ")");
            closeOrder();
        }
    }, 1000);
}