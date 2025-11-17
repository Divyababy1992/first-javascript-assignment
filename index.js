


function calculateMarks(){




 
let calc= document.getElementById("calculate");

let eng=document.getElementById("eng").value
let math=document.getElementById("math").value
let bio=document.getElementById("bio").value
let che=document.getElementById("che").value
let phy=document.getElementById("phy").value



let total=parseFloat(eng)+parseFloat(math)+parseFloat(bio)+parseFloat(che)+parseFloat(phy);


let average=(total/500)*100;
let grade=""
if(average>=90){
    grade="A+"
}else if (average>80 && average<89)
{grade="A"}
else if(average>70 && average<79){
    grade="B"
}else if(average>60&& average<69){
    grade="C"
}else if(average>50 && average<59){
    grade="D"
}
else if(average<50){
    grade="F"
}
if(average>50){
    let result=document.getElementById("result")
    result.innerHTML=`You have obtained ${total} marks out of 500 and you got ${grade} grade and you have passed. Congratulations`
}else{


     let result=document.getElementById("result")
result.innerHTML=`You have obtained ${total} marks out of 500 and you got ${grade} grade and you have failed.`
}




}



calculate.addEventListener("click",calculateMarks);

calculateMarks();