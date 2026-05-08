 const cardInput = document.getElementById("cardInput");
    const preview = document.getElementById("preview");

    cardInput.addEventListener("input", () => {

      let value = cardInput.value.replace(/\D/g, "");

      value = value.replace(/(.{4})/g, "$1 ").trim();

      cardInput.value = value;

      if(value.length > 0){
        preview.innerText = value;
      } else {
        preview.innerText = "**** **** **** 1234";
      }
    });

const expiryInput = document.getElementById("expiry");

expiryInput.addEventListener("input", () => {

  let value = expiryInput.value.replace(/\D/g, "");

  // Limit to 4 digits
  value = value.substring(0, 4);

  // Validate month
  if(value.length >= 2){

    let month = parseInt(value.substring(0,2));

    if(month > 12){
      month = 12;
    }

    if(month < 1){
      month = 1;
    }

    value = month.toString().padStart(2, "0") + value.substring(2);
  }

  // Add slash
  if(value.length > 2){
    value = value.substring(0,2) + "/" + value.substring(2);
  }

  expiryInput.value = value;
});

    function payNow(){

      const amount = document.getElementById("amount").value;
      const message = document.getElementById("message");

      if(amount === ""){
        message.style.color = "#f87171";
        message.innerText = "Please enter amount";
        return;
      }

      message.style.color = "#4ade80";
      message.innerText = "Payment Successful!";
    }