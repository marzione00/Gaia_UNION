---
id: m01
titolo: Il serbatoio della sala centrale
sottotitolo: Capitolo di campo nella colonia simbiotica, dove il livello di un serbatoio e il volume dell'acqua diventano ingresso e uscita di una funzione, per imparare dominio, codominio e immagine, il dominio naturale di una formula, il grafico con il test della retta verticale, gli zeri, il segno e le intersezioni fra due grafici
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: funzione, dominio e codominio; immagine; dominio naturale; grafico di una funzione; zeri e segno; intersezioni fra grafici
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Dominio, codominio e immagine» e «Leggere un grafico», con il sottoparagrafo «Collegare tabella, formula e curva»; unità «Funzioni» del percorso guidato
c-k: 3.14159265*9
c-vmax: 3.14159265*9*4
---
## Una tabella sulla porta {#tabella}

Sotto la sala centrale di {{colonia}} c'è un serbatoio cilindrico d'acqua, alto 4 metri e con un raggio di 3 metri. Sulla porta del locale pompe, Ginevra Salimbeni, l'ingegnera che segue gli impianti della colonia, ha appeso una tabella: per ogni livello dell'acqua, letto su un'asta graduata, riporta il volume contenuto.

| livello $h$ (m) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| volume $V$ (m³) | 0 | 28,3 | 56,5 | 84,8 | 113,1 |

Benedetta Marangoni porta qui la classe per la prima lezione sulle funzioni. Tobia Ranuzzi osserva che la tabella si ferma ai metri interi, mentre l'asta segna anche i decimetri. Ginevra risponde che la tabella è un riassunto: dietro c'è una formula, valida per ogni livello fra zero e quattro metri. Il volume di un cilindro è l'area della base per l'altezza dell'acqua, e quindi

$$V(h)=\pi\cdot3^2\cdot h\approx{{k|2}}\,h\ \text{m}^3.$$

Con un livello di 2,5 metri il serbatoio contiene circa 70,7 metri cubi; con 3,8 metri circa 107,4. La formula risponde per ogni livello, la tabella soltanto per cinque.

## Che cos'è una funzione {#definizione}

Benedetta scrive alla lavagna la definizione. Una funzione $f\colon A\to B$ associa a ogni elemento dell'insieme $A$, detto dominio, esattamente un elemento dell'insieme $B$, detto codominio. Gli elementi del dominio sono gli ingressi, quelli che la funzione restituisce le uscite. La parola decisiva è «esattamente»: a ogni ingresso corrisponde una e una sola uscita.

Per il serbatoio, il dominio è l'intervallo $[0;4]$, perché l'acqua può stare a qualunque livello fra il fondo e l'orlo, e il codominio si può prendere uguale all'insieme dei numeri reali. A ogni livello corrisponde un solo volume, e la regola soddisfa la definizione.

L'insieme delle uscite effettivamente raggiunte si chiama immagine, e può essere più piccolo del codominio. Per il serbatoio l'immagine è $[0;{{vmax|1}}]$ metri cubi: nessun livello ammesso produce un volume negativo o superiore alla capienza. Il codominio dei numeri reali contiene molti valori mai raggiunti, e la definizione lo permette.

Tobia propone un esempio con un insieme finito. A ogni baccello abitativo della colonia si associa il numero dei suoi abitanti: due baccelli possono avere lo stesso numero di abitanti, e la regola resta una funzione, perché ogni baccello ha un solo numero. Il caso opposto è vietato. La regola che associa a ogni baccello «un suo abitante» assegnerebbe più uscite allo stesso ingresso in ogni baccello abitato da più persone, e smetterebbe di essere una funzione.

Benedetta aggiunge un esempio numerico. La funzione $f\colon\mathbb R\to\mathbb R$ con $f(x)=x^2$ ha dominio e codominio uguali a $\mathbb R$, e immagine $[0;+\infty)$: i quadrati sono sempre maggiori o uguali a zero, e ogni numero $y\ge0$ si ottiene come quadrato di $\sqrt y$. Gli ingressi 3 e $-3$ hanno la stessa uscita, 9, e anche questo è compatibile con la definizione.

## La formula e il dominio {#dominio}

Una formula da sola descrive una funzione soltanto quando si sa a quali ingressi applicarla. La stessa espressione $\pi\cdot9\cdot h$ si può calcolare per ogni numero reale, anche per $h=-2$ o per $h=7$, ma quei valori hanno perso il significato fisico: il livello non può essere negativo né superare l'orlo. Il dominio del problema, $[0;4]$, è più ristretto del dominio della formula.

Quando una formula non è accompagnata da un dominio esplicito, si sottintende il suo dominio naturale: il più grande insieme di numeri reali per i quali tutte le operazioni hanno senso. Le condizioni più frequenti sono due: il radicando di una radice quadrata deve essere maggiore o uguale a zero, e il denominatore di una frazione deve essere diverso da zero.

Benedetta propone un esempio:
$$g(x)=\sqrt{6-x}+\frac1{x+1}.$$
La radice richiede $6-x\ge0$, cioè $x\le6$; la frazione richiede $x\neq-1$. Le due condizioni devono valere insieme, e il dominio naturale è la loro intersezione, $(-\infty;-1)\cup(-1;6]$. Il valore $x=6$ è ammesso, perché la radice di zero vale zero; il valore $-1$ resta escluso per il denominatore. Tobia controlla con due numeri: $g(2)=\sqrt4+\tfrac13\approx2{,}33$ si calcola senza problemi, mentre $g(7)$ richiederebbe la radice di $-1$.

Se la stessa formula descrivesse una grandezza fisica in funzione del tempo, misurato in ore a partire da un istante iniziale, i valori negativi di $x$ perderebbero significato, e il dominio del problema diventerebbe $[0;6]$. Benedetta insiste su questo ordine di lavoro: prima le condizioni dell'algebra, poi quelle del problema, e soltanto alla fine i calcoli. Un valore calcolato fuori dal dominio può sembrare corretto e descrivere una situazione impossibile.

## Il grafico e il test della retta verticale {#grafico}

Il grafico di una funzione è l'insieme delle coppie $(x;f(x))$, disegnate come punti del piano. Per il serbatoio è un segmento: parte dall'origine, sale con pendenza ${{k|2}}$ e si ferma nel punto $(4;{{vmax|1}})$. Il segmento è chiuso ai due estremi, perché i livelli 0 e 4 appartengono al dominio.

Dalla definizione segue un test semplice. Ogni retta verticale incontra il grafico di una funzione al massimo una volta, perché a un ingresso corrisponde una sola uscita. Una circonferenza completa fallisce il test: la retta verticale per il centro la incontra in due punti, e all'ingresso corrispondente la curva associa due ordinate. La circonferenza resta un luogo geometrico, descritto da un'equazione, e il test mostra che le manca la proprietà che definisce il grafico di una funzione $y=f(x)$. La sua metà superiore, invece, supera il test, e descrive la funzione $y=\sqrt{r^2-x^2}$ sull'intervallo $[-r;r]$.

Una retta orizzontale, al contrario, può incontrare il grafico più volte. I punti d'incontro sono gli ingressi che producono la stessa uscita: la retta $y=9$ incontra la parabola $y=x^2$ in $x=-3$ e in $x=3$.

## Zeri, segno e intersezioni {#zeri}

Ginevra mostra il registro del bilancio energetico di un bioreattore: la differenza fra l'energia prodotta e quella consumata dalle pompe, in kilowatt, in funzione della temperatura interna $x$ espressa in gradi sopra un valore di riferimento. Nell'intervallo di lavoro il bilancio segue la formula
$$b(x)=-x^2+2x+8=-(x-4)(x+2).$$

Gli zeri di una funzione sono gli ingressi per cui l'uscita vale zero: sul grafico, le intersezioni con l'asse $x$. Qui il prodotto si annulla quando si annulla un fattore, per $x=-2$ e per $x=4$. Il segno dice dove il grafico sta sopra o sotto l'asse: fra $-2$ e 4 i due fattori $x-4$ e $x+2$ hanno segni opposti, il loro prodotto è negativo e, con il segno meno davanti, il bilancio è positivo. Fuori da quell'intervallo il bilancio diventa negativo, e il bioreattore consuma più di quanto produce. L'intersezione con l'asse $y$ esiste perché 0 appartiene al dominio, ed è $(0;8)$.

Completando il quadrato si ottiene $b(x)=9-(x-1)^2$. Il quadrato è sempre maggiore o uguale a zero, quindi $b(x)\le9$, con l'uguaglianza soltanto per $x=1$: il bilancio massimo è di 9 kilowatt, a un grado sopra il riferimento. Su tutti i reali l'immagine sarebbe $(-\infty;9]$, perché ogni valore $y\le9$ si ottiene con $x=1+\sqrt{9-y}$. Ginevra regola il termostato del bioreattore vicino a quel valore.

Le intersezioni fra due grafici risolvono l'equazione $f(x)=g(x)$ sul dominio comune. Due serbatoi minori della colonia lavorano in coppia: durante la notte il primo si riempie, e il suo livello cresce secondo $h_1(t)=1+0{,}25\,t$ metri, mentre il secondo si svuota secondo $h_2(t)=3-0{,}15\,t$, con $t$ in ore fra 0 e 10. I livelli sono uguali quando $1+0{,}25\,t=3-0{,}15\,t$, cioè $0{,}4\,t=2$ e $t=5$: dopo cinque ore entrambi i serbatoi segnano 2,25 metri. Sul grafico i due segmenti si incrociano nel punto $(5;2{,}25)$, e prima di quel punto il secondo serbatoio è il più pieno.

## Il livello durante una giornata {#giornata}

Ginevra mostra anche il grafico che il sensore del serbatoio traccia ogni giorno: il livello in funzione dell'ora dell'orologio della colonia, da 0 a 15. Il grafico parte da 3,6 metri, scende durante le ore di consumo fino a un minimo di 1,8 metri verso l'ora 9, e risale quando le pompe notturne riportano l'acqua, fino a 3,5 metri a fine giornata.

Tobia legge il grafico con le parole della lezione. Il dominio è l'intervallo delle ore, $[0;15]$; l'immagine è l'intervallo dei livelli raggiunti, $[1{,}8;3{,}6]$. La funzione non ha zeri, perché il serbatoio non si svuota mai. Il livello di allarme, 2 metri, è una retta orizzontale: il grafico la incrocia due volte, verso l'ora 7,5 in discesa e verso l'ora 11 in risalita, e fra quei due istanti il livello resta sotto l'allarme. Ginevra conferma che in quelle ore il sistema riduce l'acqua per le serre. Le risposte lette sul grafico sono approssimate, ma bastano per organizzare il lavoro della giornata.

## Tabella, formula e curva {#tre}

Benedetta riassume le tre descrizioni di una funzione. La tabella elenca alcune coppie, ed è utile per leggere valori e per controllare i calcoli. La formula descrive tutti gli ingressi del dominio, spesso infiniti, e permette di dimostrare le proprietà: il bilancio massimo di 9 kilowatt segue dal quadrato, e vale per ogni temperatura. Il grafico mette insieme le informazioni in una visione d'insieme, ma un disegno su una finestra limitata suggerisce le proprietà senza dimostrarle: un tratto che sembra arrivare a un punto può rappresentare un valore escluso, e una curva che sembra crescere sempre può cambiare andamento fuori dalla finestra.

Tobia controlla la tabella del serbatoio con la formula: $28{,}27\cdot3\approx84{,}8$, e la riga è corretta. Poi chiede a Ginevra di aggiungere sulla porta anche il dominio, scritto sopra la tabella.

## Che cosa resta {#bilancio}

Una funzione associa a ogni ingresso del dominio una sola uscita nel codominio; l'immagine raccoglie le uscite raggiunte. Il dominio naturale di una formula si trova imponendo insieme le condizioni di tutte le operazioni, e un problema concreto può restringerlo ancora. Il grafico è l'insieme delle coppie, e ogni retta verticale lo incontra al massimo una volta. Gli zeri sono le intersezioni con l'asse $x$, il segno dice dove il grafico sta sopra o sotto, e le intersezioni fra due grafici risolvono un'equazione. Un grafico tracciato da un sensore si legge con le stesse parole: dominio, immagine, zeri e intersezioni con una retta di riferimento. Sulla porta del locale pompe la tabella ha ora una riga in più: «dominio: livello fra 0 e 4 metri».

## Domande di controllo {#controllo}

::: esercizio Dominio, immagine, valori [base]
Per il serbatoio, quale livello corrisponde a un volume di 50 metri cubi? Esiste un livello che dia 120 metri cubi?
>>> soluzione
Da ${{k|2}}\,h=50$ si ottiene $h\approx1{,}77$ metri. Un volume di 120 metri cubi supera la capienza, circa {{vmax|1}} metri cubi: il valore sta nel codominio ma fuori dall'immagine.
:::

::: esercizio Un dominio naturale [base]
Trova il dominio naturale di $f(x)=\sqrt{x+3}-\dfrac2{x-5}$.
>>> soluzione
La radice richiede $x\ge-3$, la frazione $x\neq5$: il dominio è $[-3;5)\cup(5;+\infty)$.
:::

::: esercizio Zeri e segno [base]
Trova zeri, segno e valore minimo di $f(x)=x^2-6x+5$.
>>> soluzione
$f(x)=(x-1)(x-5)$: zeri 1 e 5, negativa fra gli zeri e positiva fuori. Completando il quadrato, $f(x)=(x-3)^2-4$: il minimo è $-4$, raggiunto in $x=3$.
:::
