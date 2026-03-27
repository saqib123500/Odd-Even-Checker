let num;

document.getElementById("mysubmit").onclick = function(){

    num = document.getElementById("mynum").value
    num = Number(num);
    if(num % 2 == 0){
        document.getElementById("myH2").textContent = "It is an even Number";
    }else{
        document.getElementById("myH2").textContent = "It is an Odd number";
    }

}