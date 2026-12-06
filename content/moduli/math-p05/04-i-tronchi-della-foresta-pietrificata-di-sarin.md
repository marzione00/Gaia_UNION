---
id: m04
titolo: I tronchi della foresta pietrificata di Sarin
sottotitolo: Analogia di base fra la pietrificazione del legno, che sostituisce la materia cellula per cellula conservando la forma degli anelli, e gli automorfismi di un campo, che sostituiscono una radice con un'altra conservando ogni relazione razionale; la norma come traccia che resta, le sostituzioni vietate e i punti in cui l'immagine smette di funzionare
tipo: analogia
livello: base
minuti: 35
luogo: raro:fossili
concetti: automorfismi di un campo; campi quadratici e norma; gruppo di Galois e risolubilità per radicali
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Abitare un campo quadratico», «Un campo che ammette una riflessione algebrica» e «Quattro radici e soltanto quattro simmetrie»; l'analogia con la pietrificazione è proposta per questo pianeta
---
## Otto tronchi di pietra {#tronchi}

A qualche ora di cammino dalla colonia {{colonia}}, in una conca di fango indurito, giacciono otto tronchi pietrificati. Il più lungo misura 17 metri, e le fratture della pietra lo hanno spezzato in sezioni, come un tronco segato. Wanda Ricchiuti accompagna la classe di Ermelinda Saporiti e mostra una sezione levigata: si vedono gli anelli di accrescimento, i raggi che li attraversano, perfino il contorno delle cellule. Eppure la sezione è dura e fredda come un sasso, e graffia il vetro.

Wanda spiega che cosa è successo. Il legno fu sepolto rapidamente dal fango, al riparo dall'aria. L'acqua che filtrava nel terreno portava silice disciolta, e mentre la materia organica si decomponeva, la silice si depositava al suo posto, una cellula alla volta. Il risultato è quarzo con la forma del legno: la materia è cambiata, la disposizione è rimasta. I colori vengono da tracce di altri elementi, il rosso e il giallo da ossidi di ferro, il viola e il nero da ossidi di manganese. Forse quegli alberi erano antenati di una pianta erbacea che cresce ancora sul pianeta.

Kesiro osserva che da una sezione di pietra si possono contare gli anni di vita dell'albero, misurare quali estati furono buone, riconoscere un ramo: tutte le informazioni che dipendono dalla forma sono rimaste. Ermelinda propone di usare quella frase come guida per un'idea dell'algebra.

## Una sostituzione che conserva la forma {#sostituzione}

Nel campo $\mathbb Q(\sqrt2)$ ogni numero si scrive in un solo modo come $a+b\sqrt2$, con $a$ e $b$ razionali. Ermelinda propone una sostituzione: dovunque compare $\sqrt2$, scrivere $-\sqrt2$. Il numero $3+2\sqrt2$ diventa $3-2\sqrt2$, il numero $\sqrt2-1$ diventa $-\sqrt2-1$. I razionali, che non contengono $\sqrt2$, restano come sono.

La domanda decisiva è se la sostituzione rispetti i calcoli. Kesiro prova con un quadrato: $(1+\sqrt2)^2=3+2\sqrt2$. Sostituendo prima e calcolando poi, si ottiene $(1-\sqrt2)^2=1-2\sqrt2+2=3-2\sqrt2$, che è proprio l'immagine del risultato. Prova con un prodotto, $(3+\sqrt2)(1+2\sqrt2)=3+6\sqrt2+\sqrt2+4=7+7\sqrt2$; dall'altra parte, $(3-\sqrt2)(1-2\sqrt2)=3-6\sqrt2-\sqrt2+4=7-7\sqrt2$. Ermelinda spiega perché accade sempre. Nel prodotto di due elementi il coefficiente di $\sqrt2$ è $ad+bc$ e quello razionale è $ac+2bd$; cambiando segno a $b$ e $d$ il primo cambia segno e il secondo resta lo stesso. La sostituzione rispetta quindi somme e prodotti, ed è un automorfismo del campo.

Qui l'analogia comincia a lavorare. Un'uguaglianza vera fra numeri del campo è come un anello del tronco: una relazione fra le parti. La sostituzione cambia il «materiale», cioè quale delle due radici di $x^2=2$ si sta usando, e lascia intatte tutte le relazioni. Chi conoscesse soltanto le uguaglianze e fosse privo dei valori decimali sarebbe incapace di distinguere $\sqrt2$ da $-\sqrt2$: entrambi hanno quadrato 2, entrambi soddisfano le stesse equazioni razionali.

## Che cosa si conserva {#norma}

Dalla sezione di pietra Wanda misura lo spessore di ogni anello, una grandezza che il cambio di materia non ha toccato. Anche nel campo c'è una grandezza che la sostituzione lascia invariata. Il prodotto di un elemento per la sua immagine,
$$N(a+b\sqrt2)=(a+b\sqrt2)(a-b\sqrt2)=a^2-2b^2,$$
è la norma. È un numero razionale, e la sostituzione la manda in sé stessa, perché scambia semplicemente i due fattori. La norma è moltiplicativa: la norma di un prodotto è il prodotto delle norme. Wanda paragona la norma al numero degli anelli: due tronchi diversi possono avere lo stesso numero di anelli, e due numeri diversi possono avere la stessa norma, come $3+\sqrt2$ e $3-\sqrt2$, entrambi di norma 7. La norma registra qualcosa che i due materiali hanno in comune.

Questa traccia comune ha usi concreti. Per scrivere l'inverso di $a+b\sqrt2$ basta dividere la sua immagine per la norma, e così si razionalizzano i denominatori. Gli elementi di norma 1 a coefficienti interi danno le soluzioni dell'equazione $x^2-2y^2=1$. In ciascun caso una proprietà del campo grande si legge attraverso un numero razionale, come la storia di un albero si legge attraverso il quarzo.

## Sostituzioni che spezzano gli anelli {#vietate}

Kesiro propone sostituzioni più audaci. Nel campo $\mathbb Q(\sqrt2,\sqrt3)$, che contiene le due radici, perché non scambiare $\sqrt2$ con $\sqrt3$? Ermelinda gli chiede di applicare la sostituzione all'uguaglianza $\sqrt2\cdot\sqrt2=2$. Si otterrebbe $\sqrt3\cdot\sqrt3=2$, cioè $3=2$. Una relazione vera diventa falsa, come se la silice, invece di riempire le cellule, le avesse fuse in una massa informe. Lo scambio è vietato.

Un'altra proposta di Kesiro è sostituire $\sqrt2$ con il decimale $1{,}4142$, che gli sembra quasi uguale. Anche questa sostituzione spezza un anello: $1{,}4142^2=1{,}99996\ldots$, e l'uguaglianza esatta $(\sqrt2)^2=2$ diventa falsa. Un automorfismo deve mandare una radice di $x^2-2$ in una radice dello stesso polinomio, e le radici sono soltanto due.

Nel campo $\mathbb Q(\sqrt2,\sqrt3)$ le sostituzioni ammesse si ottengono scegliendo in modo indipendente il segno di $\sqrt2$ e il segno di $\sqrt3$: sono quattro. Si possono applicare una dopo l'altra, e il risultato è ancora una sostituzione ammessa; ognuna si annulla applicandola due volte. Formano un gruppo, il gruppo di Galois del campo, e la sua struttura racconta come le radici possono essere scambiate senza rompere alcuna relazione.

## Dove l'immagine cede {#limiti}

Wanda avverte che l'analogia va usata con prudenza, e la classe trova quattro punti in cui cede. Il primo riguarda la direzione. La pietrificazione è irreversibile: nessun processo riporta il quarzo a essere legno. Un automorfismo invece si inverte sempre, e nel caso di $\mathbb Q(\sqrt2)$ è l'inverso di sé stesso. Il secondo riguarda l'informazione. Il fossile ha perso la chimica del legno, gli zuccheri, le resine, l'acqua; dal quarzo non si risale alla densità del legno vivo. Un automorfismo conserva tutto, perché è una corrispondenza biunivoca, e ogni proprietà esprimibile con le operazioni del campo passa intatta dall'altra parte.

Il terzo punto riguarda ciò che resta fermo. Nella pietrificazione la materia cambia ovunque. In un automorfismo una parte del campo resta immobile, i razionali, e la scelta di ciò che deve restare fermo fa parte della definizione. Le sostituzioni che fissano i razionali sono quattro in $\mathbb Q(\sqrt2,\sqrt3)$; quelle che fissano anche $\sqrt3$ sono due. Più si chiede di conservare, meno sostituzioni restano possibili. Il quarto punto riguarda il numero: la pietrificazione accade una sola volta, a un tronco, mentre le sostituzioni si compongono fra loro e formano un gruppo, un oggetto matematico con una vita propria.

## Che cosa resta {#bilancio}

La foresta di Sarin suggerisce un modo di guardare i numeri: due radici della stessa equazione razionale sono come due materiali che riempiono la stessa forma. Le relazioni a coefficienti razionali sono la forma, e un automorfismo cambia il materiale senza toccarla. La norma è una traccia che i due materiali condividono, e le sostituzioni ammesse formano un gruppo che dice quante scelte di materiale sono compatibili con la forma. Le differenze, cioè la reversibilità, l'assenza di perdite, la parte che resta fissa e la possibilità di comporre le sostituzioni, mostrano dove l'algebra è più rigida e più ricca dell'immagine geologica.

## Domande di controllo {#controllo}

::: esercizio Un'immagine da verificare [base]
Applica la sostituzione $\sqrt2\mapsto-\sqrt2$ a entrambi i membri di $(2+\sqrt2)(2-\sqrt2)=2$ e verifica che l'uguaglianza resta vera.
>>> soluzione
Si ottiene $(2-\sqrt2)(2+\sqrt2)=2$: i due fattori si sono scambiati, e il prodotto è lo stesso. Il secondo membro, razionale, resta 2.
:::

::: esercizio Due numeri con la stessa norma [base]
Calcola la norma di $5+3\sqrt2$ e di $5-3\sqrt2$, e trova un terzo elemento con la stessa norma.
>>> soluzione
Entrambe valgono $25-18=7$. Anche $3+\sqrt2$ ha norma $9-2=7$.
:::

::: esercizio Una sostituzione che rompe una relazione [medio]
Mostra che la sostituzione che manda $\sqrt3$ in $2\sqrt3$ e lascia fissi i razionali rispetta le somme e spezza una relazione moltiplicativa.
>>> soluzione
Le somme restano somme, perché la sostituzione è lineare. L'uguaglianza $\sqrt3\cdot\sqrt3=3$ diventerebbe invece $2\sqrt3\cdot2\sqrt3=3$, cioè $12=3$, falsa: la sostituzione non è un automorfismo.
:::
