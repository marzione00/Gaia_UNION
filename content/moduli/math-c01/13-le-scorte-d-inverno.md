---
id: m13
titolo: Le scorte d'inverno
sottotitolo: Caso della colonia discusso alla miniera di ghiaccio d'acqua, dove l'inverno riduce la produzione proprio quando i consumi restano gli stessi, per confrontare tre piani con le variazioni percentuali composte, dichiarare il dominio del modello e scegliere tenendo conto dei vincoli
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera
concetti: percentuali e variazioni successive; funzione come dipendenza; espressioni e dominio; approssimazione ed errore
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Percentuali e variazioni successive», «Una quantità che dipende da un'altra» ed «Espressioni, dominio e trasformazioni»; i dati di produzione e di consumo sono di fantasia
c-inv: year/4
c-pw: 12*0.65
c-def: (10-pw)*inv
c-mo: inv/30
c-sub: 0.98^mo
c-st: def/sub
c-pa: pw*1.2
c-defa: (10-pa)*inv
c-defb: (9-pw)*inv
c-net: pa-9
c-rec: 100*(1/0.65-1)
c-ab: 100*(1-0.65*1.2)
---
## La miniera e l'inverno {#miniera}

Alla Miniera Marse sei persone estraggono ghiaccio d'acqua, e un rover porta il carico a {{colonia}}, a un chilometro e mezzo. Con una gravità di {{g|2}} m/s² il rover trasporta senza fatica carichi che sulla Terra peserebbero un terzo di più, ma l'inverno pone un altro problema: con il freddo le frese si bloccano più spesso, i turni si accorciano e la produzione cala. Severina Locatelli deve preparare il piano delle scorte d'acqua per il prossimo inverno, e lo discute con Cristoforo Zanardi, oggi coltivatore alle serre, che ha guidato la miniera per dieci anni, e con Dario Pescarolo, che fa da segretario.

I dati che Severina porta sono semplici e arrotondati. In condizioni normali la miniera produce 12 tonnellate d'acqua al giorno. La colonia ne consuma 10. L'inverno dura circa un quarto dell'anno del pianeta, cioè circa {{inv|0}} giorni terrestri, e in inverno la produzione cala del 35%.

## Il deficit {#deficit}

Una diminuzione del 35% moltiplica la produzione per $1-0{,}35=0{,}65$:
$$12\cdot0{,}65={{pw|1}}\ \text{t al giorno}.$$
Con un consumo di 10 t al giorno, ogni giorno d'inverno mancano circa $10-{{pw|1}}$ tonnellate, e in tutta la stagione il deficit vale circa
$$(10-{{pw|1}})\cdot{{inv|0}}\approx{{def|0}}\ \text{t}.$$
La scorta accumulata in autunno deve coprire questo deficit. C'è però una complicazione: il ghiaccio immagazzinato sublima lentamente, perché l'aria è secchissima, e i magazzini perdono circa il 2% della scorta al mese. Le perdite mensili si compongono come variazioni percentuali successive. Su circa {{mo|1}} mesi di inverno la scorta si moltiplica per 0,98 elevato alla {{mo|1}}, cioè per circa {{sub|3}}, e quindi la scorta iniziale deve essere di circa ${{def|0}}/{{sub|3}}\approx{{st|0}}$ t. Sommare semplicemente le perdite, circa $3\cdot2\%=6\%$, darebbe un risultato vicino, perché le percentuali sono piccole; con percentuali grandi o con molti mesi l'errore crescerebbe.

## Tre piani {#piani}

Cristoforo e Severina propongono tre piani.

**Piano A: un turno in più.** In inverno si aggiunge un turno, e la produzione invernale cresce del 20%. Attenzione: il 20% si calcola sulla produzione già ridotta, e quindi il turno porta la produzione a ${{pw|1}}\cdot1{,}2\approx{{pa|2}}$ t al giorno. Rispetto alla produzione normale, il calo resta del {{ab|0}}%: un aumento del 20% dopo un calo del 35% recupera meno della metà della perdita. Per tornare a 12 t al giorno servirebbe un aumento di circa il {{rec|0}}%. Con il piano A il deficit invernale scende a circa {{defa|0}} t.

**Piano B: razionamento.** Si riduce il consumo del 10%, da 10 a 9 t al giorno, rinunciando a una parte dell'acqua delle serre e lavando i filtri con acqua di recupero. Il deficit scende a circa {{defb|0}} t.

**Piano C: entrambe le misure.** Con il turno in più e il razionamento la produzione invernale, {{pa|2}} t al giorno, supera il consumo, 9 t al giorno, di circa {{net|2}} t al giorno. La scorta servirebbe soltanto come margine contro i guasti.

## Il dominio del modello {#dominio}

Dario riassume i calcoli in una funzione: la scorta $S(t)$ dopo $t$ giorni d'inverno, a partire da una scorta iniziale $S_0$, con produzione $p$ e consumo $c$ giornalieri, trascurando la sublimazione, vale
$$S(t)=S_0-(c-p)\,t.$$
Severina gli chiede il dominio. La formula ha senso per $0\le t\le{{inv|0}}$, cioè durante l'inverno, e soltanto finché $S(t)\ge0$: una scorta negativa è priva di significato fisico, e il giorno in cui la formula darebbe un valore negativo è il giorno in cui la colonia resta senz'acqua. Fuori da quell'intervallo la formula continua a dare numeri, ma non descrive più nulla.

Con il piano B e una scorta iniziale di 80 t, per esempio, $S(t)=80-1{,}2\,t$ si annulla per $t\approx67$ giorni, prima della fine dell'inverno: il piano B da solo richiede una scorta iniziale maggiore. Il dominio, in questo caso, contiene l'informazione più importante del modello.

## Un piano per ogni inverno {#inverni}

Dario fa notare che la durata dell'inverno cambia da un anno all'altro: le stagioni del pianeta dipendono dall'orbita e dall'inclinazione dell'asse, e il freddo intenso può cominciare prima o finire dopo. Severina propone di scrivere il deficit come una funzione della durata dell'inverno, $D(n)=(c-p)\,n$, dove $n$ è il numero di giorni di freddo intenso, $c$ il consumo e $p$ la produzione invernale. Per il piano centrale, con $c-p$ circa uguale a $10-{{pw|1}}$ tonnellate al giorno, ogni giorno di inverno in più aggiunge circa $10-{{pw|1}}$ tonnellate al deficit. La funzione è lineare: raddoppiare la durata raddoppia il deficit.

Scritta così, la funzione risponde a domande che il calcolo con un solo numero lasciava aperte. Con una scorta di 250 tonnellate, quanti giorni di inverno si possono affrontare con il piano centrale? Basta risolvere $D(n)\le250$, cioè $n\le250/(10-{{pw|1}})$. Una funzione trasforma un conto in uno strumento, e il dominio, $n\ge0$ e $n$ al massimo pari alla durata dell'anno, ricorda di quali inverni ha senso parlare.

## L'incertezza dei dati {#incertezza}

I numeri di Severina sono arrotondati. La produzione normale può variare fra 11 e 13 t al giorno, il calo invernale fra il 30% e il 40%, il consumo di qualche tonnellata a seconda delle attività. Cristoforo propone di rifare il conto del piano A nel caso peggiore: produzione 11 t, calo del 40%, consumo 10,5 t. La produzione invernale con il turno in più diventa $11\cdot0{,}6\cdot1{,}2\approx7{,}9$ t al giorno, e il deficit circa $(10{,}5-7{,}9)\cdot{{inv|0}}$ t, molto più del caso centrale. Un piano robusto deve reggere anche al caso sfavorevole, oppure prevedere un margine.

## La scelta {#scelta}

Nessun calcolo sceglie da solo. Il piano A richiede che i sei minatori lavorino un turno in più per tutto l'inverno, con il freddo e la stanchezza che aumentano i guasti. Il piano B chiede a tutta la colonia un sacrificio e riduce la produzione delle serre. Il piano C distribuisce il peso, e lascia un margine. Il consiglio della colonia sceglie una versione del piano C con il razionamento ridotto al 5%, e chiede una scorta iniziale calcolata sul caso peggiore. Dario mette a verbale l'osservazione di Cristoforo: le percentuali vanno sempre riferite alla quantità su cui si calcolano, e un «più 20%» dopo un «meno 35%» non pareggia i conti.

## Domande di controllo {#controllo}

::: esercizio Il turno in più [medio]
Dopo un calo del 35%, quale aumento percentuale riporta la produzione al valore iniziale? Perché è maggiore del 35%?
>>> soluzione
Serve un fattore $1/0{,}65\approx1{,}54$, cioè un aumento di circa il {{rec|0}}%. L'aumento si calcola sulla produzione ridotta, che è più piccola di quella iniziale, e quindi per recuperare la stessa quantità di tonnellate serve una percentuale più alta.
:::

::: esercizio Il giorno senz'acqua [medio]
Con una scorta iniziale di 120 t, una produzione di 8 t al giorno e un consumo di 10 t al giorno, dopo quanti giorni la scorta si esaurisce? Qual è il dominio della funzione $S(t)$?
>>> soluzione
$S(t)=120-2t$ si annulla per $t=60$. Il dominio utile è $0\le t\le60$, e oltre quel giorno la formula darebbe valori negativi privi di significato. Se l'inverno dura più di 60 giorni, il piano è insufficiente.
:::

::: esercizio Perdite che si compongono [avanzato]
Una scorta perde il 5% al mese. Quale frazione ne resta dopo 6 mesi? Quale errore si commette sommando le percentuali?
>>> soluzione
Resta $0{,}95^6\approx0{,}735$, cioè circa il 73,5%. Sommando le percentuali si direbbe che resta il 70%: l'errore è di circa 3,5 punti percentuali, e cresce con il numero dei mesi, perché ogni perdita si applica a una scorta già ridotta.
:::
