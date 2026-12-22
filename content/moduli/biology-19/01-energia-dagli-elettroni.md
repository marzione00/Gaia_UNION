---
id: m01
titolo: Energia dagli elettroni
sottotitolo: Coppie redox, potenziali di riduzione ed energia libera
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: ossidoriduzione; coppia redox; potenziale di riduzione; energia libera; ATP; gradiente protonico
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §25.1; D. L. Nelson, M. M. Cox, Lehninger Principles of Biochemistry, 7ª ed., capitolo 13; Libro della galassia, capitolo «Respirazione, fermentazione e chemiosintesi», sezione Energia dagli elettroni
c-gr: g/9.81
---

Il laboratorio di {{colonia}} occupa il livello inferiore del modulo tecnico, accanto ai bioreattori, e il registro delle rese si apre con la tabella dei potenziali.

## La reazione di base {#base}

| Termine | Definizione |
|---|---|
| ossidazione | perdita di elettroni |
| riduzione | acquisto di elettroni |
| coppia redox | forma ossidata e forma ridotta della stessa sostanza |
| donatore di elettroni | sostanza che viene ossidata |
| accettore di elettroni | sostanza che viene ridotta |

La terza riga introduce l'oggetto con cui si ragiona in bioenergetica: ogni trasferimento di elettroni coinvolge due coppie, una che si ossida e una che si riduce.

| Coppia redox | Potenziale di riduzione |
|---|---|
| ossigeno e acqua | +0,82 volt |
| nitrato e nitrito | +0,43 volt |
| ferro trivalente e bivalente | +0,77 volt a pH 2, +0,20 a pH 7 |
| solfato e idrogeno solforato | −0,22 volt |
| anidride carbonica e metano | −0,24 volt |
| protoni e idrogeno molecolare | −0,41 volt |

La prima riga porta il potenziale più alto dell'elenco, e per questo l'ossigeno è l'accettore che rende di più; l'ultima riga porta il più basso, e per questo l'idrogeno è il donatore più generoso.

::: figura libro-torre
{"w":760,"h":480,"items":[{"t":"line","p":[330,50.0,330,435.7],"c":"ax","w":2},{"t":"line","p":[320,418.3,330,418.3],"c":"force3","w":2},{"t":"text","p":[314,422.3],"s":"O₂ / H₂O   +0,82","c":"force3","size":11,"a":"end"},{"t":"line","p":[320,302.3,330,302.3],"c":"force3","w":2},{"t":"text","p":[314,306.3],"s":"NO₃⁻ / NO₂⁻   +0,42","c":"force3","size":11,"a":"end"},{"t":"line","p":[320,125.4,330,125.4],"c":"muted","w":2},{"t":"text","p":[314,129.4],"s":"piruvato / lattato   −0,19","c":"muted","size":11,"a":"end"},{"t":"line","p":[320,87.7,330,87.7],"c":"force","w":2},{"t":"text","p":[314,91.7],"s":"NAD⁺ / NADH   −0,32","c":"force","size":11,"a":"end"},{"t":"line","p":[330,395.1,340,395.1],"c":"force3","w":2},{"t":"text","p":[356,399.1],"s":"NO₃⁻ / N₂   +0,74","c":"force3","size":11,"a":"start"},{"t":"line","p":[330,189.2,340,189.2],"c":"muted","w":2},{"t":"text","p":[356,193.2],"s":"fumarato / succinato   +0,03","c":"muted","size":11,"a":"start"},{"t":"line","p":[330,116.7,340,116.7],"c":"force4","w":2},{"t":"line","p":[340,116.7,352,122.7],"c":"muted","w":1},{"t":"text","p":[356,126.7],"s":"SO₄²⁻ / HS⁻   −0,22","c":"force4","size":11,"a":"start"},{"t":"line","p":[330,110.9,340,110.9],"c":"force4","w":2},{"t":"line","p":[340,110.9,352,88.9],"c":"muted","w":1},{"t":"text","p":[356,92.9],"s":"CO₂ / CH₄   −0,24","c":"force4","size":11,"a":"start"},{"t":"line","p":[330,61.6,340,61.6],"c":"force","w":2},{"t":"text","p":[356,65.6],"s":"H⁺ / H₂   −0,41","c":"force","size":11,"a":"start"},{"t":"arrow","p":[560,87.7,560,412.3],"c":"force2","w":1.8,"head":8},{"t":"text","p":[570,253.0],"s":"ΔE = 1,14 V","c":"force2","size":12,"a":"start"},{"t":"text","p":[570,271.0],"s":"dal NADH all'ossigeno","c":"force2","size":11,"a":"start"},{"t":"text","p":[330,30],"s":"potenziale più negativo: donatori","c":"ax","size":11},{"t":"text","p":[330,457.7],"s":"potenziale più positivo: accettori","c":"ax","size":11}]}
---
La torre degli elettroni: coppie di ossidoriduzione ordinate secondo il potenziale standard a pH $7$. Un donatore in alto può cedere elettroni a un accettore più in basso; l'energia liberata è proporzionale al dislivello. L'ossigeno è l'accettore più energetico fra quelli usati dalla vita.
:::

## Dal potenziale all'energia {#energia}

La differenza di potenziale fra due coppie determina l'energia libera disponibile:

$$\Delta G^{\circ\prime}=-nF\,\Delta E^{\circ\prime}$$

con $n$ numero di elettroni trasferiti e $F$ costante di Faraday, pari a 96 485 coulomb per mole.

| Reazione | $\Delta E^{\circ\prime}$ | Elettroni | Energia libera |
|---|---|---|---|
| idrogeno con ossigeno | 1,23 volt | 2 | −237 kilojoule per mole |
| idrogeno con nitrato | 0,84 volt | 2 | −162 |
| idrogeno con solfato | 0,19 volt | 2 | −37 |
| idrogeno con anidride carbonica | 0,17 volt | 2 | −33 |

La prima riga rende sette volte più della terza a parità di donatore, e la differenza spiega perché gli organismi che dispongono di ossigeno prevalgano su quelli che devono accontentarsi del solfato.

| Grandezza | Valore |
|---|---|
| energia per idrolizzare una molecola di ATP | circa 50 kilojoule per mole in cellula |
| valore in condizioni standard | 30,5 kilojoule per mole |
| differenza | dovuta alle concentrazioni cellulari effettive |

La terza riga introduce il tema che il capitolo sviluppa a lungo: i valori standard sono riferimenti, e le condizioni reali li modificano in misura spesso decisiva.

## L'ATP {#atp}

| Funzione dell'ATP | Contenuto |
|---|---|
| valuta energetica comune | collega reazioni che liberano energia a quelle che ne richiedono |
| sintesi per fosforilazione a livello di substrato | direttamente in una reazione |
| sintesi per fosforilazione ossidativa | attraverso un gradiente protonico |
| rinnovo rapido | ogni molecola viene riciclata migliaia di volte al giorno |

La terza riga è il meccanismo che rende la respirazione tanto più efficiente della fermentazione, perché il gradiente protonico consente di raccogliere l'energia di un salto di potenziale grande in molte unità piccole.

| Grandezza del gradiente protonico | Valore tipico |
|---|---|
| differenza di pH attraverso la membrana | 0,5-1 unità |
| differenza di potenziale elettrico | 120-180 millivolt |
| forza protonmotrice complessiva | circa 200 millivolt |
| protoni per molecola di ATP sintetizzata | da 3 a 4 |

L'ultima riga fissa il cambio della valuta: la cellula accumula protoni e ne spende tre o quattro per ogni ATP, quindi il rendimento dipende dal numero di protoni che la catena di trasporto riesce a pompare.

## Le rese a confronto {#rese}

| Processo | ATP per molecola di glucosio |
|---|---|
| glicolisi | 2 |
| fermentazione, totale | 2 |
| respirazione aerobica | da 30 a 32 |
| respirazione con nitrato | circa 26 |
| respirazione con solfato | da 2 a 4, con altri donatori |

La terza riga eccede la seconda di un fattore quindici, e il capitolo dedica due sezioni alla ragione di questa differenza.

| Grandezza | Valore |
|---|---|
| energia contenuta in una mole di glucosio | 2 870 kilojoule |
| energia conservata in 32 ATP | circa 1 600 kilojoule |
| rendimento | 56 per cento |

La terza riga è il rendimento della respirazione aerobica, superiore a quello di gran parte dei motori costruiti, e il resto dell'energia viene dissipato come calore.

::: figura libro-bilancio
{"w":820,"h":305,"items":[{"t":"axes","o":[80,270],"x":[720,"glucosio consumato, mmol"],"y":[260,"ATP ottenuto, mmol"],"sx":50,"sy":0.75,"xt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]],"yt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"],[300,"300"]]},{"t":"plot","o":[80,270],"sx":50,"sy":0.75,"pts":[[0,0],[10,300]],"c":"force2","w":2.6},{"t":"plot","o":[80,270],"sx":50,"sy":0.75,"pts":[[0,0],[10,20]],"c":"force","w":2.6},{"t":"circle","p":[180,225.0,5],"c":"force2"},{"t":"circle","p":[180,267.0,5],"c":"force"},{"t":"text","p":[190,229.0],"s":"60 mmol","c":"force2","size":11,"a":"start"},{"t":"text","p":[186,257.0],"s":"4 mmol","c":"force","size":11,"a":"start"},{"t":"text","p":[574,35.0],"s":"respirazione, 30 ATP per glucosio","c":"force2","size":11,"a":"end"},{"t":"text","p":[574,245.0],"s":"fermentazione, 2 ATP per glucosio","c":"force","size":11,"a":"end"}]}
---
ATP ottenuto in funzione del glucosio consumato, con la resa della respirazione aerobica, circa $30$ ATP per glucosio, e quella della fermentazione, $2$. Per ottenere la stessa quantità di ATP un organismo che fermenta deve consumare circa quindici volte più glucosio.
:::

## I donatori dei camini {#camini}

| Sostanza | Concentrazione nei fluidi del campo settentrionale |
|---|---|
| idrogeno molecolare | 2,8 millimoli per litro |
| idrogeno solforato | 5,1 millimoli per litro |
| ferro bivalente | 0,9 millimoli per litro |
| metano | 0,4 millimoli per litro |

La prima riga è il donatore con il potenziale più favorevole, e il programma ne misura la concentrazione a ogni campionamento perché da essa dipende l'energia disponibile.

Steinmann annota nel registro delle rese che il campo di camini offre donatori in abbondanza e che la questione interessante riguarda gli accettori, scarsi in un'atmosfera priva di ossigeno.

## Perché i potenziali si sommano così {#sommano}

| Convenzione | Contenuto |
|---|---|
| potenziale di riduzione | si riferisce sempre alla semireazione scritta come riduzione |
| coppia che si riduce | fornisce il potenziale con il proprio segno |
| coppia che si ossida | fornisce il potenziale con il segno invertito |
| differenza da usare nella formula | potenziale dell'accettore meno quello del donatore |

La quarta riga è la regola operativa, e il registro delle rese la riporta in apertura perché un errore di segno produce energie positive dove dovrebbero essere negative.

| Esempio | Accettore | Donatore | Differenza |
|---|---|---|---|
| respirazione aerobica dell'idrogeno | +0,82 | −0,41 | 1,23 volt |
| riduzione del solfato con idrogeno | −0,22 | −0,41 | 0,19 volt |
| ossidazione del solfuro con ossigeno | +0,82 | −0,22 | 1,04 volt |

La terza riga descrive il metabolismo dei solfobatteri ossidanti, che userebbero l'idrogeno solforato dei camini se disponessero di ossigeno.

| Grandezza | Valore |
|---|---|
| energia dell'ossidazione del solfuro con ossigeno | −201 kilojoule per mole |
| energia della stessa ossidazione con nitrato | −125 kilojoule per mole |
| rapporto | 1,6 |

L'ultima riga mostra che il nitrato è un buon sostituto dell'ossigeno quando questo manca, e i reattori di {{colonia}} lo impiegano proprio per questa ragione.

## Le condizioni standard {#standard}

| Condizione standard biochimica | Valore |
|---|---|
| concentrazione dei soluti | 1 molare |
| pressione dei gas | 1 bar |
| pH | 7 |
| temperatura | 25 gradi |

La prima riga è la più lontana dalle condizioni reali: nelle cellule e nei fluidi naturali le concentrazioni stanno fra il micromolare e il millimolare, cioè da mille a un milione di volte inferiori.

| Effetto sulle energie | Contenuto |
|---|---|
| concentrazioni basse dei reagenti | riducono l'energia disponibile |
| concentrazioni basse dei prodotti | la aumentano |
| correzione complessiva | può superare le decine di kilojoule |

La terza riga è la ragione per cui il capitolo dedica una sezione intera al quoziente di reazione, e il registro delle rese riporta per ogni metabolismo il valore standard e quello corretto.

## I reattori della colonia {#reattori}

| Reattore | Accettore impiegato | Funzione |
|---|---|---|
| R-1 | ossigeno dai fotobioreattori | ossidazione dei reflui organici |
| R-2 | nitrato | denitrificazione, rimozione dell'azoto |
| R-3 | solfato | trattamento dei residui più ridotti |

La terza riga impiega l'accettore meno favorevole, e il reattore lavora di conseguenza molto più lentamente: il tempo di ritenzione è di diciotto giorni locali contro i tre di R-1.

| Grandezza | R-1 | R-2 | R-3 |
|---|---|---|---|
| tempo di ritenzione | 3 giorni locali | 6 | 18 |
| energia disponibile per elettrone | alta | media | bassa |
| biomassa prodotta per unità di substrato | 0,42 | 0,28 | 0,06 |

L'ultima riga segue l'energia disponibile: con poca energia per elettrone gli organismi ne destinano una frazione minore alla crescita, quindi producono meno biomassa a parità di substrato consumato.

Marescotti annota nel registro delle rese che questa relazione è la ragione pratica per cui R-3 richiede poca manutenzione: produce pochi fanghi, e il poco che produce va rimosso di rado.

## Che cosa il registro annota per ogni metabolismo {#annota}

| Voce | Contenuto |
|---|---|
| semireazioni | donatore e accettore, scritte per esteso |
| elettroni trasferiti | numero per reazione completa |
| energia standard | dalla differenza di potenziale |
| concentrazioni misurate | dei reagenti e dei prodotti |
| energia corretta | con il quoziente di reazione |
| resa in ATP stimata | dal rapporto fra energia e costo di un ATP |

La quinta riga è quella che il programma considera il risultato, e le quattro precedenti sono i dati che la rendono verificabile da chi rilegge.

| Metabolismo | Energia standard | Energia corretta nei camini |
|---|---|---|
| idrogeno con solfato | −37 | −18 |
| idrogeno con anidride carbonica | −33 | −33 |
| solfuro con nitrato | −125 | −97 |

La seconda riga resta invariata perché nei fluidi dei camini il rapporto fra i gas coinvolti è prossimo al valore standard, e il registro annota la coincidenza come un caso fortunato invece che come una regola. Per gli altri due metabolismi la correzione vale rispettivamente diciannove e ventotto kilojoule per mole.

## Le unità e le convenzioni {#unita}

| Grandezza | Unità usata dal registro |
|---|---|
| potenziale di riduzione | volt, a pH 7 |
| energia libera | kilojoule per mole di reazione |
| energia per elettrone | kilojoule per mole di elettroni |
| resa in biomassa | grammi per mole di donatore |

La terza riga è l'unità che consente il confronto fra metabolismi con stechiometrie diverse, e il registro la richiede accanto all'energia per reazione in ogni scheda.

| Metabolismo | Energia per reazione | Elettroni | Energia per elettrone |
|---|---|---|---|
| idrogeno con ossigeno | −237 | 2 | −119 |
| idrogeno con solfato | −37 | 2 | −19 |
| metanogenesi | −131 | 8 | −16 |

La terza riga mostra l'utilità della conversione: la metanogenesi ha un'energia per reazione quattro volte superiore alla solfato-riduzione e un'energia per elettrone inferiore, perché coinvolge otto elettroni invece di due.

## Domande {#esercizi}

::: esercizio Donatore e accettore [base]
Quale coppia dell'elenco è il donatore più generoso e quale l'accettore migliore?
>>> soluzione
L'idrogeno molecolare, con potenziale di −0,41 volt, è il donatore più generoso; l'ossigeno, con +0,82 volt, è l'accettore migliore.
:::

::: esercizio Calcolare l'energia [medio]
Calcola l'energia libera standard per l'ossidazione dell'idrogeno con nitrato.
>>> soluzione
La differenza di potenziale è 0,43 più 0,41, cioè 0,84 volt. Con due elettroni: $\Delta G^{\circ\prime}=-2\cdot 96\,485\cdot 0{,}84=-162$ kilojoule per mole.
:::

::: esercizio Il vantaggio del gradiente [avanzato]
Perché il gradiente protonico rende la respirazione più efficiente della fermentazione?
>>> soluzione
Perché consente di frazionare un salto di potenziale grande in molti passaggi piccoli. Nella fermentazione l'ATP si forma per trasferimento diretto di un gruppo fosfato, quindi ogni reazione produce al massimo una molecola e l'energia in eccesso si disperde. Nella respirazione la catena di trasporto usa l'energia di ciascun passaggio per pompare protoni, e l'ATP sintasi li riconverte in ATP a tre o quattro protoni per molecola, recuperando una frazione molto maggiore dell'energia disponibile.
:::
