let num = document.getElementById("num");
let genBtn = document.getElementById("genBtn");
let heading = document.getElementById("heading");
let tableList = document.getElementById("tableList");
let copyBtn = document.getElementById("copyBtn");

function makeTable() {
    let n = num.value;
    if (n == "") return alert("Number daaliye!");

    heading.innerText = "Table of " + n;
    let html = "";

    for (let i = 1; i <= 10; i++) {
        html += `<div class="line"><span>${n} × ${i} =</span><b>${n * i}</b></div>`;
    }

    tableList.innerHTML = html;
}

genBtn.onclick = makeTable;

copyBtn.onclick = function () {
    navigator.clipboard.writeText(heading.innerText + "\n" + tableList.innerText);
    copyBtn.innerText = "Copied!";
    setTimeout(() => copyBtn.innerText = "Copy Table", 1500);
};

makeTable();


// let num  = document.getElementById("num")

// let genBtn  = document.getElementById("genBtn")

// let heading  = document.getElementById("heading")

// let tableList  = document.getElementById("tableList")

// genBtn.addEventListener("click",function (){
//    let n = Number(num.value)


   
// for(let i = 1; i <=10; i++){
// console.log(n*i)
// }

// })
