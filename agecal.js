function calculate(){
const password=document.getElementById('password').value;
if(password===""){
    document.getElementById('result').textContent="Please Enter Your Birhtday:";
    return;
}
const datebirth=new Date(password);
const today=new Date();
const diff_ms = today.getTime() - datebirth.getTime();
    const ms_per_year = 1000 * 60 * 60 * 24 * 365.25; 
    const age = Math.floor(diff_ms / ms_per_year);
    document.getElementById('result').textContent = `You are ${age} years old.`;

}