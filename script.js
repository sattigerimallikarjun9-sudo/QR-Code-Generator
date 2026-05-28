// script.js

const qrText = document.getElementById("qrText");
const generateBtn = document.getElementById("generateBtn");
const qrBox = document.getElementById("qrBox");
const downloadBtn = document.getElementById("downloadBtn");

generateBtn.addEventListener("click", () => {

  const text = qrText.value.trim();

  if(text === ""){
    alert("Please enter text or URL");
    return;
  }

  // Clear old QR
  qrBox.innerHTML = "";

  // Generate Better QR
  new QRCode(qrBox, {
    text: text,
    width: 300,
    height: 300,
    colorDark : "#000000",
    colorLight : "#ffffff",
    correctLevel : QRCode.CorrectLevel.H
  });

  // Wait for image creation
  setTimeout(() => {

    const qrImage = qrBox.querySelector("img");

    if(qrImage){

      downloadBtn.style.display = "block";

      downloadBtn.onclick = () => {

        const link = document.createElement("a");

        link.href = qrImage.src;
        link.download = "qr-code.png";

        link.click();
      };

    }

  }, 300);

});