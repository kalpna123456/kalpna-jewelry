let myWork =JSON.parse(localStorage.getItem("countNumber")) || [];

// document.getElementById('myBag').innerText=myWork.length;
let bagBtn = document.getElementById('myBag');
if (bagBtn) {
    bagBtn.innerText = myWork.length;
}
let button = document.querySelectorAll(".overlay-btn");

button.forEach(function(btn){
    btn.addEventListener("click",function(){
        let parent=btn.closest(".sec-img");
        let priceText = parent.querySelectorAll("span")[1].innerText;
let priceNumber = parseInt(priceText.replace(/[^0-9]/g, ""));

         let product={
             title: parent.querySelector("span").innerText,
            subtitle: parent.querySelector("h3").innerText,
            img: parent.querySelector("img").src,
             price: priceNumber
         }
         myWork.push(product);

         localStorage.setItem("countNumber", JSON.stringify(myWork));
        //  document.getElementById('myBag').innerText =myWork.length;
        if (bagBtn) {
    bagBtn.innerText = myWork.length;
}

    });

});
// mybag 

myWork=JSON.parse(localStorage.getItem("countNumber")) || [];
let bagCounter=document.querySelector('#bagCounter');


// function displaybag(){
//      let bagCounter = document.querySelector('#bagCounter');
function displaybag(){
    let bagCounter = document.querySelector('#bagCounter');
    let totalPriceEl = document.getElementById("totalPrice");

    if (!bagCounter || !totalPriceEl) return;
    let total = 0;
    bagCounter.innerHTML="";

    myWork.forEach(function(item,index){
         total += item.price;
          let div = document.createElement("div");
          div.innerHTML=`
            <span>${item.title}</span>
        <h3>${item.subtitle}</h3>
        <img src="${item.img}" width="150">
        <p>Rs ${item.price}</p>
        <br>
         <button onclick="deleteItem(${index})">Delete</button>
          `;
  bagCounter.appendChild(div);
  
    });
    //  document.getElementById("totalPrice").innerText = total;
     totalPriceEl.innerText = total;
}
// img delete
function deleteItem(index){

    myWork.splice(index, 1);  // array se remove karega

    localStorage.setItem("countNumber", JSON.stringify(myWork));

    displaybag(); // dubara show karega updated list

}
displaybag();


// my contact
function sendMessage(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    let success = document.getElementById("successMsg");

    if(name === "" || email === "" || message === ""){
        alert("Please fill all fields!");
        return;
    }

    // Yahan aap data save bhi kar sakte ho (localStorage example)
    let contactData = {
        name: name,
        email: email,
        message: message
    };

    localStorage.setItem("contactInfo", JSON.stringify(contactData));

    success.innerText = "Message Sent Successfully!";
    
    // Form clear karna
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}