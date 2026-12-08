---
id: m16
titolo: Lo spoglio delle serre di Liora
sottotitolo: Fra i telai delle serre abbandonate, il ricordo dello spoglio pubblico con cui la colonia decise di chiuderle; un esito in testa dalla prima scheda all'ultima, la probabilità che succeda calcolata con il principio di riflessione, le illusioni dei conteggi parziali e il valore di uno spoglio che chiunque può controllare
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: cammini di Dyck e principio di riflessione; corrispondenza biunivoca; controllo esaustivo su un dominio finito; numeri di Catalan
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafo «Parentesi, cammini e alberi: i numeri di Catalan», con il sottoparagrafo «La riflessione separa i cammini ammessi da quelli esclusi»; per il problema dello spoglio, William Whitworth (1878), Joseph Bertrand e Désiré André (1887); la votazione è di fantasia
---
## La sera dello spoglio {#spoglio}

Le Domus vitreae Liora furono chiuse otto anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di seguito. Il problema era l'acqua, portata da una condotta della colonia {{colonia}}: dopo tre raccolti perduti, quella spesa sembrava a molti ingiustificata. Oggi, in mezzo ai vetri caduti, qualche ortaggio inselvatichito continua a spuntare ogni stagione. Elvira Montanaro, che allora sedeva nel consiglio della colonia, accompagna la classe di Cesira Bellincioni e racconta come fu presa la decisione.

Venticinque persone, i coltivatori delle serre e i membri del consiglio, votarono a scrutinio segreto se chiudere le serre o tentare un quarto raccolto. Lo spoglio si fece in pubblico, nella sala comune, leggendo le schede una alla volta ad alta voce e segnando i voti su una lavagna. Finì quindici a dieci per la chiusura. Elvira ricorda un dettaglio: la chiusura fu in testa dalla prima scheda all'ultima, senza mai essere raggiunta. Alcuni, quella sera, dissero che il risultato era chiaro fin dall'inizio.

## Quanto era probabile {#probabilita}

Taoni chiede quanto fosse probabile quel dettaglio. Cesira traduce lo spoglio in un cammino: si parte da zero, e a ogni scheda per la chiusura si sale di un passo, a ogni scheda per il quarto raccolto si scende di un passo. L'altezza raggiunta è il vantaggio della chiusura in quel momento. Con 15 voti contro 10 il cammino ha 25 passi e finisce all'altezza 5. Gli ordini possibili delle schede sono tanti quanti i modi di scegliere le 10 posizioni delle schede contrarie fra 25, cioè $\binom{25}{10}=3\,268\,760$, tutti ugualmente probabili se le schede vengono mescolate bene.

La chiusura è sempre in testa quando il cammino resta strettamente sopra lo zero dopo il primo passo. Per contare questi cammini Cesira usa la riflessione, la stessa dei cammini di Dyck. Un cammino che tocca lo zero almeno una volta dopo la partenza è «cattivo». I cammini cattivi che cominciano con una scheda contraria scendono subito sotto zero; quelli che cominciano con una scheda favorevole toccano lo zero più avanti, e rovesciando il tratto fino al primo ritorno a zero diventano cammini che cominciano con una scheda contraria. Il rovesciamento è una corrispondenza biunivoca: i cammini cattivi sono il doppio di quelli che cominciano con una scheda contraria.

Il conto dà una formula molto semplice. Con $a$ voti per il vincitore e $b$ per lo sconfitto, la probabilità che il vincitore sia sempre in testa è
$$\frac{a-b}{a+b}.$$
Con 15 e 10 la probabilità è $5/25$, cioè il 20%: gli ordini in cui la chiusura resta sempre in testa sono 653 752 su più di tre milioni. Taoni verifica la formula su un caso piccolo, 3 voti contro 2: dei dieci ordini possibili soltanto due, AAABB e AABAB, tengono A sempre in testa, e $(3-2)/5\cdot10=2$. Il controllo di tutti i casi, qui, si può fare a mano.

## L'illusione del vantaggio iniziale {#illusione}

Elvira riflette su quella sera. La chiusura sempre in testa sembrò a molti il segno di una decisione schiacciante, e chi era favorevole al quarto raccolto si sentì sconfitto già dopo le prime schede. Eppure, dato il risultato finale, quella sequenza aveva una probabilità del 20%: in quattro spogli su cinque, con le stesse schede mescolate diversamente, il quarto raccolto sarebbe stato in parità o in vantaggio almeno per un momento.

Cesira trae due lezioni. La prima: l'andamento di uno spoglio dipende dall'ordine casuale in cui le schede vengono lette, e al risultato finale aggiunge soltanto rumore. Un vantaggio iniziale, anche lungo, è compatibile con un esito molto diverso. Con 13 voti contro 12 la probabilità che il vincitore sia sempre in testa scende a $1/25$, il 4%: in uno spoglio così, quasi sempre entrambe le parti sono in testa per qualche momento. La seconda: chi annuncia l'esito da un conteggio parziale prende un rischio che il calcolo può misurare, e quel rischio è grande proprio quando il risultato è vicino.

## Uno spoglio che chiunque può controllare {#controllo-pubblico}

Taoni chiede perché lo spoglio si facesse in pubblico, scheda per scheda, invece di affidarlo a un calcolatore che avrebbe dato il risultato in un istante. Elvira risponde che la colonia aveva deciso così dalla sua fondazione, per le decisioni che riguardano il lavoro di qualcuno. Ognuno dei presenti poteva contare da sé, e alla fine il numero sulla lavagna era stato controllato da venticinque persone. Un calcolatore avrebbe dato la stessa somma, ma nessuno dei presenti avrebbe potuto vederla formarsi.

Cesira collega la scelta al percorso. Uno spoglio pubblico è un controllo esaustivo: ogni scheda viene vista, nessun caso resta fuori, e il risultato non dipende dalla fiducia in uno strumento. Su venticinque schede è facile; su molte migliaia richiede tempo e organizzazione, ma resta possibile, perché il numero delle schede è finito. Nazzareno Pagliarani, che cura l'archivio, aggiunge che le schede di quella votazione sono ancora conservate, sigillate, e che chiunque potrebbe chiedere di ricontarle.

Elvira chiude il racconto con un'osservazione che non riguarda la matematica. Alcuni coltivatori lasciarono la sala convinti che la colonia avesse deciso in fretta. Due anni dopo il consiglio approvò un fondo per le serre di Rilo, con un sistema di irrigazione che non dipende dalla condotta della colonia, e due di quei coltivatori ci lavorano ancora.

## Che cosa resta {#bilancio}

Uno spoglio si descrive con un cammino che sale per ogni voto al vincitore e scende per ogni voto allo sconfitto. Il principio di riflessione conta i cammini che restano sempre sopra lo zero, e dà la probabilità $(a-b)/(a+b)$ che il vincitore sia sempre in testa. Il vantaggio durante lo spoglio dipende dall'ordine casuale delle schede e può ingannare, soprattutto quando il risultato è vicino. Uno spoglio pubblico è un controllo esaustivo che chiunque può ripetere, e la sua forza sta nel numero finito delle schede.

## Domande di controllo {#controllo}

::: esercizio Sempre in testa [base]
In una votazione finita 7 a 3, qual è la probabilità che il vincitore sia sempre in testa durante lo spoglio?
>>> soluzione
$(7-3)/(7+3)=4/10$, cioè il 40%.
:::

::: esercizio Quattro schede [base]
Con 3 voti per A e 1 per B, elenca i quattro ordini possibili e trova quelli in cui A è sempre in testa. Confronta con la formula.
>>> soluzione
BAAA, ABAA, AABA, AAAB. A è sempre in testa in AABA e AAAB: due su quattro. La formula dà $(3-1)/4=1/2$.
:::

::: esercizio Il pareggio finale [base]
Che cosa dice la formula quando i due candidati hanno lo stesso numero di voti? Spiega perché il risultato è ragionevole.
>>> soluzione
Con $a=b$ la formula dà 0: se alla fine c'è parità, il cammino torna a zero all'ultimo passo, e nessuno dei due può essere stato strettamente in testa per tutto lo spoglio.
:::
