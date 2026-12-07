// IMPORTANT: Replace the WhatsApp number in this file and in index.html.
const WHATSAPP_NUMBER = "8801XXXXXXXXX";
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  const text = `নতুন সার্ভিস রিকোয়েস্ট%0Aনাম: ${encodeURIComponent(name)}%0Aমোবাইল: ${encodeURIComponent(phone)}%0Aসার্ভিস: ${encodeURIComponent(service)}%0Aবিবরণ: ${encodeURIComponent(message)}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
});