---
unit: deutsch-jozsa-e-bernstein-vazirani-3
titolo: Algoritmo di Bernstein-Vazirani
sottotitolo: Un segreto letto con una domanda, e perché visto da un'altra base è quasi ovvio
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stringa segreta e risposte di parità
Una cassaforte contiene un numero segreto $a$ di $n$ bit. Le si può mostrare un numero $x$, e lei risponde con un bit solo: quanti dei posti accesi in $x$ sono accesi anche in $a$, pari o dispari? Quante domande servono per conoscere $a$?
:::

Con una macchina ordinaria ne servono $n$. Si accende un posto alla volta, e ogni risposta dà un bit del segreto. Farne meno è impossibile: ogni risposta è un bit, e con $n-1$ bit di risposte si distinguono al più $2^{n-1}$ segreti, la metà di quelli possibili. Eppure, una macchina quantistica legge $a$ per intero dopo una sola domanda, con certezza.

La spiegazione usuale parla di tutti gli $x$ interrogati insieme. Ne esiste una seconda, molto più semplice, che N. David Mermin ha messo in evidenza: guardato dalla base giusta, il circuito copia il segreto sui fili di ingresso.

## L'idea in parole {#idea}

::: idea Interruttori collegati al contrario
In un corridoio ci sono $n$ interruttori e una lampada. Alcuni interruttori la comandano, altri sono finti. Per scoprire quali siano quelli veri li provi uno alla volta. Ora immagina di poter invertire il verso dei collegamenti: la lampada comanda gli interruttori. L'accendi, e tutti quelli veri scattano nello stesso istante.
:::

La scatola che calcola la parità è fatta di CNOT, uno per ogni bit acceso del segreto, tutti con lo stesso bersaglio. Quattro porte $H$ [scambiano controllo e bersaglio](unit:porte-a-piu-qubit-2) di un CNOT: sono le $H$ a girare i collegamenti.

L'analogia ha due limiti.

- I collegamenti di un corridoio hanno un verso e basta. Un CNOT funziona nei due versi, a seconda della base in cui si guarda.
- Aprire il muro e vedere i fili risolverebbe tutto. Qui la scatola resta chiusa: il ragionamento sui CNOT serve a capire, e il metodo vale anche se dentro c'è altro.

## L'esperimento guidato {#esperimento}

Il laboratorio tiene un segreto di quattro bit. A sinistra si fanno le domande ordinarie, scegliendo $x$ e guardando la risposta: l'elenco dei segreti ancora possibili si accorcia. Poi si chiede una volta con la macchina quantistica.

::: previsione Informazione di una risposta binaria
I segreti possibili sono $16$. Con domande ordinarie ben scelte, quanti ne restano dopo tre risposte?
( ) Nessuno, con un po' di fortuna.
( ) Uno, se si scelgono bene gli $x$.
(x) Due, comunque si scelga.
( ) Dipende dal segreto.
>>> esito
Ogni domanda utile divide i candidati in due gruppi uguali: $16\to8\to4\to2$. Una domanda già coperta dalle precedenti ne scarta zero. Per arrivare a uno servono quattro domande, qualunque sia il segreto.
:::

::: laboratorio oracolo
{"vista":"segreto","segreto":11,"domanda":1,"aperta":false,"rovescia":false}
---
Trova il segreto con le domande ordinarie, scegliendo $x$ con più bit accesi: funziona altrettanto bene? Poi apri la scatola e gira i CNOT: su quali fili finisce il bersaglio? Confronta quei fili con il segreto.
:::

Con i CNOT girati la scatola smette di «calcolare». Parte dall'uscita, che vale $1$, e accende un ingresso per ogni bit del segreto. La copia avviene in un passaggio.

## Il formalismo {#formalismo}

La funzione è $f(x)=a\cdot x$, la parità dei bit che $a$ e $x$ hanno in comune, [definita nella lezione precedente](unit:deutsch-jozsa-e-bernstein-vazirani-2).

**Prima spiegazione: le ampiezze.** Dopo le $H$ e la scatola i segni sono $(-1)^{a\cdot x}$. Sono esattamente quelli che $H^{\otimes n}$ produce partendo da $\ket a$. Poiché ogni $H$ disfa sé stessa, le ultime $H$ riportano a $\ket a$:

$$\ket{0\cdots0}\;\xrightarrow{H^{\otimes n}}\;\frac1{\sqrt{2^n}}\sum_x\ket x\;\xrightarrow{\;U_f\;}\;\frac1{\sqrt{2^n}}\sum_x(-1)^{a\cdot x}\ket x\;\xrightarrow{H^{\otimes n}}\;\ket a.$$

**Seconda spiegazione: i CNOT.** La scatola si può costruire con un CNOT dal qubit $k$ all'uscita per ogni posto $k$ in cui $a_k=1$. L'intero circuito mette una $H$ su ogni filo prima e dopo.

::: lettura I collegamenti si girano
{"w":446,"h":200,"items":[{"t":"line","p":[34,34,224,34],"c":"muted","w":1.8},{"t":"text","p":[20,39],"s":"4","size":14.5,"c":"muted"},{"t":"line","p":[292,34,408,34],"c":"muted","w":1.8},{"t":"line","p":[34,70,224,70],"c":"muted","w":1.8},{"t":"text","p":[20,75],"s":"3","size":14.5,"c":"muted"},{"t":"line","p":[292,70,408,70],"c":"muted","w":1.8},{"t":"line","p":[34,106,224,106],"c":"muted","w":1.8},{"t":"text","p":[20,111],"s":"2","size":14.5,"c":"muted"},{"t":"line","p":[292,106,408,106],"c":"muted","w":1.8},{"t":"line","p":[34,142,224,142],"c":"muted","w":1.8},{"t":"text","p":[20,147],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[292,142,408,142],"c":"muted","w":1.8},{"t":"line","p":[34,178,224,178],"c":"muted","w":1.8},{"t":"text","p":[20,183],"s":"0","size":14.5,"c":"muted"},{"t":"line","p":[292,178,408,178],"c":"muted","w":1.8},{"t":"rect","p":[41.0,18,34,32],"c":"body","r":5},{"t":"rect","p":[41.0,18,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[58,40],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[41.0,54,34,32],"c":"body","r":5},{"t":"rect","p":[41.0,54,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[58,76],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[41.0,90,34,32],"c":"body","r":5},{"t":"rect","p":[41.0,90,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[58,112],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[41.0,126,34,32],"c":"body","r":5},{"t":"rect","p":[41.0,126,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[58,148],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[183.0,18,34,32],"c":"body","r":5},{"t":"rect","p":[183.0,18,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[200,40],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[183.0,54,34,32],"c":"body","r":5},{"t":"rect","p":[183.0,54,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[200,76],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[183.0,90,34,32],"c":"body","r":5},{"t":"rect","p":[183.0,90,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[200,112],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[183.0,126,34,32],"c":"body","r":5},{"t":"rect","p":[183.0,126,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[200,148],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[41.0,162,34,32],"c":"body","r":5},{"t":"rect","p":[41.0,162,34,32],"c":"muted","r":5,"vuoto":true},{"t":"text","p":[58,184],"s":"−","size":16,"c":"ax","i":false},{"t":"line","p":[98,34,98,189],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[98,34,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[109.0,178.0],[108.8,180.1],[108.2,182.2],[107.1,184.1],[105.8,185.8],[104.1,187.1],[102.2,188.2],[100.1,188.8],[98.0,189.0],[95.9,188.8],[93.8,188.2],[91.9,187.1],[90.2,185.8],[88.9,184.1],[87.8,182.2],[87.2,180.1],[87.0,178.0],[87.2,175.9],[87.8,173.8],[88.9,171.9],[90.2,170.2],[91.9,168.9],[93.8,167.8],[95.9,167.2],[98.0,167.0],[100.1,167.2],[102.2,167.8],[104.1,168.9],[105.8,170.2],[107.1,171.9],[108.2,173.8],[108.8,175.9],[109.0,178.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[87,178,109,178],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[316,178,316,23],"c":"force","w":2.2,"parte":"r"},{"t":"circle","p":[316,178,5],"c":"force","parte":"r"},{"t":"poly","pts":[[327.0,34.0],[326.8,36.1],[326.2,38.2],[325.1,40.1],[323.8,41.8],[322.1,43.1],[320.2,44.2],[318.1,44.8],[316.0,45.0],[313.9,44.8],[311.8,44.2],[309.9,43.1],[308.2,41.8],[306.9,40.1],[305.8,38.2],[305.2,36.1],[305.0,34.0],[305.2,31.9],[305.8,29.8],[306.9,27.9],[308.2,26.2],[309.9,24.9],[311.8,23.8],[313.9,23.2],[316.0,23.0],[318.1,23.2],[320.2,23.8],[322.1,24.9],[323.8,26.2],[325.1,27.9],[326.2,29.8],[326.8,31.9],[327.0,34.0]],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[305,34,327,34],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[130,106,130,189],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[130,106,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[141.0,178.0],[140.8,180.1],[140.2,182.2],[139.1,184.1],[137.8,185.8],[136.1,187.1],[134.2,188.2],[132.1,188.8],[130.0,189.0],[127.9,188.8],[125.8,188.2],[123.9,187.1],[122.2,185.8],[120.9,184.1],[119.8,182.2],[119.2,180.1],[119.0,178.0],[119.2,175.9],[119.8,173.8],[120.9,171.9],[122.2,170.2],[123.9,168.9],[125.8,167.8],[127.9,167.2],[130.0,167.0],[132.1,167.2],[134.2,167.8],[136.1,168.9],[137.8,170.2],[139.1,171.9],[140.2,173.8],[140.8,175.9],[141.0,178.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[119,178,141,178],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[346,178,346,95],"c":"force","w":2.2,"parte":"r"},{"t":"circle","p":[346,178,5],"c":"force","parte":"r"},{"t":"poly","pts":[[357.0,106.0],[356.8,108.1],[356.2,110.2],[355.1,112.1],[353.8,113.8],[352.1,115.1],[350.2,116.2],[348.1,116.8],[346.0,117.0],[343.9,116.8],[341.8,116.2],[339.9,115.1],[338.2,113.8],[336.9,112.1],[335.8,110.2],[335.2,108.1],[335.0,106.0],[335.2,103.9],[335.8,101.8],[336.9,99.9],[338.2,98.2],[339.9,96.9],[341.8,95.8],[343.9,95.2],[346.0,95.0],[348.1,95.2],[350.2,95.8],[352.1,96.9],[353.8,98.2],[355.1,99.9],[356.2,101.8],[356.8,103.9],[357.0,106.0]],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[335,106,357,106],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[162,142,162,189],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[162,142,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[173.0,178.0],[172.8,180.1],[172.2,182.2],[171.1,184.1],[169.8,185.8],[168.1,187.1],[166.2,188.2],[164.1,188.8],[162.0,189.0],[159.9,188.8],[157.8,188.2],[155.9,187.1],[154.2,185.8],[152.9,184.1],[151.8,182.2],[151.2,180.1],[151.0,178.0],[151.2,175.9],[151.8,173.8],[152.9,171.9],[154.2,170.2],[155.9,168.9],[157.8,167.8],[159.9,167.2],[162.0,167.0],[164.1,167.2],[166.2,167.8],[168.1,168.9],[169.8,170.2],[171.1,171.9],[172.2,173.8],[172.8,175.9],[173.0,178.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[151,178,173,178],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[376,178,376,131],"c":"force","w":2.2,"parte":"r"},{"t":"circle","p":[376,178,5],"c":"force","parte":"r"},{"t":"poly","pts":[[387.0,142.0],[386.8,144.1],[386.2,146.2],[385.1,148.1],[383.8,149.8],[382.1,151.1],[380.2,152.2],[378.1,152.8],[376.0,153.0],[373.9,152.8],[371.8,152.2],[369.9,151.1],[368.2,149.8],[366.9,148.1],[365.8,146.2],[365.2,144.1],[365.0,142.0],[365.2,139.9],[365.8,137.8],[366.9,135.9],[368.2,134.2],[369.9,132.9],[371.8,131.8],[373.9,131.2],[376.0,131.0],[378.1,131.2],[380.2,131.8],[382.1,132.9],[383.8,134.2],[385.1,135.9],[386.2,137.8],[386.8,139.9],[387.0,142.0]],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[365,142,387,142],"c":"force","w":2.2,"parte":"r"},{"t":"text","p":[256,114],"s":"=","size":24,"c":"ax"},{"t":"text","p":[426,40],"s":"1","size":19,"c":"force","parte":"r"},{"t":"text","p":[426,76],"s":"0","size":19,"c":"force","parte":"r"},{"t":"text","p":[426,112],"s":"1","size":19,"c":"force","parte":"r"},{"t":"text","p":[426,148],"s":"1","size":19,"c":"force","parte":"r"},{"t":"text","p":[426,183],"s":"a","size":17,"c":"force","i":true,"parte":"r"}]}
---
$$\parte{h}{H^{\otimes(n+1)}}\;\parte{c}{\Bigl(\prod_{k:\,a_k=1}\mathrm{CNOT}_{k,\,u}\Bigr)}\;\parte{h}{H^{\otimes(n+1)}}=\parte{r}{\prod_{k:\,a_k=1}\mathrm{CNOT}_{u,\,k}}$$

[h] $H^{\otimes(n+1)}$ : una $H$ per ogni filo, uscita compresa
[c] $\mathrm{CNOT}_{k,\,u}$ : il qubit $k$ comanda, l'uscita $u$ riceve
[r] $\mathrm{CNOT}_{u,\,k}$ : comanda l'uscita: se vale $1$, si accendono i fili $k$ con $a_k=1$
:::

::: legge Algoritmo di Bernstein-Vazirani
Se $f(x)=a\cdot x$, il circuito $H^{\otimes n}$, $U_f$ con l'uscita in $\ket-$, $H^{\otimes n}$ dà $a$ con certezza, con una sola domanda. Una macchina ordinaria ne deve fare $n$.
:::

Le due spiegazioni parlano dello stesso circuito. La prima fa pensare a $2^n$ calcoli simultanei, la seconda a $n$ interruttori che scattano. Nessuna delle due è più vera; la seconda ha il merito di ricordare che la porta era lineare e semplice fin dall'inizio.

**Una costante in più.** Se $f(x)=a\cdot x\oplus b$, il bit $b$ aggiunge un segno comune. La lettura è ancora $a$, e $b$ resta sconosciuto. Con una domanda ordinaria in $x=0$ si trova anche quello.

::: approfondimento Parità con risposte rumorose
Se la cassaforte sbaglia ogni tanto, il problema ordinario diventa durissimo: ricostruire $a$ da parità di domande casuali, alcune false, è alla base di cifrari pensati per resistere anche alle macchine quantistiche. Chi può invece interrogare la scatola in sovrapposizione se la cava ancora con poche domande, perché gli errori lasciano comunque su $\ket a$ un'ampiezza grande. La differenza sta nel **modo di accesso**: una raccolta di risposte già scritte su carta non si può interrogare in sovrapposizione.
:::

## Le dimostrazioni {#dimostrazione}

**Il segreto dalle ampiezze.** L'ampiezza finale di $\ket y$ è $2^{-n}\sum_x(-1)^{a\cdot x}(-1)^{x\cdot y}=2^{-n}\sum_x(-1)^{x\cdot(a\oplus y)}$. Se $y=a$ l'esponente è sempre $0$ e la media vale $1$. Se $y\neq a$ c'è un posto $k$ in cui $a\oplus y$ ha un $1$. Gli $x$ si dividono in coppie che differiscono soltanto in quel posto, e ogni coppia ha segni opposti: la somma è $0$. $\square$

**Il segreto dai CNOT.** Fra due CNOT consecutivi si possono inserire due $H$ su ogni filo, che si annullano. Ogni CNOT resta così chiuso fra quattro $H$ e si rovescia. I fili che un CNOT non tocca hanno coppie di $H$ che spariscono. Alla fine restano $\mathrm{CNOT}_{u,k}$ per i posti accesi di $a$. L'uscita era partita da $\ket1$, e quindi ciascuno di loro scatta: gli ingressi passano da $\ket{0\cdots0}$ a $\ket a$. $\square$

**Il limite ordinario.** Un metodo che fa $k$ domande e poi risponde dipende soltanto dalle $k$ risposte. Le successioni di $k$ bit sono $2^k$, quindi i segreti che il metodo può dichiarare sono al più $2^k$. Per averne $2^n$ serve $k\ge n$. Con le scelte casuali e un segreto scelto a caso, $k$ domande indovinano con probabilità al più $2^{k-n}$. $\square$

## Esempi svolti {#esempi}

::: esempio Esecuzione su tre bit
Il segreto è $a=110$. Scrivi i segni dopo la scatola e controlla l'ampiezza di $\ket{110}$ e di $\ket{100}$.

**I segni.** $a\cdot x=x_2\oplus x_1$: meno per $010,011,100,101$, più per $000,001,110,111$.

**Verso $110$.** I segni aggiunti dalle ultime $H$ sono gli stessi: ogni prodotto vale $+1$, e la media è $1$.

**Verso $100$.** Le ultime $H$ cambiano segno agli $x$ con $x_2=1$. I prodotti sono $+,+,-,-,+,+,-,-$: media $0$.
:::

::: esempio Ricostruzione classica della stringa
Per un segreto di tre bit hai le risposte $f(110)=1$, $f(011)=1$, $f(111)=0$. Quanto vale $a$?

**Le equazioni.** $a_2\oplus a_1=1$, $a_1\oplus a_0=1$, $a_2\oplus a_1\oplus a_0=0$.

**La soluzione.** Dalla prima e dalla terza $a_0=1$; dalla seconda $a_1=0$; dalla prima $a_2=1$. Il segreto è $101$.

**La lettura.** Conta che le domande siano indipendenti, cioè che nessuna sia la somma senza riporto delle altre. È il solito [sistema lineare](unit:sistemi-lineari-3), con due sole cifre.
:::

::: esempio Dimensione del circuito per $100$ bit
Un segreto di $100$ bit ha $50$ posti accesi. Quante porte ha il circuito quantistico? E quante ne servono, in tutto, a chi fa le domande ordinarie con la stessa scatola?

**Quantistico.** $101$ porte $H$ prima, $100$ dopo, una $X$, $50$ CNOT: $252$ porte.

**Ordinario.** Cento esecuzioni della scatola: $5000$ CNOT, più le $X$ che preparano gli ingressi.

**La lettura.** Il guadagno è un fattore $n$ sul numero di domande. È reale e resta modesto: un calcolatore ordinario fa cinquemila operazioni in pochi milionesimi di secondo.
:::

```qsharp Il segreto, letto una volta
import Std.Measurement.*;

operation Scatola(segreto : Result[], ingressi : Qubit[], uscita : Qubit) : Unit {
    for k in 0..Length(segreto) - 1 {
        if segreto[k] == One { CNOT(ingressi[k], uscita); }
    }
}

operation Leggi(segreto : Result[]) : Result[] {
    use ingressi = Qubit[Length(segreto)];
    use uscita = Qubit();
    X(uscita);
    H(uscita);
    for q in ingressi { H(q); }
    Scatola(segreto, ingressi, uscita);     // una sola domanda
    for q in ingressi { H(q); }
    Reset(uscita);
    return MResetEachZ(ingressi);
}

operation Main() : Unit {
    let segreti = [[One, Zero, One, One], [Zero, Zero, Zero, One], [One, One, One, One, Zero, One, Zero, One]];
    for s in segreti {
        let letto = Leggi(s);
        Message($"letto {letto}  giusto: {letto == s}");
    }
}
>>> uscita
letto [One, Zero, One, One]  giusto: true
letto [Zero, Zero, Zero, One]  giusto: true
letto [One, One, One, One, Zero, One, Zero, One]  giusto: true
```

La scatola riceve il segreto e gli altri passi no: il programma `Leggi` lo ritrova con una chiamata, per quattro bit e per otto.

## Gli errori tipici {#errori}

::: errore Porte di Hadamard omesse sull'uscita
Con l'uscita in $\ket1$ la scatola intreccia ingressi e uscita. Dopo le ultime $H$ si legge $a$ metà delle volte, e $0\cdots0$ l'altra metà. Il programma sembra guasto a intermittenza, e la causa è una porta mancante.
:::

::: errore Applicazione a funzioni non lineari
La lettura è un segreto soltanto se $f$ è una parità. Per una funzione diversa escono stringhe varie, con le probabilità della trasformata di Walsh, e nessuna è «la» risposta.
:::

::: errore Ordine dei bit nella lettura
Il qubit $0$ porta il bit meno significativo. I conteggi di Qiskit lo scrivono a destra, gli elenchi di Q# lo mettono per primo. Con un segreto palindromo come $1001$ l'errore passa inosservato: conviene provare con uno asimmetrico.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo di parità [base]
Il segreto è $a=1011$. Quanto vale $f$ per $x=1111$, $x=0110$, $x=1010$?
>>> soluzione
**I posti in comune.** $1111$: tre, quindi $1$. $0110$: uno solo, quindi $1$. $1010$: due, quindi $0$.
---
**Un controllo.** $1111\oplus0110=1001$, e $f(1001)=1\oplus1=0$: i posti in comune sono infatti due.
:::

::: esercizio Circuito dell'oracolo di parità [base]
Quali CNOT compongono la scatola di $a=10010$, con l'uscita sul qubit $u$? E la scatola di $f(x)=a\cdot x\oplus1$?
>>> soluzione
**La parità.** I bit accesi sono in posizione $4$ e $1$: $\mathrm{CNOT}_{4,u}$ e $\mathrm{CNOT}_{1,u}$, in qualunque ordine.
---
**Con la costante.** Si aggiunge una $X$ sull'uscita. Su $\ket-$ produce soltanto un segno comune, e la lettura è ancora $10010$.
:::

::: esercizio Discriminazione fra due stringhe [medio]
Sai che il segreto di sei bit è uno fra $a=110100$ e $b=011100$. Quante domande ordinarie bastano? Quali $x$ vanno bene?
>>> soluzione
**La differenza.** $a\oplus b=101000$. Le due risposte sono diverse se $x\cdot(a\oplus b)=1$.
---
**Gli $x$ adatti.** Devono avere acceso esattamente uno fra il posto $5$ e il posto $3$: per esempio $x=100000$. Sono metà di tutti gli $x$, cioè $32$.
---
**Il conto.** Una domanda basta. Il limite di $n$ domande vale quando tutti i $2^n$ segreti sono possibili.
:::

::: esercizio Oracolo inattivo con probabilità assegnata [medio]
Con probabilità $q=0{,}3$ la scatola non agisce affatto. Che cosa si legge in quel caso? Quante esecuzioni servono, per un segreto diverso da zero, perché la probabilità di non averlo mai letto scenda sotto l'$1\%$?
>>> soluzione
**Se dorme.** Le $H$ si annullano e si legge $0\cdots0$.
---
**Quante.** Il segreto manca in tutte con probabilità $0{,}3^k$. $0{,}3^3=0{,}027$ e $0{,}3^4=0{,}0081$: bastano quattro.
---
**La regola.** Appena esce una stringa diversa da zero, quella è il segreto. Se escono soltanto zeri, o il segreto è zero o la scatola ha dormito sempre.
:::

::: esercizio Ricostruzione da interrogazioni casuali [avanzato]
Un metodo ordinario fa $k$ domande a un segreto di $n$ bit scelto a caso e poi dichiara una stringa. Dimostra che indovina con probabilità al più $2^{k-n}$. Quanto vale per $n=8$ e $k=7$?
>>> soluzione
**Una strategia fissata.** Ogni successione di risposte porta a una dichiarazione. Le successioni sono al più $2^k$, e quindi al più $2^k$ segreti vengono dichiarati correttamente.
---
**La probabilità.** I segreti sono $2^n$ e ugualmente probabili: si indovina con probabilità al più $2^k/2^n$. Una strategia che tira monete è una media di strategie fissate, e una media non supera il massimo.
---
**Il caso.** $2^{-1}=\tfrac12$: manca un bit, e lo si tira a sorte. $\square$
:::

## Hai capito? {#domande}

::: domanda Ruolo delle porte di Hadamard
Nella spiegazione con i CNOT, che cosa fanno le porte $H$?
(x) Scambiano i ruoli di controllo e bersaglio in ogni CNOT. | L'uscita, che vale $1$, accende i fili giusti.
( ) Correggono gli errori della scatola. | Una scatola che sbaglia dà letture sbagliate.
( ) Provano tutti i segreti possibili. | I segreti stanno nella scatola, e gli ingressi sono altri numeri.
:::

::: domanda Effetto di una costante additiva
Per $f(x)=a\cdot x\oplus1$ l'algoritmo dà la lettura $a$. Dove finisce l'$1$?
( ) In un errore, che si presenta metà delle volte. | La lettura è $a$ sempre.
( ) Sul qubit di uscita, che si può leggere. | L'uscita è in $\ket-$ in ogni caso.
(x) In un segno meno davanti a tutto lo stato. | Una fase comune è invisibile.
:::

::: domanda Confronto fra bit ricevuti e interrogazioni
Una risposta ordinaria porta un bit. Come può una sola esecuzione della scatola rivelarne $n$?
( ) La macchina esegue la scatola $n$ volte di nascosto. | La esegue una volta sola.
(x) La scatola agisce su $n+1$ qubit, e il segno tornato sugli ingressi ne interessa molti insieme. | Si leggono gli $n$ ingressi, invece dell'unico bit di uscita.
( ) Legge le $2^n$ risposte e poi risolve il sistema. | Le risposte singole restano illeggibili.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La scatola risponde $a\cdot x$; una domanda in sovrapposizione restituisce $a$ intero.
- I segni $(-1)^{a\cdot x}$ sono quelli di $H^{\otimes n}\ket a$, e altre $H$ riportano a $\ket a$.
- Con le $H$ intorno i CNOT si rovesciano: l'uscita copia il segreto sugli ingressi.
- Il guadagno è da $n$ domande a una, ed è esatto.
:::

**Prima di questa lezione**: [Algoritmo di Deutsch-Jozsa](unit:deutsch-jozsa-e-bernstein-vazirani-2); [Rinculo di fase](unit:porte-a-piu-qubit-2).

**Dopo questa lezione**: [Algoritmo di Simon](unit:deutsch-jozsa-e-bernstein-vazirani-4).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezione 2.4; E. Bernstein, U. Vazirani, «Quantum complexity theory», 1997; A. W. Cross, G. Smith, J. A. Smolin, «Quantum learning robust against noise», 2015.
