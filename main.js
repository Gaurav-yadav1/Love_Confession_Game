let count=0;

let ans=document.getElementById("no")
ans.addEventListener("mouseenter",function(){

    let container = document.querySelector(".container");
    let box = container.getBoundingClientRect(); // container size + position

   let x= Math.random() * (box.width - ans.offsetWidth);
    let y = Math.random() * (box.height - ans.offsetHeight);

    // apply new position
    ans.style.position = "absolute";  // important!
    ans.style.left = x + "px";
   ans.style.top = y + "px";
   count=count+1;
   if(count>=5)
   {
    document.querySelector(".container").innerHTML='<img src="cry.jpg"/> <h2>kya itna bura hu mai maa </h2>';
    // alert(count)
   }
})
let a=document.getElementById("yes")
a.addEventListener("click" , function(){
    document.querySelector(".container").innerHTML='<h2>You just made my heart smile 💞<h2>';

})