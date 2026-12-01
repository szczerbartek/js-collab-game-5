//OBIEKTY
// obiekt gracza
var gracz = {
  pokoj: 1,
  energia: 20,
  posiadakarte: false,
  posiadabezpiecznik: false,
  stanzasilania: false,
  koniecgry: false,
  wygrana: false,
};

//obiekt pokoju
const pokoje = [
  {
    id: 1,
    nazwa: "Wejście",
    oswietlony: true,
    karta: false,
    bezpiecznik: false,
  },
  {
    id: 2,
    nazwa: "Ochrona",
    oswietlony: false,
    karta: false,
    bezpiecznik: false,
    Dodatkowaenergia: true,
  },
  {
    id: 3,
    nazwa: "Sekretariat",
    oswietlony: true,
    karta: true,
    bezpiecznik: false,
  },
  {
    id: 4,
    nazwa: "Serwerownia",
    oswietlony: true,
    karta: false,
    bezpiecznik: false,
  },
  {
    id: 5,
    nazwa: "Magazyn",
    oswietlony: true,
    karta: false,
    bezpiecznik: true,
  },
  {
    id: 6,
    nazwa: "Korytarz",
    oswietlony: false,
    karta: false,
    bezpiecznik: false,
  },
  {
    id: 7,
    nazwa: "Wyjście",
    oswietlony: true,
    karta: false,
    bezpiecznik: false,
  },
];

//OBIKETY - END

//CORE

// Funkcja start rozpoczyne gre, ustawia wartosci domyslne gry i ustawia
function start() {
  gracz.pokoj = 1;
  gracz.energia = 20;
  gracz.posiadakarte = false;
  gracz.posiadabezpiecznik = false;
  gracz.stanzasilania = false;
  gracz.koniecgry = false;
  gracz.wygrana = false;

  //ustawienia domyslne dla pokoji
  for (const pokoj of pokoje) {
    pokoj.karta = pokoj.id === 3;
    pokoj.bezpiecznik = pokoj.id === 5;
    pokoj.oswietlony = pokoj.id !== 2 && pokoj.id !== 6;

    if (pokoj.id === 2) {
      pokoj.Dodatkowaenergia = true;
    }
  }

  alert("Ucieczka z Serwerowni v2. Początkowa energia: " + gracz.energia + "." );
  pomoc();
}

// Sprawdza stan energi gracza i blokuje gre jezeli stan energi jest na 0
function poziomenergii() {
  if (gracz.koniecgry) {
    return;
  }

  if (gracz.energia <= 0) {
    gracz.energia = 0;
    gracz.wygrana = false;
    gracz.koniecgry = true;
    alert(
      "Przegrana, Skończyła ci się energia i to już koniec, zacznij gre od nowa komędą start() ");
  }
}

function status() {
  const pokoj = pokoje.find((p) => p.id === gracz.pokoj);
  const nazwa = pokoj.nazwa;
  
  alert("Status gry:");
  alert("Aktualny pokój: " + gracz.pokoj + " " + nazwa);
  alert("Aktualna energia: " + gracz.energia + " : " + (gracz.energia/20)*100 + " %");

  alert("Czy posiadasz kartę: " + (gracz.posiadakarte ? "tak" : "nie"));
  alert("Czy posiadasz bezpiecznik: " + (gracz.posiadabezpiecznik ? "tak" : "nie"));
  alert("Czy zasilanie działa: " + (gracz.stanzasilania ? "tak" : "nie"));

  if (gracz.koniecgry) {
    alert("Stan gry: " + (gracz.wygrana ? "Wygrana :3" : "Przegrana"));
  } else {
    alert("Stan gry: Trwa...");
  }
}


function pomoc() {
  alert('start - rozpoczyna grę od nowa i resetuje wszystkie postępy\nPoruszasz się strzałkami pod mapą. Każdy ruch kosztuje energię, nie jeżeli napotykaz na ścianę.\nzbierz - podnosi przedmiot (kartę, bezpiecznik lub baterię) leżący w pokoju.\nprzywrocZasilanie - wkłada bezpiecznik i włącza prąd. Działa tylko w serwerowni.\nOtworzdrzwi - otwiera drzwi wyjściowe. Potrzebujesz karty i działającego zasilania, musisz stać w pokoju Wyjście; Wszystkie warunki musza zostac spełnione (karta + zasilanie).\nrozejrzyj - opisuje aktualny pokój i widoczne przedmioty.\nstatus - pokazuje energię, posiadane przedmioty, stan zasilania i stan gry.\nUWAGA: gdy energia spadnie do 0, przegrywasz.');
}