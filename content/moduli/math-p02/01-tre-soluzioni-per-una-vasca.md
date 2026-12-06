---
id: m01
titolo: Tre soluzioni per una vasca
sottotitolo: Capitolo di base sui sistemi lineari, a partire dalla ricetta di una soluzione nutritiva per le serre; le unità con cui si scrivono i numeri, i vettori e le loro combinazioni, l'eliminazione che conserva tutte le soluzioni, il determinante come area, le basi e l'insieme delle ricette quando i flaconi sono più dei nutrienti
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: grandezze, unità e scale; eliminazione e matrici; vettori e combinazioni lineari; basi e indipendenza lineare; determinante come fattore di area; nucleo e insieme delle soluzioni; rango
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Numeri, unità e coordinate», «L'eliminazione conserva un intero insieme di soluzioni», «Le colonne indicano dove vanno i vettori», «L'area spiega il determinante» e «La forma dell'insieme delle soluzioni»; i flaconi e le loro concentrazioni sono di fantasia
---
## Una ricetta da trovare {#ricetta}

Nella colonia {{colonia}} le piante crescono in vasche d'acqua arricchita, perché fuori dai moduli sigillati non esiste un suolo coltivabile. Ogni settimana i coltivatori preparano la soluzione nutritiva per una vasca da cento litri, aggiungendo tre soluzioni concentrate conservate in flaconi. Il flacone A contiene, per ogni litro, 50 g di azoto e 20 g di potassio; il flacone B 20 g di azoto e 20 g di fosforo; il flacone C 10 g di fosforo e 40 g di potassio. Per la vasca servono in tutto 120 g di azoto, 30 g di fosforo e 80 g di potassio. Quanti litri di ciascun flacone vanno versati?

Romilda Ferracuti, l'insegnante, porta il problema in classe, e Fosca Benvenuti fa subito la domanda che fa sempre: in quali unità sono scritti i numeri? Romilda la prende sul serio. Una grandezza è un numero accompagnato da un'unità: 2 L e 2000 mL sono la stessa quantità, scritta con numeri diversi. Le equazioni della ricetta sommano grammi con grammi, e ciascun termine è un prodotto di litri per grammi al litro. Se qualcuno scrivesse la concentrazione di un flacone in grammi al millilitro e quella di un altro in grammi al litro, le equazioni avrebbero ancora numeri, ma sommerebbero quantità scritte in scale diverse, e la ricetta sarebbe sbagliata di un fattore mille. Prima di scrivere un sistema conviene quindi fissare le unità e controllare che ogni termine di un'equazione abbia la stessa.

## Il sistema e i vettori {#sistema}

Con $x$, $y$ e $z$ litri dei flaconi A, B e C, l'azoto, il fosforo e il potassio danno tre equazioni:
$$50x+20y=120,\qquad 20y+10z=30,\qquad 20x+40z=80.$$
Romilda propone di leggerle anche in un altro modo. Ogni flacone è descritto da tre numeri, il contenuto di azoto, fosforo e potassio per litro, che si scrivono in colonna e formano un vettore: $a=(50,0,20)$, $b=(20,20,0)$, $c=(0,10,40)$. La richiesta della vasca è il vettore $t=(120,30,80)$. Versare $x$ litri di A, $y$ di B e $z$ di C significa formare la combinazione lineare $xa+yb+zc$, cioè moltiplicare ogni vettore per un numero e sommare coordinata per coordinata. Il problema chiede quali coefficienti producano $t$.

Le due letture sono equivalenti. Le righe del sistema dicono che cosa deve accadere a ogni nutriente; le colonne dicono come ogni flacone contribuisce a tutti i nutrienti insieme. I numeri del sistema si raccolgono in una tabella rettangolare, la matrice, con una colonna per ogni flacone e una riga per ogni nutriente; i termini noti formano un'ultima colonna, separata da una linea.

## L'eliminazione {#eliminazione}

Per risolvere il sistema la classe elimina le incognite una alla volta. Dalla terza equazione si sottraggono i due quinti della prima, e la $x$ scompare: resta $-8y+40z=32$. A questa si aggiungono i due quinti della seconda, e scompare la $y$: resta $44z=44$, quindi $z=1$. Risalendo, la seconda equazione dà $20y=30-10=20$, cioè $y=1$, e la prima dà $50x=120-20=100$, cioè $x=2$. La ricetta è: due litri del flacone A, un litro del B, un litro del C. Alla fine dell'eliminazione la matrice ha soltanto zeri sotto la diagonale principale, una forma detta a scalini, e la risalita dall'ultima equazione alla prima si chiama sostituzione all'indietro. Con molte incognite il procedimento resta lo stesso, ed è quello che i calcolatori eseguono.

Fosca chiede perché sia lecito modificare le equazioni in questo modo. Romilda risponde che ogni passaggio si può invertire: sommando di nuovo i multipli sottratti si ritrovano le equazioni di partenza. Una terna che soddisfa il sistema originale soddisfa quindi quello trasformato, e viceversa. L'eliminazione conserva l'intero insieme delle soluzioni, e per questo, quando arriva a una sola terna, dimostra che la soluzione è unica. Il controllo finale si fa comunque sulle equazioni di partenza: $50\cdot2+20=120$, $20+10=30$, $40+40=80$.

## Due nutrienti, un parallelogramma {#determinante}

Per vedere la geometria del problema la classe considera per un momento soltanto due nutrienti, l'azoto e il potassio, e due flaconi, A e C. Nel piano dei due nutrienti il flacone A è il vettore $(50,20)$, il flacone C il vettore $(0,40)$. Le combinazioni $xa+zc$ con $x$ e $z$ fra 0 e 1 riempiono un parallelogramma con i lati $a$ e $c$. La sua area è $|50\cdot40-0\cdot20|=2000$.

Il numero $50\cdot40-0\cdot20$, con il suo segno, che distingue l'ordine dei due lati, è il determinante della matrice con colonne $a$ e $c$. Per una matrice con colonne $(p,r)$ e $(q,s)$ il determinante vale $ps-qr$, e il suo valore assoluto è l'area del parallelogramma costruito sulle colonne. Romilda sottolinea che cosa significa un determinante diverso da zero: le due colonne non sono allineate, e ogni richiesta di azoto e potassio si scrive in uno e un solo modo come combinazione dei due flaconi, eventualmente con coefficienti negativi, privi di senso in cucina e perfettamente leciti in algebra.

Fosca immagina un flacone E con 25 g di azoto e 10 g di potassio per litro, la stessa miscela di A diluita della metà. Il determinante di A ed E vale $50\cdot10-25\cdot20=0$: il parallelogramma è schiacciato su un segmento. Con A ed E si ottengono soltanto le richieste in cui il potassio è i due quinti dell'azoto, e due ricette diverse possono dare la stessa miscela, per esempio un litro di A oppure due di E. Quando il determinante è zero, la trasformazione dai litri ai nutrienti perde informazione.

## Basi e indipendenza {#basi}

Una famiglia di vettori si dice linearmente indipendente quando l'unica combinazione che produce il vettore nullo ha tutti i coefficienti uguali a zero. A ed E non lo sono, perché $a-2e=0$. Due vettori del piano sono indipendenti esattamente quando non sono paralleli, cioè quando il loro determinante è diverso da zero. Una base è una famiglia indipendente le cui combinazioni raggiungono tutti i vettori dello spazio considerato: ogni vettore ha allora una e una sola espressione come combinazione della base. I flaconi A, B e C formano una base dello spazio dei tre nutrienti, e per questo ogni vasca ha una sola ricetta.

## Quattro flaconi per tre nutrienti {#nucleo}

Lamberto Lucchesini, il tecnico che cura gli strumenti delle serre, racconta che il magazzino ha ricevuto un quarto flacone, D, con 50 g di azoto, 10 di fosforo e 60 di potassio per litro. Fosca nota che D è esattamente A più C: $d=a+c$. Con quattro flaconi e tre nutrienti le incognite sono quattro e le equazioni tre.

Una soluzione è già nota: due litri di A, uno di B, uno di C e niente di D. Le altre si trovano guardando le ricette che non cambiano la vasca, cioè le combinazioni dei quattro flaconi che producono il vettore nullo. Poiché $a+c-d=0$, togliere un litro di A e uno di C e aggiungere un litro di D lascia invariati i nutrienti. Tutte le soluzioni si scrivono
$$(x,y,z,w)=(2,1,1,0)+s\,(-1,0,-1,1),$$
al variare del numero $s$. Il secondo vettore descrive le variazioni invisibili nella vasca, e l'insieme di queste variazioni si chiama nucleo della trasformazione. Ogni soluzione è una soluzione particolare più un elemento del nucleo.

In algebra $s$ può essere qualunque numero. In serra i litri devono essere positivi o nulli: $2-s\ge0$, $1-s\ge0$ e $s\ge0$ lasciano $s$ fra 0 e 1. Le ricette possibili formano un segmento, da «due di A, uno di B, uno di C» a «uno di A, uno di B, uno di D». Lamberto sceglie la seconda, perché usa meno flaconi.

## Il rango {#rango}

Il numero massimo di colonne indipendenti di una matrice si chiama rango. La matrice con colonne $a$, $b$, $c$ ha rango 3: le tre colonne sono indipendenti. Le colonne $a$, $c$, $d$ hanno invece rango 2, perché $d$ si ottiene dalle altre due, e le loro combinazioni riempiono soltanto un piano dello spazio dei nutrienti. Romilda riassume la regola che collega i due fatti: con quattro incognite e colonne di rango 3, le direzioni libere nell'insieme delle soluzioni sono $4-3=1$, come la sola direzione del nucleo trovata da Fosca.

## Che cosa resta {#bilancio}

Un sistema lineare si legge per righe, una condizione per ogni grandezza, e per colonne, un vettore per ogni ingrediente, e chiede quali combinazioni lineari dei vettori producano il termine noto. Prima di scriverlo si fissano le unità. L'eliminazione è reversibile e conserva l'insieme delle soluzioni. Nel piano il determinante misura l'area del parallelogramma costruito sulle colonne, e quando vale zero la trasformazione perde informazione. Le soluzioni sono una soluzione particolare più il nucleo, e il rango dice quante direzioni restano libere. I vincoli fisici, come i litri non negativi, tagliano l'insieme delle soluzioni.

## Domande di controllo {#controllo}

::: esercizio Un'altra vasca [base]
Con i flaconi A, B e C, quale ricetta dà 90 g di azoto, 60 g di fosforo e 100 g di potassio?
>>> soluzione
Il sistema è $50x+20y=90$, $20y+10z=60$, $20x+40z=100$. Dalla terza si sottraggono i due quinti della prima e si aggiungono i due quinti della seconda: $44z=88$, quindi $z=2$, poi $y=2$ e $x=1$. Verifica: $50+40=90$, $40+20=60$, $20+80=100$.
:::

::: esercizio Il determinante di due flaconi [base]
Calcola il determinante dei flaconi A $(50,20)$ e B $(20,0)$ nel piano azoto e potassio. Le due colonne sono indipendenti?
>>> soluzione
$50\cdot0-20\cdot20=-400$, diverso da zero: le colonne sono indipendenti, e l'area del parallelogramma è 400.
:::

::: esercizio Le unità sbagliate [base]
Un coltivatore scrive la concentrazione di azoto del flacone A come 0,05 invece di 50, perché la legge in grammi al millilitro, e lascia le altre in grammi al litro. Di quanto sarebbe sbagliato il contributo di A all'azoto?
>>> soluzione
Di un fattore mille: 0,05 g/mL è uguale a 50 g/L, e mescolare le due scale moltiplica per un millesimo il contributo di A se i litri restano in litri.
:::
