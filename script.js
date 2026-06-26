let transactions = [];

function addTransaction(){

    const text = document.getElementById("text").value;
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if(text === "" || amount <= 0){
        alert("Isi data dengan benar!");
        return;
    }

    transactions.push({
        text,
        amount,
        type
    });

    updateUI();

    document.getElementById("text").value="";
    document.getElementById("amount").value="";
}

function updateUI(){

    const list = document.getElementById("list");
    list.innerHTML="";

    let income=0;
    let expense=0;

    transactions.forEach((item)=>{

        const li=document.createElement("li");

        li.innerHTML=
        `${item.text}
        <span>${item.type==="income"?"+":"-"}Rp${item.amount}</span>`;

        list.appendChild(li);

        if(item.type==="income"){
            income+=item.amount;
        }else{
            expense+=item.amount;
        }

    });

    document.getElementById("income").innerText="Rp"+income;
    document.getElementById("expense").innerText="Rp"+expense;
    document.getElementById("balance").innerText="Rp"+(income-expense);

}