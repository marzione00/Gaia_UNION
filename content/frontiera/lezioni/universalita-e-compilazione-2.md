---
unit: universalita-e-compilazione-2
titolo: Decomposizione delle porte controllate
sottotitolo: Due CNOT per una porta controllata, sei per la Toffoli, e quante porte serve avere
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Porte controllate da un solo tipo di CNOT
La tua macchina sa fare qualunque giro su un qubit e, fra due qubit, soltanto il CNOT. Un algoritmo chiede una $\sqrt X$ controllata, un altro un giro di $7°$ controllato, un terzo una porta con due controlli. Riesci a costruirle tutte? E se il controllo è a $0$, come fai a garantire che non accada proprio nulla?
:::

I giri su un qubit agiscono sempre, qualunque sia il controllo. Il segreto è sceglierli in modo che, senza controllo, si annullino fra loro. Il CNOT, quando agisce, ne rovescia qualcuno, e l'annullamento diventa una somma.

## L'idea in parole {#idea}

::: idea Avanti e indietro, con uno specchio
Fai trenta passi avanti e trenta indietro: sei di nuovo alla partenza. Adesso qualcuno, a metà strada, ti gira di mezzo giro prima dei passi indietro, e ti rigira alla fine. I tuoi piedi hanno fatto gli stessi movimenti, e ti trovi **sessanta** passi più avanti. Chi ti gira è il controllo: se resta fermo i due pezzi si annullano, se interviene si sommano.
:::

Il mezzo giro è una $X$, comandata da un CNOT. I passi sono giri attorno a $y$ o a $z$, che una $X$ rovescia.

L'analogia ha due limiti.

- Lungo una strada c'è una sola direzione. Una porta qualunque è fatta di giri attorno a due assi, e i pezzi diventano tre.
- Chi ti gira lo sa. Il controllo può essere in una sovrapposizione, e allora i passi si annullano e si sommano insieme, in due termini dello stesso stato.

## L'esperimento guidato {#esperimento}

Nel laboratorio una porta controllata è smontata in tre pezzi, C, B e A, separati da due CNOT. Si avanza un passo alla volta. Il punto pieno segue il bersaglio, il cerchio segna dove lo manderebbe la porta intera.

::: previsione Azione con il controllo nullo
Con il controllo a $0$ i CNOT tacciono. Dove si trova il bersaglio alla fine?
( ) Nel cerchio, come con il controllo a $1$.
( ) A metà strada.
(x) Esattamente alla partenza.
( ) Dipende dallo stato di partenza.
>>> esito
I tre pezzi sono scelti perché il loro prodotto sia l'identità. Il bersaglio si muove, e poi torna indietro sulla stessa strada. È vero per ogni stato di partenza, e per questo vale anche dentro una sovrapposizione.
:::

::: laboratorio officina
{"vista":"pezzi","porta":"RY","acceso":true}
---
Percorri i cinque passi con il controllo a $1$, poi a $0$. Con il giro di $60°$ attorno a $y$ i pezzi veri sono due: quale dei tre non fa nulla? Poi scegli $H$, che ha un asse obliquo, e guarda i tre pezzi lavorare.
:::

La stessa fila di cinque porte fa due cose diverse a seconda di un bit che nessuna di loro legge.

## Il formalismo {#formalismo}

::: legge Decomposizione di una porta controllata
Per ogni porta a un qubit $U$ esistono tre porte $A$, $B$, $C$ e una fase $\alpha$ con

$$ABC=I\qquad\text{e}\qquad e^{i\alpha}\,A\,X\,B\,X\,C=U.$$

La porta $U$ controllata si ottiene con $C$, un CNOT, $B$, un CNOT, $A$ sul bersaglio, e $P(\alpha)$ sul controllo.
:::

::: lettura Due storie nello stesso circuito
{"w":412,"h":232,"items":[{"t":"line","p":[44,44,380,44],"c":"muted","w":1.8},{"t":"text","p":[30,49],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[44,104,380,104],"c":"muted","w":1.8},{"t":"text","p":[30,109],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[75.0,88,34,32],"c":"body","r":5},{"t":"rect","p":[75.0,88,34,32],"c":"force","r":5,"vuoto":true},{"t":"text","p":[92,110],"s":"C","size":16,"c":"ax","i":true},{"t":"rect","p":[183.0,88,34,32],"c":"body","r":5},{"t":"rect","p":[183.0,88,34,32],"c":"force","r":5,"vuoto":true},{"t":"text","p":[200,110],"s":"B","size":16,"c":"ax","i":true},{"t":"rect","p":[291.0,88,34,32],"c":"body","r":5},{"t":"rect","p":[291.0,88,34,32],"c":"force","r":5,"vuoto":true},{"t":"text","p":[308,110],"s":"A","size":16,"c":"ax","i":true},{"t":"line","p":[146,44,146,115],"c":"accent","w":2.2,"parte":"u"},{"t":"circle","p":[146,44,5],"c":"accent","parte":"u"},{"t":"poly","pts":[[157.0,104.0],[156.8,106.1],[156.2,108.2],[155.1,110.1],[153.8,111.8],[152.1,113.1],[150.2,114.2],[148.1,114.8],[146.0,115.0],[143.9,114.8],[141.8,114.2],[139.9,113.1],[138.2,111.8],[136.9,110.1],[135.8,108.2],[135.2,106.1],[135.0,104.0],[135.2,101.9],[135.8,99.8],[136.9,97.9],[138.2,96.2],[139.9,94.9],[141.8,93.8],[143.9,93.2],[146.0,93.0],[148.1,93.2],[150.2,93.8],[152.1,94.9],[153.8,96.2],[155.1,97.9],[156.2,99.8],[156.8,101.9],[157.0,104.0]],"c":"accent","w":2.2,"parte":"u"},{"t":"line","p":[135,104,157,104],"c":"accent","w":2.2,"parte":"u"},{"t":"line","p":[254,44,254,115],"c":"accent","w":2.2,"parte":"u"},{"t":"circle","p":[254,44,5],"c":"accent","parte":"u"},{"t":"poly","pts":[[265.0,104.0],[264.8,106.1],[264.2,108.2],[263.1,110.1],[261.8,111.8],[260.1,113.1],[258.2,114.2],[256.1,114.8],[254.0,115.0],[251.9,114.8],[249.8,114.2],[247.9,113.1],[246.2,111.8],[244.9,110.1],[243.8,108.2],[243.2,106.1],[243.0,104.0],[243.2,101.9],[243.8,99.8],[244.9,97.9],[246.2,96.2],[247.9,94.9],[249.8,93.8],[251.9,93.2],[254.0,93.0],[256.1,93.2],[258.2,93.8],[260.1,94.9],[261.8,96.2],[263.1,97.9],[264.2,99.8],[264.8,101.9],[265.0,104.0]],"c":"accent","w":2.2,"parte":"u"},{"t":"line","p":[243,104,265,104],"c":"accent","w":2.2,"parte":"u"},{"t":"rect","p":[329.0,28,34,32],"c":"body","r":5},{"t":"rect","p":[329.0,28,34,32],"c":"force2","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[346,50],"s":"P","size":16,"c":"ax","i":true,"parte":"p"},{"t":"text","p":[372,32],"s":"α","size":16,"c":"force2","i":true,"parte":"p"},{"t":"text","p":[20,171],"s":"controllo a 0","size":14.5,"c":"force","a":"start","parte":"z"},{"t":"rect","p":[133.0,151,34,30],"c":"force","r":6,"vuoto":true,"parte":"z"},{"t":"text","p":[150,172],"s":"C","size":16,"c":"ax","i":true,"parte":"z"},{"t":"rect","p":[197.0,151,34,30],"c":"force","r":6,"vuoto":true,"parte":"z"},{"t":"text","p":[214,172],"s":"B","size":16,"c":"ax","i":true,"parte":"z"},{"t":"rect","p":[261.0,151,34,30],"c":"force","r":6,"vuoto":true,"parte":"z"},{"t":"text","p":[278,172],"s":"A","size":16,"c":"ax","i":true,"parte":"z"},{"t":"arrow","p":[306,166,334,166],"c":"force","w":2.2,"parte":"z"},{"t":"text","p":[344,172],"s":"nulla","size":16,"c":"force","a":"start","parte":"z"},{"t":"text","p":[20,211],"s":"controllo a 1","size":14.5,"c":"accent","a":"start","parte":"u"},{"t":"rect","p":[133.0,191,34,30],"c":"force","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[150,212],"s":"C","size":16,"c":"ax","i":true,"parte":"u"},{"t":"rect","p":[185.0,191,58,30],"c":"accent","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[214,212],"s":"XBX","size":16,"c":"ax","i":true,"parte":"u"},{"t":"rect","p":[261.0,191,34,30],"c":"force","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[278,212],"s":"A","size":16,"c":"ax","i":true,"parte":"u"},{"t":"arrow","p":[306,206,334,206],"c":"accent","w":2.2,"parte":"u"},{"t":"text","p":[344,212],"s":"U","size":16,"c":"accent","a":"start","parte":"u"}]}
---
$$\parte{z}{A\,B\,C=I}\qquad\qquad\parte{u}{A\,X\,B\,X\,C}=e^{-i\alpha}U$$

[z] controllo a $0$ : i CNOT tacciono e i tre pezzi si annullano
[u] controllo a $1$ : ogni CNOT diventa una $X$, che rovescia i giri di $B$
[p] $P(\alpha)$ : la fase comune di $U$, che sotto un controllo si vede, va sul filo di controllo
:::

I tre pezzi si leggono dai [tre angoli](unit:porte-a-un-qubit-3) di $U=e^{i\alpha}R_z(\varphi)R_y(\theta)R_z(\lambda)$:

$$A=R_z(\varphi)R_y(\tfrac\theta2),\qquad B=R_y(-\tfrac\theta2)R_z(-\tfrac{\varphi+\lambda}2),\qquad C=R_z(\tfrac{\lambda-\varphi}2).$$

**La Toffoli.** Per due controlli serve un'altra idea, che usa la [radice di NOT](unit:porte-a-un-qubit-1). Sia $V=\sqrt X$. Il circuito è: $V$ controllata da $b$; CNOT da $a$ a $b$; $V^\dagger$ controllata da $b$; CNOT da $a$ a $b$; $V$ controllata da $a$. Il bersaglio riceve $V$ se $b=1$, $V^\dagger$ se $a\oplus b=1$, $V$ se $a=1$.

| $a$ | $b$ | Porte sul bersaglio | Risultato |
|---|---|---|---|
| $0$ | $0$ | nessuna | $I$ |
| $0$ | $1$ | $V$, $V^\dagger$ | $I$ |
| $1$ | $0$ | $V^\dagger$, $V$ | $I$ |
| $1$ | $1$ | $V$, $V$ | $X$ |

Sono cinque porte a due qubit. Smontando a loro volta le $V$ controllate e cancellando ciò che si annulla, si arriva a **sei CNOT e sette $T$**, e si è dimostrato che con meno di sei CNOT è impossibile.

**Quante porte servono in generale.** Una porta su $n$ qubit ha $4^n-1$ parametri. Ogni CNOT permette di aggiungerne al più quattro. Contando si trova che, per quasi tutte le porte, i CNOT necessari sono almeno $\tfrac14(4^n-3n-1)$.

| $n$ | Parametri | CNOT, almeno |
|---|---|---|
| $2$ | $15$ | $3$ |
| $3$ | $63$ | $14$ |
| $5$ | $1023$ | $252$ |
| $10$ | $1\,048\,575$ | $262\,137$ |
| $20$ | circa $1{,}1\cdot10^{12}$ | circa $2{,}7\cdot10^{11}$ |

Con venti qubit una porta scelta a caso è già fuori portata. Gli algoritmi utili sono le eccezioni, con circuiti corti per ragioni che vanno scoperte una per una.

::: approfondimento Additività degli errori
Sostituire molte porte con versioni approssimate fa temere una valanga. La [distanza](unit:universalita-e-compilazione-1) dà una garanzia: se ogni porta $V_k$ dista $\varepsilon_k$ da quella voluta $U_k$, il circuito intero dista al più $\varepsilon_1+\varepsilon_2+\cdots$. Nessuna porta successiva può ingrandire un errore, perché le porte conservano le lunghezze.
:::

## Le dimostrazioni {#dimostrazione}

**I tre pezzi funzionano.** $ABC=R_z(\varphi)R_y(\tfrac\theta2)R_y(-\tfrac\theta2)R_z(-\tfrac{\varphi+\lambda}2)R_z(\tfrac{\lambda-\varphi}2)$. I due giri attorno a $y$ si annullano, e gli angoli attorno a $z$ fanno $\varphi-\tfrac{\varphi+\lambda}2+\tfrac{\lambda-\varphi}2=0$.

$X$ è mezzo giro attorno a $x$ e rovescia sia $y$ sia $z$: $X\,R_y(\beta)\,X=R_y(-\beta)$ e $X\,R_z(\beta)\,X=R_z(-\beta)$. Quindi $XBX=R_y(\tfrac\theta2)R_z(\tfrac{\varphi+\lambda}2)$, e

$$A\,(XBX)\,C=R_z(\varphi)\,R_y(\theta)\,R_z\bigl(\tfrac{\varphi+\lambda}2+\tfrac{\lambda-\varphi}2\bigr)=R_z(\varphi)R_y(\theta)R_z(\lambda).\quad\square$$

**Gli errori si sommano.** Con due porte, $U_2U_1-V_2V_1=U_2(U_1-V_1)+(U_2-V_2)V_1$. $U_2$ e $V_1$ conservano le lunghezze, quindi la lunghezza del risultato su qualunque stato è al più $\varepsilon_1+\varepsilon_2$. Per più porte si ripete il ragionamento. $\square$

**Il conto dei CNOT.** All'inizio ogni qubit può ricevere un giro qualunque: $3n$ parametri. Dopo ogni CNOT si può aggiungere un giro su ciascuno dei due fili, cioè sei parametri. Due di questi sono sprecati: un giro attorno a $z$ sul controllo e uno attorno a $x$ sul bersaglio attraversano il CNOT, e si fondono con i giri precedenti. Con $k$ CNOT i parametri sono al più $3n+4k$, e devono essere almeno $4^n-1$. $\square$

## Esempi svolti {#esempi}

::: esempio Rotazione controllata attorno a $y$
Scrivi $R_y(60°)$ controllata con CNOT e giri a un qubit.

**Gli angoli.** $\varphi=\lambda=0$, $\theta=60°$, nessuna fase.

**I pezzi.** $A=R_y(30°)$, $B=R_y(-30°)$, $C=I$.

**Il circuito.** CNOT, $R_y(-30°)$, CNOT, $R_y(30°)$: quattro porte.

**Il controllo.** A $0$: $-30°+30°=0°$. A $1$ il primo giro si rovescia: $30°+30°=60°$.
:::

::: esempio Porta di fase controllata
$P(\alpha)$ controllata moltiplica per $e^{i\alpha}$ la sola configurazione $\ket{11}$. Scrivila con due CNOT e tre porte $P$.

**L'idea.** Per due bit vale $x+y-(x\oplus y)=2xy$. Una fase proporzionale a $xy$ si ottiene quindi da fasi su $x$, su $y$ e sulla loro differenza.

**Il circuito.** $P(\tfrac\alpha2)$ su entrambi; CNOT; $P(-\tfrac\alpha2)$ sul bersaglio, che ora vale $x\oplus y$; CNOT.

**La lettura.** Con $\alpha=90°$ le tre porte sono $T$, $T$ e $T^\dagger$: una $S$ controllata costa tre $T$.
:::

::: esempio Costo di un sommatore
Un sommatore usa $60$ Toffoli e $100$ CNOT. Quanti CNOT e quante $T$ diventano?

**I CNOT.** $60\cdot6+100=460$.

**Le T.** $60\cdot7=420$.

**La lettura.** Quasi tutto il costo viene dalle Toffoli. Chi progetta circuiti aritmetici conta quelle, e poi controlla il resto.
:::

```python La Toffoli con sei CNOT e sette T
from cmath import exp, pi

circuito = """h 0; cx 1 0; tdg 0; cx 2 0; t 0; cx 1 0; tdg 0; cx 2 0;
t 1; t 0; h 0; cx 2 1; t 2; tdg 1; cx 2 1"""
fasi = {"t": exp(1j * pi / 4), "tdg": exp(-1j * pi / 4)}

def esegui(x):
    stato = [0j] * 8
    stato[x] = 1
    for porta in circuito.split(";"):
        nome, *q = porta.split()
        q = [int(v) for v in q]
        if nome == "cx":
            stato = [stato[i ^ (((i >> q[0]) & 1) << q[1])] for i in range(8)]
        elif nome == "h":
            b = 1 << q[0]
            stato = [(stato[i & ~b] + (-1 if i & b else 1) * stato[i | b]) / 2 ** 0.5 for i in range(8)]
        else:
            stato = [v * (fasi[nome] if (i >> q[0]) & 1 else 1) for i, v in enumerate(stato)]
    return stato

nomi = [p.split()[0] for p in circuito.split(";")]
print("CNOT:", nomi.count("cx"), " T:", nomi.count("t") + nomi.count("tdg"))
for x in range(8):
    stato = esegui(x)
    y = max(range(8), key=lambda i: abs(stato[i]))
    print(f"{x:03b} -> {y:03b}   ampiezza {stato[y].real:.3f}")
>>> uscita
CNOT: 6  T: 7
000 -> 000   ampiezza 1.000
001 -> 001   ampiezza 1.000
010 -> 010   ampiezza 1.000
011 -> 011   ampiezza 1.000
100 -> 100   ampiezza 1.000
101 -> 101   ampiezza 1.000
110 -> 111   ampiezza 1.000
111 -> 110   ampiezza 1.000
```

L'ampiezza vale $1$ in tutte le righe, quindi il circuito è proprio la Toffoli, senza segni nascosti. Il controllo delle fasi è importante: esiste un circuito con tre soli CNOT che dà la stessa tabella di bit, con un segno meno su una riga.

## Gli errori tipici {#errori}

::: errore Controllo applicato alle porte locali
$A$, $B$ e $C$ agiscono sempre, senza bisogno del controllo. Chi li controlla tutti e tre si ritrova con tre porte controllate al posto di una.
:::

::: errore Fase omessa sul controllo
Senza $P(\alpha)$ sul controllo il circuito realizza $e^{-i\alpha}U$ controllata. La tabella dei bit è uguale, le interferenze no. Per $H$ controllata, che ha $\alpha=90°$, manca una $S$.
:::

::: errore Circuiti brevi attesi per ogni porta
«Universale» promette un circuito e tace sulla lunghezza. Per quasi tutte le porte su $20$ qubit servirebbero centinaia di miliardi di CNOT.
:::

## Esercizi {#esercizi}

::: esercizio Rotazione controllata attorno a $z$ [base]
Scrivi $R_z(80°)$ controllata con due CNOT e due giri. Verifica i due valori del controllo.
>>> soluzione
**Il circuito.** $R_z(40°)$, CNOT, $R_z(-40°)$, CNOT.
---
**La verifica.** Con il controllo a $0$: $40°-40°=0°$. A $1$ la $X$ rovescia il secondo giro: $40°+40°=80°$.
:::

::: esercizio CNOT con controllo negato [base]
Vuoi un CNOT che agisca quando il controllo è a $0$. Come lo costruisci? E una Toffoli che agisca quando i controlli sono $a=1$ e $b=0$?
>>> soluzione
**Il CNOT.** $X$ sul controllo, CNOT, $X$ sul controllo.
---
**La Toffoli.** $X$ soltanto su $b$, prima e dopo.
:::

::: esercizio Porta $S$ controllata [medio]
Scrivi il circuito di $S$ controllata con due CNOT e tre porte fra $T$ e $T^\dagger$, e segui la fase per le quattro configurazioni.
>>> soluzione
**Il circuito.** $T$ su entrambi; CNOT; $T^\dagger$ sul bersaglio; CNOT.
---
**Le fasi, in unità di 45°.** Si sommano $x$, $y$ e $-(x\oplus y)$. Per $00$: $0$. Per $01$: $0+1-1=0$. Per $10$: $1+0-1=0$. Per $11$: $1+1-0=2$.
---
**Il risultato.** Solo $\ket{11}$ riceve $90°$, cioè il fattore $i$: è $S$ controllata.
:::

::: esercizio Ripartizione dell'errore fra le porte [medio]
Un circuito ha $2000$ porte approssimate, tutte con la stessa distanza $\varepsilon$ da quelle ideali. Si vuole che nessuna probabilità finale cambi più di $0{,}01$. Quale $\varepsilon$ è sufficiente?
>>> soluzione
**Il circuito intero.** La distanza totale è al più $2000\,\varepsilon$, e la probabilità cambia al più del doppio: $4000\,\varepsilon$.
---
**La soglia.** $4000\,\varepsilon\le0{,}01$ dà $\varepsilon\le2{,}5\cdot10^{-6}$.
---
**L'osservazione.** È il caso peggiore, in cui tutti gli errori spingono dalla stessa parte. Di solito va molto meglio.
:::

::: esercizio Porta $X$ con tre controlli [avanzato]
Costruisci una porta $X$ con tre controlli $a$, $b$, $c$ in due modi: con un qubit di servizio a $\ket0$ e tre Toffoli; e senza qubit di servizio, imitando il circuito della Toffoli. Di quale porta hai bisogno nel secondo caso?
>>> soluzione
**Con il servizio.** Toffoli da $a,b$ a $s$; Toffoli da $s,c$ al bersaglio; Toffoli da $a,b$ a $s$, che lo ripulisce.
---
**Senza.** Si riprende il circuito della Toffoli, e il suo primo controllo diventa la coppia $a,b$. In fila: $V$ controllata da $c$; Toffoli da $a,b$ a $c$; $V^\dagger$ controllata da $c$; Toffoli da $a,b$ a $c$; $V$ controllata da $a$ **e** $b$, con $V=\sqrt X$.
---
**La porta nuova.** L'ultima è una $\sqrt X$ con due controlli, e per costruirla con lo stesso schema serve la radice quarta di $X$. A ogni controllo in più si dimezza un angolo: con un qubit di servizio il circuito è più corto.
:::

## Hai capito? {#domande}

::: domanda Rimozione di un CNOT dalla scomposizione
Nel circuito con $A$, $B$ e $C$, che cosa succede se si toglie il secondo CNOT?
( ) Nulla: il primo ha già rovesciato $B$. | $B$ si rovescia solo se la $X$ compare da entrambe le parti.
(x) Con il controllo a $1$ resta una $X$ di troppo, e la porta è sbagliata. | $XBX$ rovescia i giri di $B$; $BX$ da sola aggiunge mezzo giro.
( ) Con il controllo a $0$ i pezzi smettono di annullarsi. | A $0$ i CNOT non agiscono, e $ABC=I$ resta vero.
:::

::: domanda Equivalenza sui soli stati di base
Un circuito porta ogni configurazione dove la porta la Toffoli. Si può usare al suo posto dentro un algoritmo?
( ) Sì, sempre. | La tabella dei bit ignora i segni e le fasi.
(x) Solo dopo aver controllato anche le fasi. | Un segno su una riga cambia le interferenze.
( ) No, mai. | Se anche le fasi sono uguali è la stessa porta.
:::

::: domanda Costo di una porta arbitraria su molti qubit
Qualcuno propone di realizzare una porta scelta a caso su $20$ qubit. Qual è l'ostacolo principale?
( ) Con CNOT e giri a un qubit alcune porte sono irraggiungibili. | L'insieme è universale: il circuito esiste.
(x) Servirebbe un numero smisurato di CNOT. | Almeno $2{,}7\cdot10^{11}$, contando i parametri.
( ) Gli errori si moltiplicherebbero fra loro. | Le distanze si sommano; il problema è quante sono.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una porta controllata si costruisce con due CNOT e tre pezzi che senza controllo si annullano.
- La fase comune della porta va sul filo di controllo.
- La Toffoli costa sei CNOT e sette $T$, e meno di sei CNOT è impossibile.
- Una porta qualunque su $n$ qubit chiede circa $4^{n-1}$ CNOT.
- Le distanze fra porte vere e ideali al più si sommano.
:::

**Prima di questa lezione**: [Insiemi universali di porte](unit:universalita-e-compilazione-1); [Decomposizione in angoli di Eulero](unit:porte-a-un-qubit-3); [Calcolo reversibile e qubit di servizio](unit:porte-a-piu-qubit-3).

**Dopo questa lezione**: [Ottimizzazione e instradamento dei circuiti](unit:universalita-e-compilazione-3).

**Per approfondire**: A. Barenco e altri, «Elementary gates for quantum computation», 1995; N. D. Mermin, *Quantum Computer Science*, sezione 2.6; V. Shende e I. Markov, «On the CNOT-cost of TOFFOLI gates», 2009.
