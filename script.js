let balance = 0;
function addTransaction(){
    const desc = document.getElementById('desc').value;
    const amount = parseFloat(document.getElementById('amount').value);
    if(desc && !isNaN(amount)){
        balance += amount;
        document.getElementById('balance').innerText = balance;
        const row = document.createElement('tr');
        row.innerHTML = `<td>${desc}</td><td>${amount}</td>`;
        document.getElementById('transTable').appendChild(row);
        document.getElementById('desc').value = '';
        document.getElementById('amount').value = '';
    } else { alert("Enter valid description and amount"); }
}
