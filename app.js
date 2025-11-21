let buton = document.getElementById("hesapla");

buton.addEventListener("click", ()=>{
    let vize = Number(document.getElementById("vize").value);
    let final = Number(document.getElementById("final").value);

    let not = vize*0.4 + final*0.6;

    document.getElementById("sonuc").innerText = `Hesaplanan not = ${not}`;
});
