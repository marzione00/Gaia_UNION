---
id: m17
titolo: Relazione sulla copiatura nelle vene profonde
sottotitolo: Dati della quinta stagione, con le raccomandazioni
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:sonda
concetti: copiatura su stampo; precisione di copiatura; nucleotidi attivati; soglia d'errore
fonti: Relazione del programma sull'RNA, quinta stagione; J. Attwater et al., Nature Communications 1, 76 (2010); Libro della galassia, capitolo «Il mondo a RNA», sezione Ribozimi che copiano l'RNA
c-gr: g/9.81
c-co2p: 100*co2
---

La sonda perforante installata sulla piana orientale raggiunge i quattro metri, e la quinta stagione ha usato i suoi pozzi per raggiungere le vene di salamoia profonde individuate dal campione anomalo della stagione precedente.

Il modulo riporta la relazione conclusiva nella forma in cui è stata depositata.

## Oggetto {#oggetto}

Verificare se una fase liquida concentrata e stabile sostenga la copiatura su stampo meglio del ciclaggio termico, e misurare la lunghezza massima raggiungibile.

## Condizioni {#condizioni}

| Parametro | Vene profonde | Fratture superficiali |
|---|---|---|
| profondità | 2,6-3,8 m | 0,2-1,8 m |
| temperatura | da −19 a −16 °C, stabile | da −28 a +4 °C, ciclica |
| frazione liquida | 0,6-1,1 % | da 0 a 14 % |
| concentrazione dei soluti | 90-170 volte | variabile |
| cicli nell'anno locale | 0 | 275 |

L'atmosfera locale, con {{co2p|1}} per cento di anidride carbonica e una pressione di {{pBar|3}} bar, fa evaporare in poche ore l'acqua pura esposta, quindi tutte le fasi liquide stabili delle piane sono salamoie.

## Risultati {#risultati}

| Durata dell'esposizione | Lunghezza media, vene | Lunghezza media, fratture |
|---|---|---|
| 30 giorni | 12 | 8 |
| 90 giorni | 23 | 17 |
| 180 giorni | 31 | 24 |
| 274 giorni, un anno | 36 | 26 |

Le vene superano le fratture di circa il quaranta per cento a ogni durata, e il vantaggio si mantiene per tutto l'anno.

| Grandezza misurata nelle vene | Valore |
|---|---|
| lunghezza massima osservata | 48 |
| precisione per nucleotide | 0,972 |
| frazione di copie esatte a L = 36 | 0,36 |
| stampi integri dopo un anno | 31 % |
| nucleotidi attivati residui | 44 % |

La quarta riga spiega il vantaggio: nelle vene gli stampi si conservano al trentuno per cento contro il quattro delle fratture, perché la temperatura resta bassa e costante.

## Analisi {#analisi}

La copiatura nelle vene è limitata dalla velocità invece che dalla degradazione.

| Regime | Fattore limitante | Prova |
|---|---|---|
| fratture superficiali | degradazione degli stampi | stampi residui al 4 % |
| vene profonde | velocità di reazione | stampi residui al 31 %, monomeri al 44 % |

Nelle vene restano sia stampi sia monomeri, quindi a fine anno la reazione è ancora in corso, e procede lentamente perché la temperatura è bassa.

La velocità misurata vale 0,13 nucleotidi al giorno, contro i 2,4 di un termostato a quattro gradi, cioè diciotto volte meno.

$$v = \frac{36\ \text{nucleotidi}}{274\ \text{giorni}} = 0{,}13\ \text{nucleotidi/giorno}$$

Il confronto quantifica il compromesso: il freddo conserva gli stampi e rallenta la copiatura, e nelle vene il primo effetto prevale perché la durata disponibile è lunga.

## Confronto con la soglia {#soglia}

Con precisione 0,972 e vantaggio selettivo stimato 5, la soglia d'errore vale

$$L < \frac{\ln 5}{1 - 0{,}972} = \frac{1{,}61}{0{,}028} = 57$$

La lunghezza massima osservata, quarantotto nucleotidi, è sotto la soglia ma vicina, quindi le vene si avvicinano al limite di informazione conservabile senza catalisi.

Il risultato è il migliore ottenuto dal programma e resta lontano dai duecento nucleotidi che servirebbero per un ribozima polimerasi.

## Raccomandazioni {#raccomandazioni}

**Prima.** Concentrare la sesta stagione sulle vene fra meno sedici e meno dodici gradi, dove la velocità sarebbe maggiore di circa una volta e mezza, con una perdita di stampi accettabile.

**Seconda.** Introdurre nelle vene un catalizzatore minerale, perché il limite ora è cinetico e un catalizzatore agirebbe proprio su quello.

**Terza.** Misurare la precisione in funzione della temperatura, perché il calcolo della soglia usa un valore medio mentre la precisione dipende dalla temperatura.

**Quarta.** Estendere l'esposizione a tre anni locali su un sottoinsieme di campioni, per verificare se la lunghezza continui a crescere oltre i quarantotto nucleotidi.

La seconda raccomandazione è quella su cui la relazione insiste, perché cambia il fattore limitante invece di ottimizzare entro quello attuale.

## Domande {#esercizi}

::: esercizio La velocità [base]
Trentasei nucleotidi in 274 giorni: quale velocità media?
>>> soluzione
$36/274 = 0{,}13$ nucleotidi al giorno.
:::

::: esercizio Il fattore limitante [medio]
Come si stabilisce che nelle vene il limite è cinetico?
>>> soluzione
Dal fatto che a fine anno restano il trentuno per cento degli stampi e il quarantaquattro dei monomeri, quindi la reazione ha ancora materiale e avanza poco per lentezza.
:::

::: esercizio La soglia raggiunta [avanzato]
La lunghezza osservata è vicina alla soglia. Perché questo cambia le priorità del programma?
>>> soluzione
Perché finché la lunghezza osservata resta molto sotto la soglia, i miglioramenti possibili riguardano la meccanica della copiatura, cioè processività, velocità e conservazione degli stampi, e si ottengono scegliendo meglio l'ambiente. Una volta che la lunghezza si avvicina alla soglia, quei miglioramenti smettono di pagare: anche una copiatura perfettamente processiva perderebbe l'informazione, perché la frazione di copie esatte scende sotto il valore che la selezione può compensare.
:::
