const amounts = [...document.querySelectorAll(".amount")];
const custom = document.getElementById("customAmount");
const total = document.getElementById("total");
const toast = document.getElementById("toast");
let selected = 10;
function money(value){ total.textContent = Number(value).toLocaleString("pl-PL",{minimumFractionDigits:2,maximumFractionDigits:2})+" zł"; }
function notify(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2800);}
amounts.forEach(button=>button.addEventListener("click",()=>{
  amounts.forEach(item=>item.classList.remove("active"));
  button.classList.add("active"); selected=Number(button.dataset.value); custom.value=""; money(selected);
}));
custom.addEventListener("input",()=>{
  amounts.forEach(item=>item.classList.remove("active"));
  if(custom.value!==""){selected=Math.max(0,Math.min(500,Number(custom.value)));money(selected);}
});
document.getElementById("checkout").addEventListener("click",()=>{
  const nick=document.getElementById("nickname").value.trim();
  if(!/^[A-Za-z0-9_]{3,16}$/.test(nick)){notify("Wpisz poprawny nick Minecraft (3–16 znaków).");return;}
  if(!Number.isFinite(selected)||selected<1||selected>500){notify("Wybierz kwotę od 1 do 500 zł.");return;}
  notify("To wersja demonstracyjna — operator płatności nie jest jeszcze podłączony.");
});
document.getElementById("copyIp").addEventListener("click",async()=>{
  const ip=document.getElementById("serverIp").textContent;
  try{await navigator.clipboard.writeText(ip);notify("Skopiowano IP serwera!");}
  catch(e){notify("IP serwera: "+ip);}
});
document.getElementById("discordLink").addEventListener("click",e=>{e.preventDefault();notify("Wstaw tutaj zaproszenie na Discorda.");});