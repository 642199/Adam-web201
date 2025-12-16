
var butt=document.getElementById("btn");
var co=document.getElementById("con")
var correct_username="Adam"
var correct_password="123456"
butt.addEventListener("click",function(){
var pass=document.getElementById("password");
var user=document.getElementById("Username");
if(user.value==correct_username&&pass.value==correct_password){

    co.innerHTML="Correct"
co.style.color="green";
window.location("products.html")

}
else{
co.innerHTML="Not correct";
co.style.color="red";
}
})


