---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, da una tavola di verità di quattro righe allo spoglio di una votazione, con le cupole delle stromatoliti da individuare con poche domande, un ottagono da dividere in triangoli, una scacchiera mutilata, le monete da 3 e da 5 e le catene infinite di basi
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: algebra booleana; controllo esaustivo su un dominio finito; principio di induzione; induzione forte; torri di Hanoi e ottimalità; invariante; albero delle decisioni e limite inferiore; numeri di Catalan; cammini di Dyck e principio di riflessione; serie formali; insiemi numerabili; argomento diagonale
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafo «Problemi: riconoscere la struttura prima di contare» e problemi AV-P01.01–AV-P01.05; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Una parte dei problemi è ambientata nella colonia {{colonia}} e nei luoghi vicini. Alle Stromatoliti di Ulcor le cupole sono 28. Il contatore dei carichi della Miniera Ismo ha un registro di otto cifre binarie. Le schede, le monete e le scacchiere dei problemi sono inventate per gli esercizi, così come i risultati delle votazioni.

## Come verificare un risultato {#verifica}

Un'affermazione su un numero finito di casi si verifica controllandoli tutti, e il controllo è una dimostrazione. Una formula per tutti i naturali si controlla su qualche valore e si dimostra con l'induzione, verificando sia il caso iniziale sia il passo. Un conteggio si verifica sui casi piccoli, elencandoli, e confrontando il risultato della ricorrenza con quello della formula esplicita. Un'impossibilità si dimostra con un invariante; una possibilità con una costruzione. Per gli insiemi infiniti si controlla che ogni elemento compaia dopo un numero finito di passi.

## Livello base {#base}

::: esercizio Una legge di De Morgan [base]
Dimostra con una tavola di verità che $\neg(a\wedge b)$ e $(\neg a)\vee(\neg b)$ hanno sempre lo stesso valore. Perché il controllo è una dimostrazione?
>>> soluzione
Le combinazioni sono quattro: per $(0,0)$, $(0,1)$, $(1,0)$ entrambe valgono 1, per $(1,1)$ entrambe valgono 0. I casi possibili sono esattamente quattro e sono stati controllati tutti.
:::

::: esercizio Le potenze di 2 [base]
Dimostra per induzione che $1+2+4+\dots+2^{n-1}=2^n-1$ per ogni $n\ge1$.
>>> soluzione
Per $n=1$: $1=2^1-1$. Se vale per $n$, aggiungendo $2^n$ si ottiene $2^n-1+2^n=2^{n+1}-1$.
:::

::: esercizio Sei dischi [base]
Quante mosse richiede la torre di Hanoi con sei dischi? Quante volte si muove il disco più piccolo?
>>> soluzione
$2^6-1=63$ mosse. Il disco più piccolo si muove $2^5=32$ volte, una mossa sì e una no.
:::

::: esercizio Le cupole delle stromatoliti [base]
Taoni pensa a una delle 28 cupole delle Stromatoliti di Ulcor. Quante domande con risposta sì o no servono, nel caso peggiore, per individuarla?
>>> soluzione
$2^4=16<28\le32=2^5$: servono 5 domande.
:::

::: esercizio Il contatore a otto cifre [base]
Scrivi 200 con otto cifre binarie. Che cosa legge il contatore della miniera dopo 300 carichi, senza segnale di traboccamento?
>>> soluzione
$200=128+64+8$, cioè $11001000$. Dopo 300 carichi legge $300-256=44$, cioè $00101100$.
:::

## Livello medio {#medio}

::: esercizio Il sesto numero di Catalan [medio]
Calcola $C_6$ con la ricorrenza, a partire da $C_0,\dots,C_5$, e verifica il risultato con la formula esplicita.
>>> soluzione
$C_6=C_0C_5+C_1C_4+C_2C_3+C_3C_2+C_4C_1+C_5C_0=42+14+10+10+14+42=132$. La formula dà $\binom{12}{6}/7=924/7=132$.
:::

::: esercizio Un ottagono [medio]
In quanti modi si divide in triangoli un ottagono convesso con diagonali che non si incrociano? Quante diagonali usa ogni divisione, e quanti triangoli?
>>> soluzione
Un poligono con $n+2$ vertici dà $C_n$: con 8 vertici, $C_6=132$. Ogni divisione usa $8-3=5$ diagonali e forma $8-2=6$ triangoli.
:::

::: esercizio La frazione tre quarti [medio]
Nell'elenco delle frazioni positive ridotte per diagonali $p+q=2,3,4,\dots$, con $p$ crescente in ogni diagonale, in quale posizione compare $\tfrac34$?
>>> soluzione
Le diagonali da 2 a 6 danno 1; $\tfrac12$, 2; $\tfrac13$, 3; $\tfrac14$, $\tfrac23$, $\tfrac32$, 4; $\tfrac15$, 5: undici frazioni. La diagonale 7 comincia con $\tfrac16$, $\tfrac25$, $\tfrac34$: la frazione è la quattordicesima.
:::

::: esercizio La scacchiera mutilata [medio]
Da una scacchiera $8\times8$ si tolgono due caselle d'angolo opposte. Spiega perché le 62 caselle rimaste non si possono coprire con 31 tessere da due caselle adiacenti.
>>> soluzione
Due angoli opposti hanno lo stesso colore. Restano 32 caselle di un colore e 30 dell'altro, mentre ogni tessera copre una casella per colore. La differenza fra i due colori è un invariante uguale a zero per qualunque insieme di tessere, e qui vale 2.
:::

::: esercizio Due righe del registro [medio]
Le righe $1011011$ con parità 1 e $1001011$ con parità 1 vengono lette dalla memoria. Quale contiene sicuramente un errore? Che cosa si può dire dell'altra?
>>> soluzione
La prima ha $5+1=6$ uni, numero pari: nessun errore rilevato, oppure un numero pari di errori. La seconda ha $4+1=5$ uni, numero dispari: contiene sicuramente un errore.
:::

## Livello avanzato {#avanzato}

::: esercizio Monete da 3 e da 5 [avanzato]
Dimostra con l'induzione forte che ogni importo intero di almeno 8 unità si può pagare con monete da 3 e da 5.
>>> soluzione
Casi iniziali: $8=3+5$, $9=3+3+3$, $10=5+5$. Per $n\ge11$, l'importo $n-3$ è almeno 8 e per ipotesi si paga; aggiungendo una moneta da 3 si paga $n$.
:::

::: esercizio La serie di Fibonacci [avanzato]
La successione $f_0=0$, $f_1=1$, $f_{n+2}=f_{n+1}+f_n$ definisce la serie formale $F(z)=\sum f_nz^n$. Dimostra che $(1-z-z^2)F(z)=z$ e trova il coefficiente di $z^8$.
>>> soluzione
Al grado 0 il prodotto dà $f_0=0$, al grado 1 dà $f_1-f_0=1$, a ogni grado $n\ge2$ dà $f_n-f_{n-1}-f_{n-2}=0$. Il coefficiente costante di $1-z-z^2$ è 1, quindi la serie è invertibile e $F(z)=z/(1-z-z^2)$. I termini sono 0, 1, 1, 2, 3, 5, 8, 13, 21: il coefficiente di $z^8$ è 21.
:::

::: esercizio Una bilancia a tre risposte [avanzato]
Una pesata su una bilancia a due piatti ha tre risposte: pende a sinistra, pende a destra, equilibrio. Fra 27 monete una è più pesante. Quante pesate servono almeno? Descrivi una strategia che le raggiunge.
>>> soluzione
Un albero con tre rami per nodo e profondità $k$ ha al più $3^k$ foglie; con $3^3=27$ servono almeno 3 pesate. Si dividono le monete in tre gruppi di 9, se ne pesano due: il gruppo più pesante, o quello escluso se c'è equilibrio, contiene la moneta. Si ripete con 3 gruppi di 3, poi di 1.
:::

::: esercizio Catene di basi [avanzato]
Dimostra che le catene finite di basi A, U, G, C formano un insieme numerabile, e che le catene infinite non lo sono.
>>> soluzione
Le catene finite si elencano per lunghezza: ogni gruppo di lunghezza $n$ ha $4^n$ elementi, un numero finito. Dato un elenco di catene infinite, si costruisce una catena che al posto $n$ ha una base diversa da quella della catena numero $n$: manca dall'elenco, per l'argomento diagonale.
:::

::: esercizio Uno spoglio nove a sei [avanzato]
Una votazione finisce 9 a 6. Quanti ordini delle schede tengono il vincitore sempre strettamente in testa, e con quale probabilità?
>>> soluzione
Gli ordini sono $\binom{15}{6}=5005$. La probabilità è $(9-6)/15=1/5$, quindi gli ordini favorevoli sono $5005/5=1001$.
:::
