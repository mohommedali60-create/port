function sendMessage() {
  alert("✅ تم إرسال رسالتك بنجاح");
}


/* إضافات JS: Validation, Toast, Ajax Modal */

/* Validation for register and login forms */
function showToast(message) {
  var toastEl = document.getElementById('liveToast');
  toastEl.querySelector('.toast-body').textContent = message;
  var toast = new bootstrap.Toast(toastEl);
  toast.show();
}

function validateForm(form) {
  var valid = true;
  var email = form.querySelector('input[type="email"]');
  var pw = form.querySelector('input[type="password"]');
  if (email) {
    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
    if (!re.test(email.value)) { valid = false; email.classList.add('is-invalid'); }
    else email.classList.remove('is-invalid');
  }
  if (pw) {
    if (pw.value.length < 6) { valid = false; pw.classList.add('is-invalid'); }
    else pw.classList.remove('is-invalid');
  }
  return valid;
}

/* Attach validation to forms if present */
document.addEventListener('DOMContentLoaded', function() {
  var loginForm = document.getElementById('loginForm');
  var registerForm = document.getElementById('registerForm');

  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (validateForm(loginForm)) {
        showToast('تم تسجيل الدخول بنجاح (محاكاة).');
        // هنا يمكنك إرسال بيانات عبر Ajax إلى السيرفر
      } else {
        showToast('الرجاء تصحيح الحقول المطلوبة.');
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (validateForm(registerForm)) {
        showToast('تم إنشاء الحساب بنجاح (محاكاة).');
      } else {
        showToast('الرجاء تصحيح الحقول في نموذج التسجيل.');
      }
    });
  }

  // Ajax modal loader (يقوم بتحميل محتوى من ملف HTML محلي)
  var openModalBtn = document.getElementById('openModalBtn');
  if (openModalBtn) {
    openModalBtn.addEventListener('click', function() {
      $('#ajaxModal .modal-body').text('جاري التحميل...');
      var modal = new bootstrap.Modal(document.getElementById('ajaxModal'));
      // طلب Ajax لتحميل ملف HTML جزئي (يمكن تغييره ليتوافق مع محتواك)
      $.get('modals/content1.html', function(data) {
        $('#ajaxModal .modal-body').html(data);
        modal.show();
      }).fail(function(){ $('#ajaxModal .modal-body').text('فشل تحميل المحتوى.'); modal.show(); });
    });
  }
});


// Modal الثاني
$(document).ready(function() {
  $("#openModalBtn2").click(function() {
    $.ajax({
      url: "modals/content2.html",
      success: function(data) {
        $("#modalContent").html(data);
        $("#exampleModal").modal("show");
      }
    });
  });
});
