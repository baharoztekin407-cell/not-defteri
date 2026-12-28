
/*  HTML ELEMANLARINI SEÇME*/

const notBaslik = document.getElementById("notBaslik");
const notIcerik = document.getElementById("notIcerik");
const notRengi = document.getElementById("notRengi");
const notResmi = document.getElementById("notResmi");

const notEkleBtn = document.getElementById("notEkleBtn");
const notListesi = document.getElementById("notListesi");
const toplamNotSayisi = document.getElementById("toplamNotSayisi");

const notAra = document.getElementById("notAra");
const aramaBtn = document.getElementById("aramaBtn");

const kalinBtn = document.getElementById("kalinBtn");
const italikBtn = document.getElementById("italikBtn");
const altiCiziliBtn = document.getElementById("altiCiziliBtn");


/*  NOTLARI LOCALSTORAGE'DAN ALMA*/

let notlar = JSON.parse(localStorage.getItem("notlar")) || [];

let duzenlenenNotId = null;


/*  NOTLARI KAYDETME */

function notlariKaydet() {

    localStorage.setItem("notlar", JSON.stringify(notlar));

}


/*   TOPLAM NOT SAYISINI GÜNCELLEME*/

function toplamNotGuncelle() {

    toplamNotSayisi.textContent = notlar.length;

}


/* YAZI BİÇİMLENDİRME*/

function yaziBicimlendir(bicim) {

    notIcerik.focus();

    const secim = window.getSelection();

    if (secim.toString().length === 0) {
        return;
    }

    document.execCommand(bicim, false, null);

}

kalinBtn.addEventListener("click", function () {

    yaziBicimlendir("bold");

});

italikBtn.addEventListener("click", function () {

    yaziBicimlendir("italic");

});

altiCiziliBtn.addEventListener("click", function () {

    yaziBicimlendir("underline");

});


/*  NOTLARI EKRANDA GÖSTERME */

function notlariGoster(liste = notlar) {

    notListesi.innerHTML = "";

    if (liste.length === 0) {

        notListesi.innerHTML = `
            <p id="bosNotMesaji">
                Henüz kayıtlı notun bulunmuyor.
            </p>
        `;

        return;
    }

    liste.forEach(function (not) {

        const notKarti = document.createElement("div");

        notKarti.classList.add("not-karti");

        notKarti.style.backgroundColor = not.renk;

        notKarti.innerHTML = `

            <h3>${not.baslik}</h3>

            <div class="not-metin">${not.icerik}</div>

            ${not.resim ? `<img src="${not.resim}" alt="Not resmi">` : ""}

            <div class="not-islemleri">

                <button class="duzenle-btn" data-id="${not.id}">
                    Düzenle
                </button>

                <button class="sil-btn" data-id="${not.id}">
                    Sil
                </button>

            </div>

        `;

        notListesi.appendChild(notKarti);

    });

}


/*   YENİ NOT EKLEME VE NOT GÜNCELLEME */

notEkleBtn.addEventListener("click", function () {

    const baslik = notBaslik.value.trim();
    const icerik = notIcerik.value.trim();

    if (baslik === "" || icerik === "") {

        alert("Lütfen not başlığını ve içeriğini doldur.");

        return;
    }

    const resimDosyasi = notResmi.files[0];

    if (resimDosyasi && !resimDosyasi.type.startsWith("image/")) {

        alert("Lütfen geçerli bir resim dosyası seç.");

        return;
    }

    function notuKaydet(resim) {

        if (duzenlenenNotId !== null) {

            const not = notlar.find(function (item) {

                return item.id === duzenlenenNotId;

            });

            if (not) {

                not.baslik = baslik;
                not.icerik = icerik;
                not.renk = notRengi.value;

                if (resim !== null) {
                    not.resim = resim;
                }

            }

            duzenlenenNotId = null;

            notEkleBtn.textContent = "+ Not Ekle";

        } else {

            const yeniNot = {

                id: Date.now(),

                baslik: baslik,

                icerik: icerik,

                renk: notRengi.value,

                resim: resim

            };

            notlar.push(yeniNot);

        }

        notlariKaydet();

        notlariGoster();

        toplamNotGuncelle();

        notFormunuTemizle();

    }

    if (resimDosyasi) {

        const okuyucu = new FileReader();

        okuyucu.onload = function (event) {

            notuKaydet(event.target.result);

        };

        okuyucu.readAsDataURL(resimDosyasi);

    } else {

        notuKaydet(null);

    }

});


/*NOT FORMUNU TEMİZLEME */

function notFormunuTemizle() {

    notBaslik.value = "";

    notIcerik.value = "";

    notRengi.value = "#ffffff";

    notResmi.value = "";

}


/*   NOT SİLME VE DÜZENLEME*/

notListesi.addEventListener("click", function (event) {

    const tiklananId = Number(event.target.dataset.id);

    if (event.target.classList.contains("sil-btn")) {

        const onay = confirm("Bu notu silmek istediğine emin misin?");

        if (onay) {

            notlar = notlar.filter(function (not) {

                return not.id !== tiklananId;

            });

            notlariKaydet();

            notlariGoster();

            toplamNotGuncelle();

        }

    }


    if (event.target.classList.contains("duzenle-btn")) {

        const secilenNot = notlar.find(function (not) {

            return not.id === tiklananId;

        });

        if (secilenNot) {

            notBaslik.value = secilenNot.baslik;

            notIcerik.value = secilenNot.icerik;

            notRengi.value = secilenNot.renk;

            notResmi.value = "";

            duzenlenenNotId = tiklananId;

            notEkleBtn.textContent = "Notu Güncelle";

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }

    }

});


/*   NOT ARAMA */

function notAraFonksiyonu() {

    const arananKelime = notAra.value.toLocaleLowerCase("tr-TR");

    const filtrelenmisNotlar = notlar.filter(function (not) {

        return (

            not.baslik.toLocaleLowerCase("tr-TR").includes(arananKelime) ||

            not.icerik.toLocaleLowerCase("tr-TR").includes(arananKelime)

        );

    });

    notlariGoster(filtrelenmisNotlar);

}

aramaBtn.addEventListener("click", notAraFonksiyonu);

notAra.addEventListener("input", notAraFonksiyonu);


/*SAYFA AÇILDIĞINDA NOTLARI YÜKLEME*/

notlariGoster();

toplamNotGuncelle();
