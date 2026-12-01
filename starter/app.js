const funkcje = {
  start,
  zbierz,
  przywrocZasilanie,
  Otworzdrzwi,
  rozejrzyj,
  status,
  pomoc 
};

//CORE - END

//INTERAKCJE

// Otwierania drzwi wejściowych
function Otworzdrzwi() {
  if (gracz.koniecgry) {
    alert(
      "Gra skończona, nie możesz wchodzić w interakcje z grą, zacznij nową");
    return;
  }

  if (gracz.pokoj === 7) {
    if (gracz.posiadakarte && gracz.stanzasilania) {
      alert("Otworzyłeś drzwii, to już koniec twojej przygody");
      gracz.koniecgry = true;
      gracz.wygrana = true;
    } else {
      alert("Czegoś ci brakuje do otworzenia tych drzwii, jesteś pewien ze wszystko masz?");
      return;
    }
  } else {
    alert("Co próbujesz otworzyć??, nie jesteś przy wyjściu");
    return;
  }
}

//funckaj ktora pozwala graczowi zbierac przedmioty z pokoji i zabezpicza przez panownym zebraniem :3

function zbierz() {
  if (gracz.koniecgry) {
    alert("Gra skończona, nie możesz wchodzić w interakcje z grą, zacznij nową");
    return;
  }

  // sprawdza obecny pokoj
  const pokoj = pokoje.find((p) => p.id === gracz.pokoj);

  //  czy przxedmiot zostal zebrany w obecnym pokoju
  if (!pokoj.oswietlony) {
    alert("Jest zbyt ciemno aby zebrac przedmioty");
    return;
  }
  let zebrano = false;

  // czy pokoj ma karte
  if (pokoj.karta) {
    gracz.posiadakarte = true;

    for (const p of pokoje) {
      p.karta = false;
    }

    alert("Zebrano kartę.");
    zebrano = true;
  }

  //czy pokoj ma bezpieczik
  if (pokoj.bezpiecznik) {
    gracz.posiadabezpiecznik = true;

    for (const p of pokoje) {
      p.bezpiecznik = false;
    }

    alert("Zebrano bezpiecznik.");
    zebrano = true;
  }

  // czy pokoj ma dodatkowa energie
  if (pokoj.id === 2 && pokoj.Dodatkowaenergia) {
    if (!pokoj.oswietlony) {
      alert("Najpierw musisz włączyć światło, żeby zebrać energię");
      return;
    }

    gracz.energia += 10;

    for (const p of pokoje) {
      p.Dodatkowaenergia = false;
    }

    alert("Zebrano 10 jednostek energii. Masz teraz: " + gracz.energia);
    zebrano = true;
  }

  if (!zebrano) {
    alert("W tym pokoju nie ma");
  }
  else
  {
    gracz.energia--;
  }
}
// reset zasilania w budynku
function przywrocZasilanie() {
  if (gracz.koniecgry) {
    alert(
      "Gra skończona, nie możesz wchodzić w interakcje z grą, zacznij nową");
    return;
  }

  if (gracz.pokoj == 4) {
    if (gracz.stanzasilania) {
      alert("Zasilanie już działa");
      return;
    }

    if (!gracz.posiadabezpiecznik) {
      alert("Nie masz bezpiecznika");
      return;
    }
  } else {
    alert("Zasilanie możesz przywrócić tylko w serwerowni");
    return;
  }

  gracz.posiadabezpiecznik = false;
  gracz.stanzasilania = true;

  for (const pokoj of pokoje) {
    pokoj.oswietlony = true;
  }

  alert(
    "Zasilanie przywrócone. Wszystkie pokoje są oświetlone i drzwi mają energie");
}

// INTERAKCJE - END

//KOMUNIKATY


function rozejrzyj(nowyPokoj = gracz.pokoj) {
  const aktualny_Pokoj = pokoje.find((p) => p.id === nowyPokoj);

  alert(`Jesteś w pomieszczeniu: ${aktualny_Pokoj.nazwa}`);

  if (aktualny_Pokoj.karta) {
    alert("Znalazłeś kartę");
  }

  if (aktualny_Pokoj.bezpiecznik) {
    alert("Znalazłeś bezpiecznik");
  }

  if (aktualny_Pokoj.Dodatkowaenergia) {
    if (aktualny_Pokoj.oswietlony) {
      alert("Znalazleś pakiet energii");
    } else {
      alert("znalazles cos, ale musisz oswietlic ten pokoj");
    }
  }

  odswiezInterfejs();
}

//KOMUNIKATY -  END

// sciana oddzialajaca prace reszty od JT UWU :3

// RUCH

function idz(kierunek) {
  if (gracz.koniecgry) {
    alert("Gra skończona, nie możesz wchodzić w interakcje z grą, zacznij nową");
    return;
  }

  let nastepnyPokoj = gracz.pokoj;

  if (!["prawo", "lewo", "gora", "dol"].includes(kierunek)) {
    alert("Nieznany kierunek");
    return;
  }

  if (kierunek === "prawo") {
    if (gracz.pokoj === 2) {
      nastepnyPokoj += 3;
    } else if (![3, 4, 6].includes(gracz.pokoj)) {
      nastepnyPokoj++;
    }
  } else if (kierunek === "lewo") {
    if (gracz.pokoj === 5) {
      nastepnyPokoj -= 3;
    } else if (![1, 3, 4].includes(gracz.pokoj)) {
      nastepnyPokoj--;
    }
  } else if (kierunek === "gora") {
    if (gracz.pokoj === 2 || gracz.pokoj === 6) {
      nastepnyPokoj++;
    } else if (gracz.pokoj === 4) {
      nastepnyPokoj -= 2;
    }
  } else if (kierunek === "dol") {
    if (gracz.pokoj === 2) {
      nastepnyPokoj += 2;
    } else if (gracz.pokoj === 3) {
      nastepnyPokoj--;
    }
  }

  if (
    nastepnyPokoj === gracz.pokoj ||
    !pokoje.some((p) => p.id === nastepnyPokoj)
  ) {
    alert("Napotkałeś ścianę.");
    return;
  }

  gracz.pokoj = nastepnyPokoj;
  gracz.energia--;

  poziomenergii();

  if (!gracz.koniecgry) {
    rozejrzyj();
  }
}


// :3 
// RUCH - END

// Odświeżanie interfejsu
function odswiezInterfejs() {

    // Aktualizacja mapy
      for (const p of pokoje) {

        const pole = document.getElementById("pokoj-" + p.id);

        pole.classList.remove("aktywny", "ciemny", "odblokowany");

        if (p.id === gracz.pokoj) {
            pole.classList.add("aktywny");
        }

        if (!p.oswietlony) {
            pole.classList.add("ciemny");
        }

        if (p.oswietlony) {
            pole.classList.add("odblokowany");
        }
    }


    // Koniec gry
    if (gracz.koniecgry) {
        alert(
            gracz.wygrana
                ? "GRATULACJE! Udało ci się uciec!"
                : "KONIEC GRY! Spróbuj ponownie."
        );
    }
}


document.getElementById("potwierdzAkcja").addEventListener("click", function(event) {
  event.preventDefault();
  let komenda = document.getElementById("akcja").value;
  if(komenda == '')
  {
    alert("Nie można wykonać tej komendy. Powód: Pusta wartość");
  }
  else if(funkcje[komenda])
  {
    funkcje[komenda]();
  }
  else
  {
    alert("Nie można wykonać tej komendy. Powód: Taka komenda nie istnieje");
  }
  document.getElementById("akcja").value = '';
});
// Uruchomienie gry
start();
odswiezInterfejs();