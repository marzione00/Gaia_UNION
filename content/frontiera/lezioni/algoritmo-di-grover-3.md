---
unit: algoritmo-di-grover-3
titolo: Costruzione dell'oracolo
sottotitolo: Dalle condizioni scritte a parole al segno meno, e che cosa fare se le soluzioni sono in numero ignoto
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Formula logica come problema di ricerca
Anna, Bruno e Carla decidono chi viene alla riunione. Deve esserci almeno uno fra Anna e Bruno. Se viene Anna deve venire anche Carla. Bruno e Carla insieme litigano, e quindi al più uno dei due. Chi può venire? E come si spiega tutto questo a una porta quantistica?
:::

Finora la scatola era data: riconosceva le soluzioni e basta. In un caso vero la scatola va costruita, porta per porta, a partire dalle condizioni. È il pezzo più lungo del circuito, e di solito decide quanto costa l'intera ricerca. Nei libri la scatola si chiama **oracolo**.

Resta poi una domanda che la [formula del numero di passi](unit:algoritmo-di-grover-2) lascia aperta: di solito nessuno sa in anticipo quante siano le soluzioni.

## L'idea in parole {#idea}

::: idea Un tavolo di controllori
Un documento passa davanti a tre controllori. Ognuno guarda una regola sola e, se è rispettata, alza la propria bandierina. In fondo un notaio mette un timbro soltanto se vede tutte le bandierine alzate. Poi i controllori ripassano in ordine inverso, e ciascuno abbassa la propria: sul tavolo resta il documento, timbrato o no, e nient'altro.
:::

Le bandierine sono qubit di servizio, uno per condizione. Il timbro è un segno meno. Il ripasso al contrario è il [disfare](unit:porte-a-piu-qubit-3) che permette ai casi di interferire ancora.

L'analogia ha due limiti.

- I controllori vedono un documento alla volta. Qui passano davanti a loro tutti i casi, come termini di uno stato.
- Un timbro si vede. Il segno meno resta invisibile finché il ribaltamento non lo trasforma in ampiezza.

## L'esperimento guidato {#esperimento}

Nel laboratorio la formula ha tre lettere e tre condizioni. In alto c'è il circuito della scatola: i fili alti sono le lettere, quelli bassi i qubit di servizio. In basso le probabilità degli otto casi.

::: previsione Iterazioni per due soluzioni su otto
Le tre condizioni hanno due soluzioni su otto casi. Quanti passi di ricerca servono, e con quale probabilità si riesce?
( ) Due passi, quasi con certezza.
(x) Un passo, con certezza.
( ) Un passo, metà delle volte, perché le soluzioni sono due.
( ) Nessuno: con un quarto di soluzioni conviene tirare a sorte.
>>> esito
Due su otto è un quarto, il caso fortunato: si parte da $30°$ e un passo porta a $90°$. Ogni lettura dà una delle due soluzioni, metà delle volte ciascuna.
:::

::: laboratorio ricerca
{"vista":"clausole","lettere":3,"clausole":["a b","¬a c","¬b ¬c"],"passi":1,"passo":0,"scelte":[{"nome":"la riunione","clausole":["a b","¬a c","¬b ¬c"],"passi":1},{"nome":"una condizione in più","clausole":["a b","¬a c","¬b ¬c","a ¬b"],"passi":1},{"nome":"una condizione in meno","clausole":["a b","¬a c"],"passi":1}]}
---
Segui i tre tempi della scatola: calcolo, segno, disfacimento. Poi aggiungi una condizione: quante soluzioni restano, e perché le probabilità cambiano anche se il numero di passi è lo stesso? Infine togline una.
:::

Le porte della terza parte sono quelle della prima, in ordine inverso. Più di metà del circuito serve a rimettere a posto.

## Il formalismo {#formalismo}

Una **clausola** è un elenco di lettere, ciascuna affermata o negata, unite da «oppure»: $a\vee b$, $\neg a\vee c$. Una formula è un elenco di clausole che devono essere vere tutte. Le tre condizioni della riunione diventano

$$(a\vee b)\wedge(\neg a\vee c)\wedge(\neg b\vee\neg c).$$

**Una clausola.** È falsa in un caso soltanto, quando tutte le sue lettere sono false. Il qubit di servizio parte da $1$, e una $X$ con tanti controlli quante sono le lettere lo spegne in quel caso. Un controllo scatta quando il suo filo vale $1$: perciò le lettere **affermate** si capovolgono prima e dopo con una $X$, quelle negate restano come sono.

::: lettura I tre tempi della scatola
{"w":436,"h":166,"items":[{"t":"line","p":[96,40,420,40],"c":"muted","w":1.8},{"t":"line","p":[96,45,420,45],"c":"muted","w":1.8},{"t":"text","p":[86,47],"s":"variabili","size":14,"c":"muted","a":"end"},{"t":"line","p":[96,96,420,96],"c":"muted","w":1.8},{"t":"line","p":[96,101,420,101],"c":"muted","w":1.8},{"t":"text","p":[86,103],"s":"servizio","size":14,"c":"muted","a":"end"},{"t":"rect","p":[140,18,62,104],"c":"body","r":6},{"t":"rect","p":[140,18,62,104],"c":"force","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[171.0,77.0],"s":"V","size":20,"c":"ax","i":true,"parte":"v"},{"t":"rect","p":[322,18,62,104],"c":"body","r":6},{"t":"rect","p":[322,18,62,104],"c":"force2","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[353.0,77.0],"s":"V†","size":20,"c":"ax","i":true,"parte":"w"},{"t":"rect","p":[236,76,52,46],"c":"body","r":6},{"t":"rect","p":[236,76,52,46],"c":"accent","r":6,"vuoto":true,"parte":"z"},{"t":"text","p":[262.0,106.0],"s":"Z","size":20,"c":"ax","i":true,"parte":"z"},{"t":"text","p":[171,152],"s":"calcola","size":14.5,"c":"force","parte":"v"},{"t":"text","p":[262,152],"s":"segna","size":14.5,"c":"accent","parte":"z"},{"t":"text","p":[353,152],"s":"disfa","size":14.5,"c":"force2","parte":"w"}]}
---
$$\ket x\ket{0\cdots0}\;\parte{v}{\xrightarrow{\;V\;}}\;\ket x\ket{c(x)}\;\parte{z}{\xrightarrow{\;Z\;}}\;(-1)^{f(x)}\ket x\ket{c(x)}\;\parte{w}{\xrightarrow{\;V^\dagger\;}}\;(-1)^{f(x)}\ket x\ket{0\cdots0}$$

[v] $V$ : calcola su ogni qubit di servizio se la sua clausola è vera
[z] $Z$ : una $Z$ controllata da tutti i servizi: segno meno se sono tutti a $1$
[w] $V^\dagger$ : le porte di $V$ al contrario: i servizi tornano a $0$
:::

::: legge Costo dell'oracolo
Una formula con $m$ clausole di $k$ lettere si segna con $m$ qubit di servizio, $2m$ porte $X$ con $k$ controlli e una $Z$ con $m-1$ controlli. Il costo cresce in proporzione alla lunghezza della formula, qualunque sia il numero $2^n$ dei casi.
:::

Lo stesso schema vale per ogni programma che controlla una soluzione: si riscrive con porte reversibili, si esegue, si mette il segno, si esegue al contrario. È la ragione per cui la ricerca si applica a tutti i problemi di [NP](unit:p-np-e-np-completezza-1), cioè a quelli in cui una soluzione si controlla in fretta.

**Se il numero di soluzioni è ignoto.** Senza $M$ il numero giusto di passi non si può calcolare. Il rimedio è tirare a sorte anche quello. Si fissa un tetto, si sceglie a caso un numero di passi sotto il tetto, si cerca e si **controlla** la lettura con una domanda ordinaria. Se è sbagliata, si alza il tetto del $20\%$ e si riprova.

::: legge Ricerca con numero ignoto di soluzioni
Con il tetto che cresce di un quinto ogni volta, fino a $\sqrt N$, una soluzione si trova in media con meno di $\tfrac9{2\sin2\theta}$ passi, se $M$ è diverso da zero e al più $\tfrac34N$. Per $M$ piccolo sono circa $\tfrac94\sqrt{\tfrac NM}$.
:::

È un limite prudente: in pratica il costo è circa il doppio di quello che si pagherebbe conoscendo $M$. Quando le soluzioni mancano del tutto il metodo continuerebbe per sempre. Dopo un numero fissato di tentativi falliti ci si ferma, e si conclude che probabilmente non esistono.

::: approfondimento Riuso dei qubit di servizio
Con molte clausole i qubit di servizio diventano la voce più cara. Si può usarne uno solo che **conta** le clausole vere, invece di uno per ciascuna: un contatore di $\lceil\log_2(m+1)\rceil$ qubit, che ogni clausola fa avanzare di uno. Il segno si mette se il contatore vale $m$, e poi si conta all'indietro. Con $200$ clausole si passa da $200$ qubit a $8$, più uno per la clausola in esame, e in cambio ogni clausola costa di più. Lo scambio fra spazio e tempo è lo stesso dei programmi ordinari.
:::

## Le dimostrazioni {#dimostrazione}

**La scatola è giusta.** $V$ porta $\ket x\ket{0\cdots0}$ in $\ket x\ket{c(x)}$, dove il bit $c_j(x)$ dice se la clausola $j$ è vera. La $Z$ controllata moltiplica per $-1$ esattamente quando tutti i $c_j$ valgono $1$, cioè quando $f(x)=1$. È un numero davanti al termine, e $V^\dagger$ lo lascia passare: riporta $\ket x\ket{c(x)}$ in $\ket x\ket{0\cdots0}$. Vale per ogni $x$, quindi per ogni sovrapposizione. $\square$

**Un numero di passi a caso.** Se $k$ è uniforme fra $0$ e $K-1$, la probabilità media di riuscire è

$$\frac1K\sum_{k=0}^{K-1}\sin^2\bigl((2k+1)\theta\bigr)=\frac12-\frac{\sin(4K\theta)}{4K\sin2\theta}.$$

Si ottiene scrivendo $\sin^2\beta=\tfrac12(1-\cos2\beta)$ e sommando i coseni di angoli equidistanti. Se $K\ge\tfrac1{\sin2\theta}$, il secondo termine è al più $\tfrac14$, e la probabilità è almeno $\tfrac14$. Per $M$ piccolo $\tfrac1{\sin2\theta}\approx\tfrac12\sqrt{\tfrac NM}$: appena il tetto supera questo valore, ogni tentativo riesce almeno una volta su quattro. $\square$

## Esempi svolti {#esempi}

::: esempio Soluzioni e porta di una clausola
Trova a mano chi può venire, e scrivi la porta della clausola $a\vee b$.

**Se Anna viene.** Viene anche Carla, e quindi Bruno resta a casa: $abc=101$.

**Se Anna resta a casa.** Deve venire Bruno, e quindi Carla no: $abc=010$.

**La clausola.** $X$ sul servizio, che va a $1$. $X$ su $a$ e su $b$, Toffoli con controlli $a$ e $b$, $X$ su $a$ e su $b$. Il servizio si spegne soltanto se $a$ e $b$ erano entrambi $0$.
:::

::: esempio Colorazione di un ciclo con due colori
Quattro colleghi siedono in cerchio, e i vicini devono stare in turni diversi. Un bit per persona dice il turno. Com'è fatta la scatola? Quanti passi servono?

**Le condizioni.** Quattro, una per coppia di vicini: $x_i\neq x_j$. Due CNOT verso un servizio scrivono $x_i\oplus x_j$, che vale $1$ se sono diversi: nessuna Toffoli.

**La scatola.** Otto CNOT, una $Z$ con tre controlli, otto CNOT.

**I passi.** Le soluzioni sono $0101$ e $1010$, due su sedici: la stessa quota di una su otto. Due passi, con probabilità $\tfrac{121}{128}\approx94{,}5\%$.
:::

::: esempio Costo di una formula con $200$ clausole
Una formula ha $50$ lettere e $200$ clausole di tre lettere, con una soluzione. Stima le porte Toffoli dell'intera ricerca, contando tre Toffoli per ogni $X$ con tre controlli e $400$ per la $Z$ finale.

**La scatola.** $2\cdot200\cdot3+400=1600$ Toffoli.

**I passi.** $\tfrac\pi4\cdot2^{25}\approx2{,}64\cdot10^7$.

**La lettura.** In tutto $4{,}2\cdot10^{10}$ Toffoli: a centomila al secondo, quasi cinque giorni. I programmi ordinari per queste formule sfruttano la loro struttura e ne risolvono di molto più grandi in pochi secondi. La ricerca di Grover batte la forza bruta; battere un buon programma è un altro discorso.
:::

```qsharp La riunione, trovata con un passo
import Std.Measurement.*;

/// Il servizio vale 1 se la clausola è vera. «positive» dice quali lettere sono affermate.
operation Clausola(lettere : Qubit[], positive : Bool[], servizio : Qubit) : Unit is Adj {
    X(servizio);
    within {
        for i in 0..Length(lettere) - 1 { if positive[i] { X(lettere[i]); } }
    } apply { Controlled X(lettere, servizio); }
}

operation Scatola(v : Qubit[]) : Unit {
    use s = Qubit[3];
    within {                                         // calcola, e alla fine disfa da solo
        Clausola([v[0], v[1]], [true, true], s[0]);
        Clausola([v[0], v[2]], [false, true], s[1]);
        Clausola([v[1], v[2]], [false, false], s[2]);
    } apply { Controlled Z(s[1...], s[0]); }         // il segno
}

operation Ribalta(v : Qubit[]) : Unit {
    within {
        for q in v { H(q); X(q); }
    } apply { Controlled Z(v[1...], v[0]); }
}

operation Main() : Unit {
    mutable buone = 0;
    for _ in 1..200 {
        use v = Qubit[3];
        for q in v { H(q); }
        Scatola(v);
        Ribalta(v);
        let r = MResetEachZ(v);
        let (a, b, c) = (r[0] == One, r[1] == One, r[2] == One);
        if (a or b) and (not a or c) and (not b or not c) { set buone += 1; }
    }
    Message($"letture che rispettano le tre condizioni: {buone} su 200");
}
>>> uscita
letture che rispettano le tre condizioni: 200 su 200
```

In Q# la coppia `within` e `apply` scrive da sola la parte che disfa. L'ultima riga controlla ogni lettura con le condizioni ordinarie.

## Gli errori tipici {#errori}

::: errore Qubit di servizio lasciati sporchi
Senza la terza parte ogni caso porta con sé i propri servizi, e i casi con servizi diversi smettono di interferire. Il ribaltamento lavora su gruppi separati, e la soluzione cresce molto meno.
:::

::: errore Verifica della lettura omessa
La lettura è sbagliata ogni tanto anche con il numero giusto di passi, e quasi sempre se le soluzioni non esistono. Il controllo ordinario costa una domanda sola e va sempre fatto.
:::

::: errore Interrogazioni contate senza le porte
Una domanda contiene l'intera formula, scritta due volte. Con clausole lunghe o con conti aritmetici la scatola può costare milioni di porte, e il guadagno sulla radice deve ripagarle.
:::

## Esercizi {#esercizi}

::: esercizio Circuito di una clausola con negazioni [base]
Scrivi il circuito della clausola $\neg a\vee b\vee\neg c$. In quale caso il servizio si spegne?
>>> soluzione
**Il caso falso.** $a=1$, $b=0$, $c=1$.
---
**Il circuito.** $X$ sul servizio, $X$ su $b$, una $X$ con controlli $a,b,c$ sul servizio, $X$ su $b$. Si capovolge soltanto la lettera affermata.
:::

::: esercizio Conteggio delle soluzioni di una formula [base]
Quante soluzioni ha $(a\vee b)\wedge(\neg a\vee c)$? Quale probabilità di riuscire dà un passo?
>>> soluzione
**Le soluzioni.** Con $a=1$ serve $c=1$, e $b$ è libero: $101$, $111$. Con $a=0$ serve $b=1$, e $c$ è libero: $010$, $011$. In tutto quattro.
---
**Un passo.** Metà dei casi: l'angolo è $45°$ e la probabilità resta $\tfrac12$. Tirare a sorte e controllare fa altrettanto.
:::

::: esercizio Effetto di un residuo non cancellato [medio]
Due bit, soluzione $11$. La scatola scrive su un servizio se $x=11$, mette il segno e **non** disfa. Dopo il ribaltamento sui due bit, con quale probabilità si legge $11$? Quanto sarebbe disfacendo?
>>> soluzione
**Lo stato.** $\tfrac12\bigl(\ket{00}+\ket{01}+\ket{10}\bigr)\ket0-\tfrac12\ket{11}\ket1$: due gruppi che non si mescolano.
---
**Il gruppo con servizio 0.** Ampiezze $\tfrac12,\tfrac12,\tfrac12,0$, media $\tfrac38$. Su $11$ si arriva a $\tfrac34$.
---
**Il gruppo con servizio 1.** Ampiezze $0,0,0,-\tfrac12$, media $-\tfrac18$. Su $11$ si arriva a $-\tfrac14+\tfrac12=\tfrac14$.
---
**Il totale.** $\tfrac9{16}+\tfrac1{16}=\tfrac58$. Disfacendo, un passo su quattro casi dà la certezza.
:::

::: esercizio Numero medio di tentativi [medio]
Il tetto è già abbastanza alto e ogni tentativo riesce con probabilità almeno $\tfrac14$. Dopo quanti fallimenti di fila si può dire «non ci sono soluzioni» con un rischio sotto uno su mille?
>>> soluzione
**Il conto.** Se una soluzione esistesse, $k$ fallimenti avrebbero probabilità al più $0{,}75^k$.
---
**Il numero.** $k>\tfrac{\ln1000}{\ln(4/3)}\approx24{,}01$: servono $25$ tentativi.
---
**Il significato.** «Sì» si dimostra con la soluzione in mano. «No» resta una conclusione probabile, resa sicura quanto si vuole ripetendo.
:::

::: esercizio Somma di coseni in progressione [avanzato]
Dimostra che $\sum_{k=0}^{K-1}\cos\bigl((4k+2)\theta\bigr)=\dfrac{\sin(4K\theta)}{2\sin2\theta}$, e ricava la formula della dimostrazione.
>>> soluzione
**Un prodotto.** $2\sin2\theta\cos\bigl((4k+2)\theta\bigr)=\sin\bigl((4k+4)\theta\bigr)-\sin(4k\theta)$.
---
**La somma.** I termini si cancellano a catena: restano $\sin(4K\theta)-\sin0$. Dividendo per $2\sin2\theta$ si ha la prima formula.
---
**La media.** $\tfrac1K\sum\tfrac12\bigl(1-\cos((4k+2)\theta)\bigr)=\tfrac12-\tfrac1{2K}\cdot\tfrac{\sin(4K\theta)}{2\sin2\theta}$, che è la formula cercata. $\square$
:::

## Hai capito? {#domande}

::: domanda Impiego temporaneo dei qubit ausiliari
Alla fine della scatola i qubit di servizio sono tutti a $0$. Perché averli usati?
( ) Per ricordare quali casi sono soluzioni. | Se lo ricordassero, i casi smetterebbero di interferire.
(x) Per tenere i risultati intermedi finché il segno è messo. | Dopo il segno si cancellano, e resta soltanto quello.
( ) Per rendere la misura più precisa. | Nessuno li misura.
:::

::: domanda Ripetizione dopo una lettura errata
Hai cercato con un numero di passi scelto a caso e la lettura non rispetta le condizioni. Che cosa fai?
(x) Alzi il tetto e riparti da capo. | Quando il tetto è abbastanza alto, almeno un tentativo su quattro riesce.
( ) Aggiungi altri passi allo stesso stato. | La lettura l'ha distrutto.
( ) Concludi che non ci sono soluzioni. | Un fallimento capita spesso anche se le soluzioni esistono.
:::

::: domanda Costo in funzione del numero di clausole
Raddoppi il numero di clausole e lasci uguali le lettere e le soluzioni. Che cosa succede al costo della ricerca?
( ) Cresce di $\sqrt2$, come tutto nella ricerca quantistica. | La radice riguarda i casi, e la formula si calcola per intero.
(x) Raddoppiano le porte di ogni passo, e il numero di passi resta lo stesso. | I passi dipendono dalla quota di soluzioni.
( ) Raddoppia il numero di passi. | Dipende da $\sqrt{N/M}$, che è lo stesso.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una clausola è falsa in un caso solo: una $X$ con molti controlli lo trova.
- La scatola ha tre tempi: calcolare, segnare, disfare.
- Il suo costo cresce con la lunghezza della formula, qualunque sia il numero dei casi.
- Se $M$ è ignoto si tira a sorte il numero di passi sotto un tetto crescente, e si controlla ogni lettura.
:::

**Prima di questa lezione**: [Interpretazione geometrica](unit:algoritmo-di-grover-2); [Calcolo reversibile e qubit di servizio](unit:porte-a-piu-qubit-3).

**Dopo questa lezione**: [Ottimalità e punto di pareggio](unit:algoritmo-di-grover-4).

**Per approfondire**: M. Boyer, G. Brassard, P. Høyer, A. Tapp, «Tight bounds on quantum searching», 1998; M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sezioni 6.1 e 6.4.
