// alert('connect')



const arr=[{
    "question":"What is html ?",
    "optionA":"Hyper Text Markup Language",
    "optionB":"Hyper Transfer Tanguage",
    "optionC":"Hyper Markup Language",
    "optionD":"none",
    "answer":"Hyper Text Markup Language"
},
{
    "question":"What is SEO ?",
    "optionA":"search engine optimization",
    "optionB":"search engine optical",
    "optionC":"search engine only",
    "optionD":"A and B",
    "answer":"search engine optimization"
 },
 {
    "question":"What is CSS ?",
    "optionA":"cascading style sheet",
    "optionB":"cascading style only",
    "optionC":"category style sheet",
    "optionD":"none above",
    "answer":"cascading style sheet"
    
    }
]
let i=0;
let score=0;
function nxt(){
    // alert('next');
   
  let a=  document.querySelectorAll('input[type="radio"]:checked');
//   console.log(a[0].value);
  if(arr[i].answer==a[0].value){
    score=score+1;


   console.log(score);

  }
  else{
    console.log('nhi')
  }
  i=i+1
   if(arr.length==i){
        alert(score)
        return;
    }
  document.getElementById('question').innerHTML=`${arr[i].question}`;
  //optioA ke lye
  optionA.value=`${arr[i].optionA}`;
  document.querySelector("#optionA + label").innerHTML=`${arr[i].optionA}`;
//   optionB kke lye
   optionB.value=`${arr[i].optionB}`;
  document.querySelector("#optionB + label").innerHTML=`${arr[i].optionB}`;
//   optionC kke lye
optionC.value=`${arr[i].optionC}`;
  document.querySelector("#optionC + label").innerHTML=`${arr[i].optionC}`;
//   optionD kke lye
optionD.value=`${arr[i].optionD}`;
  document.querySelector("#optionD + label").innerHTML=`${arr[i].optionD}`;

}



function bck(){
   // alert('back');
    i=i+1
    i=0
    if(i<0){
      i=arr.length-1
      alert('try again')
      return;
    }
    document.getElementById('question').innerHTML=`${arr[i].question}`;
  //optioA ke lye
  optionA.value=`${arr[i].optionA}`;
  document.querySelector("#optionA + label").innerHTML=`${arr[i].optionA}`;
//   optionB kke lye
   optionB.value=`${arr[i].optionB}`;
  document.querySelector("#optionB + label").innerHTML=`${arr[i].optionB}`;
//   optionC kke lye
optionC.value=`${arr[i].optionC}`;
  document.querySelector("#optionC + label").innerHTML=`${arr[i].optionC}`;
//   optionD kke lye
optionD.value=`${arr[i].optionD}`;
  document.querySelector("#optionD + label").innerHTML=`${arr[i].optionD}`;
  document.querySelectorAll('input[type="radio"]').forEach((r)=>
  {
    r.checked=false
  })

}

// setInterval(nxt,{
     
// },5000)
// setTimeout(nxt,5000)



// function previous() {
//     if (i === 0) {
//         alert("You're on the first question.");
//         return;
//     }

//     i = i - 1;

//     document.getElementById('question').innerHTML = `${arr[i].question}`;

//     // optionA
//     optionA.value = `${arr[i].optionA}`;
//     document.querySelector("#optionA + label").innerHTML = `${arr[i].optionA}`;

//     // optionB
//     optionB.value = `${arr[i].optionB}`;
//     document.querySelector("#optionB + label").innerHTML = `${arr[i].optionB}`;

//     // optionC
//     optionC.value = `${arr[i].optionC}`;
//     document.querySelector("#optionC + label").innerHTML = `${arr[i].optionC}`;

//     // optionD
//     optionD.value = `${arr[i].optionD}`;
//     document.querySelector("#optionD + label").innerHTML = `${arr[i].optionD}`;

//     // Clear all previous radio selections
//     document.querySelectorAll('input[type="radio"]').forEach(radio => {
//         radio.checked = false;
//     });
// }
