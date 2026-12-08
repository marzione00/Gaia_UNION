---
id: m05
titolo: Due sensori su tre
sottotitolo: Laboratorio rapido all'avamposto che studia le tracce dei ghiacciai del passato, dove un allarme scatta per un solo sensore impazzito, per progettare con le tavole di verità una regola di voto a maggioranza e verificare che due circuiti diversi dicano la stessa cosa
tipo: laboratorio
livello: applica
minuti: 30
luogo: sito:avamposto
concetti: connettivi e tavole di verità; implicazione e doppia implicazione; proposizioni ed enunciati aperti
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Una conclusione deve seguire dalle ipotesi» e «Quantificatori, negazioni e controesempi»; unità «Linguaggio e ragionamento matematico» del percorso guidato
c-rig: 2^3
c-rig4: 2^4
---
## Un allarme di troppo {#allarme}

All'Excubitorium Mosol nove ricercatori studiano le tracce dei ghiacciai del passato e una specie che cresce soltanto sulle morene della zona, Pulvinessa morenica. Sul pendio sopra l'avamposto tre inclinometri, chiamati $A$, $B$ e $C$, sorvegliano un lembo di ghiaccio che potrebbe scivolare. Finora l'allarme suonava appena uno dei tre segnalava un movimento. In una settimana è suonato quattro volte, e quattro volte era colpa di un solo sensore, il $B$, con un cavo danneggiato dal gelo.

Agnese Montanari, tecnica dell'avamposto, propone una regola diversa: l'allarme deve suonare quando almeno due sensori su tre segnalano movimento. Prima di riprogrammare la centralina vuole essere certa che la nuova regola faccia ciò che dice. Il laboratorio ripercorre il suo lavoro, con carta, matita e una tavola di verità.

## Le proposizioni in gioco {#proposizioni}

Ogni sensore produce un enunciato aperto nel tempo: «il sensore $A$ segnala movimento» è vero o falso a seconda dell'istante. In un istante fissato le tre frasi diventano tre proposizioni, che indichiamo con le lettere $A$, $B$, $C$ e con i valori V e F. Con tre proposizioni ci sono $2\cdot2\cdot2={{rig|0}}$ combinazioni possibili di valori, e una tavola di verità le elenca tutte, una per riga. Conviene scriverle con un ordine sistematico, come si contano i numeri in base due, per essere sicuri di non dimenticarne nessuna.

## Prima formula: tre coppie {#coppie}

«Almeno due sensori su tre» significa che è vera almeno una delle tre coppie $A$ e $B$, $A$ e $C$, $B$ e $C$. Agnese scrive
$$M_1=(A\wedge B)\vee(A\wedge C)\vee(B\wedge C).$$
La tavola si compila colonna per colonna: prima le tre congiunzioni, poi la disgiunzione.

| $A$ | $B$ | $C$ | $A\wedge B$ | $A\wedge C$ | $B\wedge C$ | $M_1$ |
|---|---|---|---|---|---|---|
| V | V | V | V | V | V | V |
| V | V | F | V | F | F | V |
| V | F | V | F | V | F | V |
| V | F | F | F | F | F | F |
| F | V | V | F | F | V | V |
| F | V | F | F | F | F | F |
| F | F | V | F | F | F | F |
| F | F | F | F | F | F | F |

$M_1$ è vera nelle quattro righe con almeno due V e falsa nelle altre quattro. Il sensore $B$ impazzito, da solo, produce la sesta riga, dove $M_1$ è falsa: l'allarme tace, come voluto.

## Seconda formula: un'altra strada {#seconda}

Un collega di Agnese, che preferisce ragionare per casi, propone un circuito diverso: se $A$ segnala movimento, basta che lo segnali anche uno fra $B$ e $C$; se $A$ tace, devono segnalarlo entrambi. La sua formula è
$$M_2=\big(A\wedge(B\vee C)\big)\vee\big(\neg A\wedge B\wedge C\big).$$
Le due formule sono equivalenti? Due proposizioni composte sono logicamente equivalenti quando hanno lo stesso valore di verità in ogni riga; in quel caso la doppia implicazione $M_1\Leftrightarrow M_2$ è vera in tutte le righe, ed è una tautologia. Il laboratorio consiste nel compilare la tavola di $M_2$ e confrontarla con quella di $M_1$. Nella prima riga $A$ è vera e $B\vee C$ è vera, quindi $M_2$ è vera. Nella quarta riga $A$ è vera e $B\vee C$ è falsa, e la seconda parte richiede $\neg A$, falsa: $M_2$ è falsa. Nella quinta riga $A$ è falsa e $B\wedge C$ è vera, quindi la seconda parte è vera. Procedendo così per tutte le otto righe si trova la stessa colonna di $M_1$: i due circuiti sono equivalenti, anche se scritti in modo diverso.

La verifica per righe funziona perché i casi sono finiti. Con $n$ proposizioni le righe sono $2^n$: per i quattro ingressi del paragrafo seguente diventano {{rig4|0}}, per venti ingressi più di un milione. Oltre una certa dimensione si usano le leggi della logica, che trasformano una formula in un'altra senza elencare i casi.

## Il tasto di manutenzione {#manutenzione}

I tecnici chiedono un tasto di manutenzione $T$: quando qualcuno lavora sul pendio, i sensori vengono urtati e l'allarme deve tacere. La regola finale è
$$\text{allarme}=M_1\wedge\neg T.$$
Agnese scrive anche la condizione di silenzio, cioè la negazione dell'allarme, per stamparla sul pannello. Con la legge di De Morgan $\neg(P\wedge Q)\iff\neg P\vee\neg Q$ ottiene
$$\neg\,\text{allarme}=\neg M_1\vee T,$$
che a parole dice: l'allarme tace se meno di due sensori segnalano movimento, oppure se è attivo il tasto di manutenzione. Il pannello mostra la frase in questa forma, più facile da controllare per chi passa di lì.

## Il collaudo sul campo {#collaudo}

Il giorno seguente Agnese collauda la centralina scollegando i sensori uno alla volta e simulando i movimenti con una livella. Per ciascuna delle otto combinazioni registra se l'allarme suona, con il tasto di manutenzione spento, e poi ripete tre combinazioni con il tasto acceso. Le undici prove coincidono con la tavola. Il sensore $B$ viene riparato, e la regola di maggioranza resta: un guasto singolo ora produce un messaggio di manutenzione e lascia l'allarme muto.

## La stessa idea nello spazio {#spazio}

Il voto a maggioranza non è un'invenzione dell'avamposto. Gli ingegneri lo chiamano ridondanza tripla: tre copie dello stesso circuito eseguono lo stesso calcolo, e un circuito di voto sceglie il risultato su cui concordano almeno due copie. Un guasto in una copia viene così mascherato dalle altre due. Il calcolatore di guida del razzo Saturn V, che portò gli equipaggi del programma Apollo verso la Luna, usava proprio questa tecnica nella sua logica, perché un errore durante il lancio non si sarebbe potuto correggere. La stessa idea si ritrova oggi in molti sistemi di controllo degli aerei e delle centrali.

La tavola di verità di Agnese descrive esattamente il circuito di voto. Ha però un limite che Agnese annota nel registro: la maggioranza protegge da un guasto singolo, e cede se due sensori si guastano nello stesso modo, per esempio perché lo stesso gelo ha danneggiato due cavi uguali. Per questo, nei sistemi più critici, le tre copie vengono costruite in modo diverso, con componenti di fabbricanti diversi, così che un difetto comune sia meno probabile. La logica garantisce che la regola faccia ciò che dice; la scelta dei sensori decide se ciò che dice basta.

## Domande di controllo {#controllo}

::: esercizio Un sensore in più [medio]
Con quattro sensori, la regola «almeno tre su quattro» quante righe della tavola rende vere?
>>> soluzione
Le righe sono {{rig4|0}}. Quelle con esattamente tre V sono 4, una per ciascun sensore spento, e quella con quattro V è una: in tutto 5 righe. Chi conta soltanto le righe con tre V dimentica che «almeno tre» comprende anche il caso con tutti i sensori attivi.
:::

::: esercizio La condizione di silenzio [medio]
Scrivi la negazione di $(A\wedge B)\vee C$ usando le leggi di De Morgan, e controllala nella riga $A$ vera, $B$ falsa, $C$ falsa.
>>> soluzione
$\neg\big((A\wedge B)\vee C\big)\iff\neg(A\wedge B)\wedge\neg C\iff(\neg A\vee\neg B)\wedge\neg C$. Nella riga indicata la formula di partenza è falsa, perché $A\wedge B$ e $C$ sono false; la negazione è vera, perché $\neg B$ e $\neg C$ sono vere.
:::

::: esercizio Equivalenti o no [medio]
Le formule $A\Rightarrow B$ e $\neg A\vee B$ sono equivalenti? Rispondi compilando le quattro righe.
>>> soluzione
Sì. Entrambe sono false soltanto nella riga con $A$ vera e $B$ falsa, e vere nelle altre tre. Per questo un'implicazione si può sempre riscrivere come una disgiunzione, ed è la forma da usare quando un linguaggio di programmazione offre soltanto «e», «oppure» e «non».
:::
