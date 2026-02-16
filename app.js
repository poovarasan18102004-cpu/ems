
/*document.getElementById("sum").addEventListener('click', function () {
    const a = parseFloat(document.getElementById("number1").value.trim());
    const b = parseFloat(document.getElementById("number2").value.trim());

    if (isNaN(a) || isNaN(b)) {
        document.getElementById("ansr").textContent = "Please enter valid numbers!";
        return;
    }

    const sum = a + b;
    document.getElementById("ansr").textContent = "Sum: " + sum;
});
document.getElementById("subtract").addEventListener('click',function(){
    const a=parseFloat(document.getElementById("number1").value.trim());
    const b=parseFloat(document.getElementById("number2").value.trim());
    if(isNaN(a) || isNaN(b)){
        document.getElementById('ansr').textContent='please enter valid number!';
        return;
    }
    const sub=a-b;
    document.getElementById('ansr').textContent=sub;
})*/
function x(){

 for(let i=1;i<=10;i++){
    setTimeout( function(){
        console.log(i);
    },i*1000);
 }}
 console.log("namaste javascript");
 x();