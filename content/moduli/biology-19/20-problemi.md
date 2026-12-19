---
id: m20
titolo: Problemi
sottotitolo: Esercizi su potenziali, rese, quoziente di reazione e soglia
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: ossidoriduzione; coppia redox; potenziale di riduzione; energia libera; ATP; glicolisi; fermentazione; respirazione aerobica; accettore finale di elettroni; respirazione anaerobica; chemiosintesi; quoziente di reazione; soglia energetica minima; resa in ATP
fonti: D. L. Nelson, M. M. Cox, Lehninger Principles of Biochemistry, 7ª ed., esercizi dei capitoli 13-19; Libro della galassia, capitolo «Respirazione, fermentazione e chemiosintesi», sezione Esercizi
c-gr: g/9.81
c-dayh: dayH
---

Il relitto del modulo di discesa, a tre chilometri da {{colonia}}, ospita la postazione in cui il programma fa svolgere gli esercizi di fine capitolo.

## I dati di riferimento {#dati}

| Coppia redox | Potenziale di riduzione |
|---|---|
| ossigeno e acqua | +0,82 volt |
| nitrato e nitrito | +0,43 |
| ferro trivalente e bivalente a pH 7 | +0,20 |
| solfato e idrogeno solforato | −0,22 |
| anidride carbonica e metano | −0,24 |
| protoni e idrogeno molecolare | −0,41 |
| NAD⁺ e NADH | −0,32 |

L'ultima riga serve per gli esercizi sulla catena di trasporto, dove il NADH è il donatore iniziale.

| Costante | Valore |
|---|---|
| costante di Faraday | 96 485 coulomb per mole |
| $RT$ a 320 kelvin | 2,66 kilojoule per mole |
| energia per ATP in cellula | 50 kilojoule per mole |
| soglia energetica minima | da 15 a 20 kilojoule per mole |
| giorno locale | {{dayh|1}} ore |

La seconda riga è il fattore che compare nella correzione del quoziente, e il suo prodotto con il logaritmo naturale di dieci vale 6,1 kilojoule per mole.

## Le tabelle degli esercizi {#tabelle}

| Fluido | Idrogeno | Metano | Anidride carbonica |
|---|---|---|---|
| F-1 | 10⁻⁴ bar | 0,1 bar | 0,1 bar |
| F-2 | 3×10⁻⁴ bar | 0,1 bar | 0,1 bar |
| F-3 | 10⁻⁴ bar | 0,9 bar | 0,1 bar |
| F-4 | 10⁻⁵ bar | 0,1 bar | 0,1 bar |

I quattro fluidi differiscono per una grandezza alla volta, e gli esercizi chiedono di valutare l'effetto di ciascuna variazione.

| Reattore | Accettore | Carico | Biomassa per chilogrammo trattato |
|---|---|---|---|
| A | ossigeno | 8,1 chilogrammi al giorno locale | 0,42 |
| B | nitrato | 3,8 | 0,28 |
| C | solfato | 1,5 | 0,06 |

I tre reattori servono agli esercizi sul legame fra energia disponibile e resa in biomassa.

## Avvertenze {#avvertenze}

| Avvertenza | Contenuto |
|---|---|
| segno dell'energia | negativo per le reazioni favorevoli |
| valori standard | vanno dichiarati come tali |
| confronto con la soglia | richiesto in ogni conclusione biologica |
| cifre significative | due o tre |

La terza riga è la regola che il programma applica anche agli esercizi: un'energia calcolata senza il confronto con la soglia non risponde a una domanda biologica.

| Controllo finale | Domanda |
|---|---|
| coerenza del segno | una reazione favorevole dà energia negativa |
| ordine di grandezza | il valore è plausibile per una reazione redox |
| applicabilità | le condizioni corrispondono a quelle dichiarate |

La prima riga è il controllo che gli esercizi fanno fallire più spesso, perché un errore nel verso della differenza di potenziale inverte il segno del risultato.

## Come si presenta una risposta {#risposta}

| Elemento richiesto | Contenuto |
|---|---|
| valore con unità | kilojoule per mole di reazione |
| indicazione delle condizioni | standard oppure effettive |
| confronto con la soglia | per ogni conclusione biologica |
| verifica del segno | una reazione favorevole dà energia negativa |

La terza riga distingue una risposta completa da un calcolo corretto, e il programma la richiede fin dai primi esercizi.

| Errore ricorrente | Frequenza su 61 svolgimenti |
|---|---|
| segno invertito nella differenza di potenziale | 22 |
| valori standard usati come effettivi | 29 |
| coefficiente dell'idrogeno dimenticato nel quoziente | 18 |
| confronto con la soglia omesso | 34 |

L'ultima riga è la più frequente, e il registro delle rese la attribuisce all'abitudine di considerare il calcolo concluso quando il numero è ottenuto.

## Problemi {#esercizi}

::: esercizio Energia dall'ossigeno [base]
Calcola l'energia standard per l'ossidazione dell'idrogeno con ossigeno.
>>> soluzione
$\Delta E^{\circ\prime}=0{,}82-(-0{,}41)=1{,}23$ volt, quindi $\Delta G^{\circ\prime}=-2\cdot 96\,485\cdot 1{,}23=-237$ kilojoule per mole.
:::

::: esercizio Energia dal nitrato [base]
Calcola l'energia standard per l'ossidazione dell'idrogeno con nitrato.
>>> soluzione
$\Delta E^{\circ\prime}=0{,}43+0{,}41=0{,}84$ volt, quindi $-2\cdot 96\,485\cdot 0{,}84=-162$ kilojoule per mole.
:::

::: esercizio Il solfuro con l'ossigeno [medio]
Calcola l'energia standard per l'ossidazione dell'idrogeno solforato con ossigeno.
>>> soluzione
$\Delta E^{\circ\prime}=0{,}82+0{,}22=1{,}04$ volt, quindi $-2\cdot 96\,485\cdot 1{,}04=-201$ kilojoule per mole.
:::

::: esercizio La catena di trasporto [medio]
Quale energia è disponibile fra NADH e ossigeno?
>>> soluzione
$\Delta E^{\circ\prime}=0{,}82+0{,}32=1{,}14$ volt, quindi $-2\cdot 96\,485\cdot 1{,}14=-220$ kilojoule per mole, che la catena converte in dieci protoni pompati.
:::

::: esercizio Quoziente del fluido F-1 [medio]
Calcola il quoziente di reazione per la metanogenesi nel fluido F-1.
>>> soluzione
$Q=p_\mathrm{CH_4}/(p_\mathrm{CO_2}\,p_\mathrm{H_2}^4)=0{,}1/(0{,}1\cdot 10^{-16})=10^{16}$.
:::

::: esercizio Energia nel fluido F-1 [medio]
Calcola l'energia disponibile nel fluido F-1, con energia standard di −131 kilojoule per mole.
>>> soluzione
$\Delta G=-131+2{,}66\cdot\ln 10^{16}=-131+98=-33$ kilojoule per mole.
:::

::: esercizio Più idrogeno [medio]
Ripeti il calcolo per il fluido F-2.
>>> soluzione
$Q=0{,}1/(0{,}1\cdot(3\times10^{-4})^4)=1{,}2\times10^{14}$, quindi $\Delta G=-131+2{,}66\cdot 32{,}5=-45$ kilojoule per mole.
:::

::: esercizio Più metano [medio]
Ripeti il calcolo per il fluido F-3.
>>> soluzione
$Q=0{,}9/(0{,}1\cdot 10^{-16})=9\times10^{16}$, quindi $\Delta G=-131+2{,}66\cdot 39{,}0=-27$ kilojoule per mole.
:::

::: esercizio Meno idrogeno [avanzato]
Ripeti il calcolo per il fluido F-4 e commenta.
>>> soluzione
$Q=0{,}1/(0{,}1\cdot 10^{-20})=10^{20}$, quindi $\Delta G=-131+2{,}66\cdot 46{,}1=-8$ kilojoule per mole: il valore cade sotto la soglia, quindi il metabolismo non sostiene la crescita.
:::

::: esercizio Il peso dell'idrogeno [avanzato]
Perché un fattore tre sull'idrogeno sposta l'energia più di un fattore nove sul metano?
>>> soluzione
Perché l'idrogeno compare con coefficiente quattro: un fattore tre diventa un fattore 81 nel quoziente, pari a 11,7 kilojoule per mole, mentre un fattore nove sul metano, con coefficiente unitario, vale 5,8 kilojoule per mole.
:::

::: esercizio Resa in ATP [medio]
Quanti ATP si possono sintetizzare con 33 kilojoule per mole disponibili?
>>> soluzione
Meno di uno: con un costo di 50 kilojoule per mole di ATP, l'energia basta a pompare circa due protoni, quindi servono due reazioni per un ATP.
:::

::: esercizio Energia e biomassa [medio]
Perché il reattore C produce sette volte meno biomassa del reattore A?
>>> soluzione
Perché il solfato offre circa venti kilojoule per elettrone contro i centocinque dell'ossigeno: con meno energia per elettrone una frazione maggiore va al mantenimento invece che alla crescita, e la resa in biomassa cala più del rapporto fra le energie.
:::

::: esercizio La soglia [base]
Perché un metabolismo che rende 12 kilojoule per mole non sostiene la crescita?
>>> soluzione
Perché resta sotto la soglia di quindici o venti kilojoule per mole, pari all'energia minima per trasferire un protone attraverso la membrana: senza quel trasferimento nulla viene conservato.
:::

::: esercizio Il bilancio del glucosio [avanzato]
Verifica che dieci NADH e due FADH₂ diano 32 ATP.
>>> soluzione
Dieci NADH pompano dieci protoni ciascuno, cioè cento, e due FADH₂ ne pompano sei ciascuno, cioè dodici, per un totale di 112. A 3,5 protoni per ATP si ottengono 32 ATP, a cui si aggiungono i quattro prodotti direttamente nella glicolisi e nel ciclo, con un bilancio complessivo che le tabelle arrotondano fra 30 e 32 secondo il costo del trasporto del piruvato.
:::
