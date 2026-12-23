---
id: m05
titolo: Sei settimane di registro
sottotitolo: Carica elettrica, ossigeno e idrogeno prodotti dall'impianto di {{colonia}}, letti in moli per scoprire dove si perde il gas
tipo: dati
livello: applica
minuti: 40
luogo: sito:miniera
concetti: moli di elettroni e costante di Faraday; rapporti molari nelle reazioni; conversioni fra massa, moli e particelle; massa molare; cifre significative nei calcoli molari
fonti: E. Tiesinga e altri, CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010, per la costante di Faraday; F. M. Sapountzi, J. M. Gracia, C. J. Weststrate, H. O. A. Fredriksson, J. W. Niemantsverdriet, Electrocatalysts for the generation of hydrogen, oxygen and synthesis gas, Progress in Energy and Combustion Science 58 (2017) 1-35; Libro della galassia, capitolo «Mole e quantità di sostanza»
c-f: 96485.33
c-k: 1e9/f/4*31.998/1000
c-kh: 1e9/f/2*2.016/1000
c-o1: 4.41*k
c-o2: 4.38*k
c-o3: 4.45*k
c-o4: 4.47*k
c-o5: 4.40*k
c-o6: 4.43*k
c-e1: 354.8/o1*100
c-e2: 352.1/o2*100
c-e3: 357.9/o3*100
c-e4: 343.0/o4*100
c-e5: 341.2/o5*100
c-e6: 357.0/o6*100
c-h4: 45.4/(4.47*kh)*100
c-h5: 44.7/(4.40*kh)*100
c-lost: (o4*0.97-343.0)+(o5*0.97-341.2)
---
## Il registro {#registro}

Accanto alla miniera del ghiaccio, nella sala di controllo dell'impianto di elettrolisi, Amara Okonkwo tiene un registro settimanale con tre colonne principali: la carica elettrica che ha attraversato le celle, misurata dagli alimentatori, e le masse di ossigeno e di idrogeno misurate dai contatori all'uscita, dopo l'essiccazione dei gas. Le sei settimane più recenti sono queste.

| Settimana | Carica (10⁹ C) | Ossigeno (kg) | Idrogeno (kg) |
|---:|---:|---:|---:|
| 1 | 4,41 | 354,8 | 44,7 |
| 2 | 4,38 | 352,1 | 44,4 |
| 3 | 4,45 | 357,9 | 45,1 |
| 4 | 4,47 | 343,0 | 45,4 |
| 5 | 4,40 | 341,2 | 44,7 |
| 6 | 4,43 | 357,0 | 45,0 |

Le masse sono date con quattro cifre significative, la carica con tre. A prima vista le settimane si somigliano. Una lettura in moli mostra che non è così.

## Dalla carica all'ossigeno atteso {#atteso}

Ogni mole di ossigeno molecolare richiede quattro moli di elettroni, e la carica di una mole di elettroni è la costante di Faraday, circa 96 485 coulomb. Un miliardo di coulomb corrisponde quindi a

$$\frac{10^9\un{C}}{96\,485\un{C/mol}} \approx 10\,364\un{mol}\ \text{di elettroni},$$

cioè a 2591 moli di ossigeno, pari a circa {{k|2}} chilogrammi. Moltiplicando per la carica di ciascuna settimana si ottiene l'ossigeno che l'impianto produrrebbe se ogni elettrone formasse la sua parte di gas. Il rapporto fra l'ossigeno misurato e quello atteso è il rendimento faradico.

| Settimana | Ossigeno atteso (kg) | Rendimento |
|---:|---:|---:|
| 1 | {{o1|1}} | {{e1|1}}% |
| 2 | {{o2|1}} | {{e2|1}}% |
| 3 | {{o3|1}} | {{e3|1}}% |
| 4 | {{o4|1}} | {{e4|1}}% |
| 5 | {{o5|1}} | {{e5|1}}% |
| 6 | {{o6|1}} | {{e6|1}}% |

## La lettura {#lettura}

Nelle settimane 1, 2, 3 e 6 il rendimento sta stabilmente intorno al 97%, il valore normale delle celle della colonia. Nelle settimane 4 e 5 scende fra il 92 e il 94%. La differenza, intorno ai quattro punti, è molto più grande delle oscillazioni delle altre settimane, che sono di pochi decimi di punto; con masse misurate al decimo di chilogrammo su oltre trecento, l'incertezza della misura non basta a spiegarla. Qualcosa è cambiato.

Le cause possibili sono due, e il registro permette di distinguerle. La prima è il passaggio di gas attraverso la membrana che separa i compartimenti delle celle: l'idrogeno che migra verso l'ossigeno si ricombina formando acqua, e consuma idrogeno e ossigeno nel rapporto due a uno, cioè nel rapporto molare della reazione di formazione dell'acqua. In questo caso diminuirebbero entrambi i gas. La seconda è una perdita dopo la produzione, per esempio da un raccordo della linea dell'ossigeno: in questo caso diminuirebbe soltanto l'ossigeno.

Il rendimento dell'idrogeno, calcolato allo stesso modo con due moli di elettroni per mole di idrogeno, nelle settimane 4 e 5 vale {{h4|1}}% e {{h5|1}}%: è normale. L'idrogeno è prodotto regolarmente; è l'ossigeno a mancare all'arrivo. La conclusione è una perdita sulla linea dell'ossigeno, e infatti l'ispezione della settimana 5 trovò un raccordo allentato fra i compressori e i serbatoi. Riparato il raccordo, la settimana 6 tornò al 97%.

## Un controllo con l'acqua {#acqua}

Amara dispone di una terza serie di dati, assente dalla tabella principale: il livello dei serbatoi d'acqua purificata che alimentano le celle. Nella settimana 4 l'acqua consumata, ricavata dalla differenza di livello e dalla densità, è stata di circa 403 chilogrammi, cioè circa 22 370 moli. Se tutta quell'acqua è stata scomposta, ha prodotto circa 11 190 moli di ossigeno, circa 358 chilogrammi: proprio la quantità attesa con il rendimento normale del 97%. L'acqua è dunque stata scomposta regolarmente, e il gas mancante è stato prodotto e poi perso. È una conferma indipendente della diagnosi fatta con l'idrogeno, ottenuta con uno strumento diverso, ed è il tipo di controllo incrociato che rende affidabile una conclusione tratta da un registro.

## Il registro come grafico {#grafico}

Riportati in un grafico in funzione della settimana, i rendimenti dell'idrogeno formano una linea quasi piatta intorno al 97%, mentre quelli dell'ossigeno mostrano un avvallamento nelle settimane 4 e 5. Amara ha disegnato sul grafico una fascia di normalità, larga quanto le oscillazioni osservate nei mesi precedenti, circa tre decimi di punto sopra e sotto il valore medio. Un punto fuori dalla fascia è un segnale da indagare. È il principio delle carte di controllo usate nell'industria: invece di chiedersi se un valore è «buono», si chiede se è compatibile con la variabilità abituale del processo.

## Quanto ossigeno si è perso {#perdita}

Confrontando le settimane 4 e 5 con il rendimento normale del 97%, l'ossigeno perso nelle due settimane è di circa {{lost|0}} chilogrammi. Con un consumo di circa 0,84 chilogrammi al giorno per persona, corrisponde a poco più di mezza giornata di respiro dell'intera colonia, o a poco più di un mese di una sola persona. La perdita non mise mai in pericolo i coloni, perché i serbatoi contengono sempre una riserva di molte settimane, ma se fosse rimasta nascosta per mesi avrebbe ridotto quella riserva in modo significativo.

## Le cautele {#cautele}

La lettura del registro poggia su alcune ipotesi che Amara dichiara nella sua nota. La prima è che i contatori dei gas siano tarati correttamente: un contatore dell'ossigeno che deriva lentamente imiterebbe una perdita. Per questo i contatori vengono confrontati ogni mese con una misura indipendente, pesando un serbatoio riempito in un tempo noto. La seconda è che la carica misurata dagli alimentatori passi tutta attraverso le celle; una dispersione di corrente verso il telaio dell'impianto abbasserebbe il rendimento di entrambi i gas. La terza riguarda le cifre: un rendimento calcolato con quattro cifre ha senso soltanto se la carica è nota con la stessa precisione, e qui è nota con tre. Le differenze di qualche decimo di punto fra le settimane normali non vanno quindi interpretate.

## Domande di controllo {#controllo}

::: esercizio Una membrana danneggiata [medio]
In una settimana con carica $4{,}40\cdot10^9$ coulomb il registro riporta 330,0 chilogrammi di ossigeno e 41,6 di idrogeno. Calcola i due rendimenti e indica la causa più probabile.
>>> soluzione
L'ossigeno atteso è circa {{o5|1}} chilogrammi e il rendimento circa il 90,5%; l'idrogeno atteso è circa 46,0 chilogrammi e il rendimento circa il 90,5%. Calano entrambi nella stessa proporzione: la causa più probabile è il passaggio di gas attraverso la membrana, con ricombinazione in acqua.
:::

::: esercizio L'acqua consumata [base]
Quanta acqua ha consumato l'impianto nella settimana 1, se il rendimento faradico è del 97% e il gas mancante si è ricombinato in acqua dentro le celle?
>>> soluzione
L'acqua scomposta in modo netto corrisponde ai gas usciti: 354,8 chilogrammi di ossigeno sono circa 11 088 moli, che richiedono 22 176 moli d'acqua, circa 399,5 chilogrammi. L'acqua ricombinata nelle celle non viene consumata, perché torna acqua.
:::
