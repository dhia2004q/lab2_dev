// قراءة عداد تحديثات التبويب
let savedCount = sessionStorage.getItem("tab_reloads");
let count = savedCount === null ? 0 : Number(savedCount);

count++;
sessionStorage.setItem("tab_reloads", count);
document.getElementById("visitCounter").textContent = count;

document.getElementById("fullName").value =
  sessionStorage.getItem("draft_name") || "";
document.getElementById("notes").value =
  sessionStorage.getItem("draft_notes") || "";


function saveDraft() {
  sessionStorage.setItem(
    "draft_name",
    document.getElementById("fullName").value
  );
  sessionStorage.setItem(
    "draft_notes",
    document.getElementById("notes").value
  );
}

document.getElementById("fullName").addEventListener("input", saveDraft);
document.getElementById("notes").addEventListener("input", saveDraft);

// إرسال النموذج ثم مسح بيانات الجلسة
document.getElementById("submitBtn").addEventListener("click", function() {
  alert("تم إرسال البيانات بنجاح!");
  sessionStorage.clear();
  document.getElementById("fullName").value = "";
  document.getElementById("notes").value = "";
  document.getElementById("visitCounter").textContent = "0";
});
