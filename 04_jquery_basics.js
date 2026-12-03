// انتظر حتى يصبح مستند HTML جاهزاً
$(document).ready(function() {

  // القسم الأول: تغيير النص والمحتوى والتنسيق
  $("#btnChangeText").click(function() {
    $("#demoText").text("تم تغيير النص باستخدام jQuery");
  });

  $("#btnChangeHtml").click(function() {
    $("#demoText").html("هذا نص <u>تحته خط</u> و<strong>عريض</strong>");
  });

  $("#btnToggleClass").click(function() {
    $("#demoText").toggleClass("highlight");
  });

  $("#btnCss").click(function() {
    $("#demoText").css({
      "color": "#c1121f",
      "font-size": "18px",
      "font-weight": "bold"
    });
  });

  // القسم الثاني: التأثيرات
  $("#btnHide").click(function() {
    $("#effectBox").hide(400);
  });

  $("#btnShow").click(function() {
    $("#effectBox").show(400);
  });

  $("#btnFade").click(function() {
    $("#effectBox").fadeToggle(500);
  });

  $("#btnSlide").click(function() {
    $("#effectBox").slideToggle(500);
  });

  // القسم الثالث: أحداث حقل الإدخال
  $("#liveInput").on("keyup", function() {
    let value = $(this).val();
    $("#livePreview").text(value === "" ? "---" : value);
  });

  $("#liveInput").focus(function() {
    $(this).css("background-color", "#fff9db");
  });

  $("#liveInput").blur(function() {
    $(this).css("background-color", "#ffffff");
  });

  // القسم الرابع: إضافة وحذف الطلاب
  $("#btnAddStudent").click(function() {
    let name = $("#studentItem").val().trim();

    if (name === "") {
      alert("اكتب اسم الطالب أولاً");
      return;
    }

    // إنشاء العناصر بطريقة آمنة بدلاً من دمج النص داخل HTML
    const li = $("<li>");
    const span = $("<span>").text(name);
    const button = $("<button>")
      .addClass("danger delete-btn")
      .text("حذف");

    li.append(span, button);
    $("#studentsList").append(li);
    $("#studentItem").val("");
  });

  // event delegation حتى يعمل الحذف مع الأزرار المضافة لاحقاً
  $("#studentsList").on("click", ".delete-btn", function() {
    $(this).parent().fadeOut(300, function() {
      $(this).remove();
    });
  });

});
