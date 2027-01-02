---
unit: porte-a-piu-qubit-1
titolo: La porta CNOT
sottotitolo: Le configurazioni che si scambiano di posto, i circuiti che si possono disfare
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scambio di due bit senza memoria aggiuntiva
Due caselle contengono un bit ciascuna. Vuoi scambiare i contenuti, e manca una terza casella in cui appoggiarne uno. L'unica mossa permessa è questa: se una casella contiene $1$, cambia il bit dell'altra. Ci riesci? Con quante mosse?
:::

La mossa ha un nome, **CNOT**, e su un calcolatore quantistico è la porta che fa parlare due qubit. Senza di essa ogni qubit resterebbe solo, e una macchina con mille qubit varrebbe quanto mille macchine da uno. Conoscere bene le poche cose che il CNOT sa fare ai bit è il modo più rapido per capire quelle, più strane, che fa agli stati.

## L'idea in parole {#idea}

::: idea La luce delle scale
Una lampada sulle scale ha due interruttori, uno in basso e uno in alto. Premendone uno qualunque la luce cambia: se era accesa si spegne, se era spenta si accende. La lampada dice se i due interruttori sono **in posizioni diverse**. Il CNOT fa lo stesso conto. Il **bersaglio** cambia quando il **controllo** è a $1$, e alla fine contiene la differenza fra i due bit di partenza.
:::

Il controllo resta com'era. Per questo la mossa si può disfare: chi conosce il controllo e la differenza ritrova il bersaglio. E si disfa ripetendola, come premere due volte lo stesso interruttore.

L'analogia ha due limiti.

- Un relè, per decidere, legge il controllo. Il CNOT agisce senza che nessuno venga a sapere quanto valeva il controllo, ed è questo che gli permette di lavorare su una sovrapposizione.
- Il controllo «resta com'era» soltanto se era $0$ oppure $1$. Con altri stati i ruoli si complicano, e a volte si invertono: lo racconta la [prossima lezione](unit:porte-a-piu-qubit-2).

## L'esperimento guidato {#esperimento}

Nel laboratorio ogni riga è una configurazione dei due bit, scritta con il qubit $1$ a sinistra e il qubit $0$ a destra. Ogni porta sposta alcune configurazioni. «CNOT 1 0» vuol dire: controllo $1$, bersaglio $0$.

::: previsione Numero di CNOT in uno scambio
Lo scambio deve portare $01$ in $10$ e viceversa, e lasciare ferme $00$ e $11$. Con i soli CNOT, quanti ne servono almeno?
( ) Uno, con il controllo giusto.
( ) Due, uno per verso.
(x) Tre.
( ) È impossibile senza un terzo bit.
>>> esito
Tre, con i controlli alternati. Il primo scrive la differenza nella casella di destra. Il secondo usa la differenza per trasformare la casella di sinistra in quella che era a destra. Il terzo toglie la differenza e lascia il valore che era a sinistra.
:::

::: laboratorio registro
{"vista":"tabellone","qubit":2,"porte":"","meta":"SWAP 1 0","scelta":1,"scelte":[{"nome":"lo scambio","qubit":2,"meta":"SWAP 1 0","mosse":["X 1","X 0","CNOT 1 0","CNOT 0 1"],"scelta":1},{"nome":"uno in più, a giro","qubit":2,"meta":"CNOT 0 1; X 0","mosse":["X 1","X 0","CNOT 1 0","CNOT 0 1"],"scelta":0},{"nome":"la somma di tre bit nel qubit 0","qubit":3,"meta":"CNOT 2 0; CNOT 1 0","mosse":["X 2","X 1","X 0","CNOT 2 1","CNOT 2 0","CNOT 1 0"],"scelta":5}]}
---
Costruisci lo scambio. Poi scegli «uno in più, a giro»: ogni numero deve passare al successivo, e $11$ deve tornare a $00$. Quante porte ti servono? Tocca una riga per seguirne il filo.
:::

Nessun filo si perde e nessuno si divide. Un circuito fatto di queste porte rimescola le configurazioni come un mazzo di carte, e ogni rimescolamento si può rifare al contrario.

## Il formalismo {#formalismo}

::: definizione Porta CNOT
La porta $\mathrm{CNOT}_{ij}$, con controllo $i$ e bersaglio $j$, agisce sulle configurazioni così: il bit $i$ resta $x$, il bit $j$ passa da $y$ a $y\oplus x$, dove $\oplus$ è la somma senza riporto ($1\oplus1=0$). Sugli altri stati agisce per linearità.
:::

I qubit si contano da destra, partendo da zero: in $\ket{10}$ il qubit $1$ vale $1$ e il qubit $0$ vale $0$. Con le configurazioni in ordine $00,01,10,11$ la porta $\mathrm{CNOT}_{10}$ scambia le ultime due.

$$\mathrm{CNOT}_{10}=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}$$

::: lettura Tre differenze in fila
{"w":430,"h":204,"items":[{"t":"line","p":[44,58,412,58],"c":"muted","w":1.8},{"t":"text","p":[30,63],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[44,128,412,128],"c":"muted","w":1.8},{"t":"text","p":[30,133],"s":"0","size":14.5,"c":"muted"},{"t":"line","p":[110,58,110,139],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[110,58,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[121.0,128.0],[120.8,130.1],[120.2,132.2],[119.1,134.1],[117.8,135.8],[116.1,137.1],[114.2,138.2],[112.1,138.8],[110.0,139.0],[107.9,138.8],[105.8,138.2],[103.9,137.1],[102.2,135.8],[100.9,134.1],[99.8,132.2],[99.2,130.1],[99.0,128.0],[99.2,125.9],[99.8,123.8],[100.9,121.9],[102.2,120.2],[103.9,118.9],[105.8,117.8],[107.9,117.2],[110.0,117.0],[112.1,117.2],[114.2,117.8],[116.1,118.9],[117.8,120.2],[119.1,121.9],[120.2,123.8],[120.8,125.9],[121.0,128.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[99,128,121,128],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[220,128,220,47],"c":"accent","w":2.2,"parte":"b"},{"t":"circle","p":[220,128,5],"c":"accent","parte":"b"},{"t":"poly","pts":[[231.0,58.0],[230.8,60.1],[230.2,62.2],[229.1,64.1],[227.8,65.8],[226.1,67.1],[224.2,68.2],[222.1,68.8],[220.0,69.0],[217.9,68.8],[215.8,68.2],[213.9,67.1],[212.2,65.8],[210.9,64.1],[209.8,62.2],[209.2,60.1],[209.0,58.0],[209.2,55.9],[209.8,53.8],[210.9,51.9],[212.2,50.2],[213.9,48.9],[215.8,47.8],[217.9,47.2],[220.0,47.0],[222.1,47.2],[224.2,47.8],[226.1,48.9],[227.8,50.2],[229.1,51.9],[230.2,53.8],[230.8,55.9],[231.0,58.0]],"c":"accent","w":2.2,"parte":"b"},{"t":"line","p":[209,58,231,58],"c":"accent","w":2.2,"parte":"b"},{"t":"line","p":[330,58,330,139],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[330,58,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[341.0,128.0],[340.8,130.1],[340.2,132.2],[339.1,134.1],[337.8,135.8],[336.1,137.1],[334.2,138.2],[332.1,138.8],[330.0,139.0],[327.9,138.8],[325.8,138.2],[323.9,137.1],[322.2,135.8],[320.9,134.1],[319.8,132.2],[319.2,130.1],[319.0,128.0],[319.2,125.9],[319.8,123.8],[320.9,121.9],[322.2,120.2],[323.9,118.9],[325.8,117.8],[327.9,117.2],[330.0,117.0],[332.1,117.2],[334.2,117.8],[336.1,118.9],[337.8,120.2],[339.1,121.9],[340.2,123.8],[340.8,125.9],[341.0,128.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[319,128,341,128],"c":"accent","w":2.2,"parte":"c"},{"t":"text","p":[68,46],"s":"x","size":18,"c":"force","i":true,"parte":"a"},{"t":"text","p":[68,154],"s":"y","size":18,"c":"accent","i":true,"parte":"a"},{"t":"text","p":[165,46],"s":"x","size":18,"c":"force","i":true,"parte":"a"},{"t":"text","p":[165,154],"s":"x⊕y","size":18,"c":"force2","i":true,"parte":"d"},{"t":"text","p":[275,46],"s":"y","size":18,"c":"accent","i":true,"parte":"b"},{"t":"text","p":[275,154],"s":"x⊕y","size":18,"c":"force2","i":true,"parte":"d"},{"t":"text","p":[385,46],"s":"y","size":18,"c":"accent","i":true,"parte":"b"},{"t":"text","p":[385,154],"s":"x","size":18,"c":"force","i":true,"parte":"c"},{"t":"text","p":[68,190],"s":"prima","size":14,"c":"muted"},{"t":"text","p":[385,190],"s":"scambiati","size":14,"c":"muted"}]}
---
$$\parte{a}{\ket{x}\ket{y}}\to\ket x\,\parte{d}{\ket{x\oplus y}}\to\parte{b}{\ket y}\,\ket{x\oplus y}\to\parte{c}{\ket y\ket x}$$

[a] $\ket x\ket y$ : la partenza, con $x$ nel qubit $1$ e $y$ nel qubit $0$
[d] $x\oplus y$ : il primo CNOT scrive in basso la differenza
[b] $y$ : in alto resta $x\oplus(x\oplus y)=y$
[c] $\ket y\ket x$ : in basso resta $(x\oplus y)\oplus y=x$, e lo scambio è fatto
:::

**Quante tabelle esistono.** Un circuito reversibile su $n$ bit è un riordinamento delle $2^n$ configurazioni. I riordinamenti sono $(2^n)!$. Con $X$ e CNOT se ne raggiunge una parte.

| Bit | Tutti i riordinamenti | Con X e CNOT |
|---|---|---|
| $1$ | $2$ | $2$ |
| $2$ | $24$ | $24$ |
| $3$ | $40\,320$ | $1344$ |

Con due bit si raggiunge tutto. Con tre bit manca qualcosa: per esempio la porta che cambia il bersaglio soltanto se **entrambi** i controlli sono a $1$. Si chiama **Toffoli**, e la si incontra fra [due lezioni](unit:porte-a-piu-qubit-3).

**Su una sovrapposizione.** Il controllo è in $\alpha\ket0+\beta\ket1$, il bersaglio in $\ket0$. La porta agisce su ogni termine:

$$\mathrm{CNOT}_{10}\,(\alpha\ket0+\beta\ket1)\ket0=\alpha\ket{00}+\beta\ket{11}.$$

Il bersaglio è cambiato in un termine ed è rimasto fermo nell'altro. Il risultato, se $\alpha$ e $\beta$ sono entrambi diversi da zero, è uno stato [intrecciato](unit:sistemi-composti-ed-entanglement-2). La porta ha «deciso» in due modi insieme, e la decisione è rimasta scritta nel legame fra i due qubit.

::: approfondimento Differenza fra CNOT e diramazione di un filo
In un circuito elettrico un filo si divide in due, e il bit è copiato gratis. In un circuito quantistico i fili non si dividono, perché dividersi vorrebbe dire copiare. Un CNOT con il bersaglio a $0$ ne prende il posto: copia $\ket0$ e $\ket1$, e intreccia tutto il resto, come spiega la lezione su [copie e banconote](unit:misura-e-regola-di-born-4).
:::

## Le dimostrazioni {#dimostrazione}

**Due CNOT non fanno lo scambio.** Due CNOT con lo stesso controllo si annullano. Restano due CNOT con i controlli alternati, per esempio $\mathrm{CNOT}_{10}$ e poi $\mathrm{CNOT}_{01}$: portano $(x,y)$ in $(x,x\oplus y)$ e poi in $(y,x\oplus y)$. Con $x=1$, $y=0$ si trova $(0,1)$, che va bene. Con $x=1$, $y=1$ si trova $(1,0)$, e lo scambio dovrebbe lasciare $(1,1)$. L'altro ordine sbaglia allo stesso modo, e un solo CNOT lascia sempre fermo il controllo. $\square$

**Che cosa resta fuori con X e CNOT.** Ogni CNOT sostituisce un bit con la somma di due bit. Ogni $X$ aggiunge $1$. Dopo qualunque fila di queste porte, ogni bit di uscita è la somma senza riporto di alcuni bit di ingresso, più eventualmente $1$. Una somma che dipende davvero dagli ingressi vale $1$ in metà dei casi. Il prodotto di due bit vale $1$ in un caso su quattro, quindi ha un'altra forma. La Toffoli scrive un prodotto, e resta fuori. $\square$

## Esempi svolti {#esempi}

::: esempio Contatore modulo quattro
Trova un circuito che porti $00\to01\to10\to11\to00$, cioè che aggiunga $1$ a un numero di due bit.

**Il bit di sinistra.** Deve cambiare quando quello di destra è a $1$, perché allora c'è il riporto: $\mathrm{CNOT}_{01}$.

**Il bit di destra.** Cambia sempre: $X$ sul qubit $0$.

**L'ordine.** Prima il CNOT, perché il riporto dipende dal valore di partenza. Con l'ordine inverso si otterrebbe il conto alla rovescia.
:::

::: esempio Parità di tre bit
Scrivi nel qubit $0$ la somma senza riporto dei tre bit $x_2$, $x_1$, $x_0$, senza cambiare gli altri due.

**Il circuito.** $\mathrm{CNOT}_{20}$ e $\mathrm{CNOT}_{10}$, in qualunque ordine: il qubit $0$ diventa $x_0\oplus x_2\oplus x_1$.

**La prova.** Per $101$ il primo CNOT porta a $100$, il secondo lascia com'è. La somma $1\oplus0\oplus1$ è $0$, e il qubit $0$ vale $0$.

**La lettura.** Questa somma si chiama **parità**: dice se gli $1$ sono in numero dispari. Un solo bit riassume una proprietà di tutti, senza rivelarne nessuno: è lo strumento base per [scoprire gli errori](unit:gruppi-anelli-e-campi-finiti-4).
:::

::: esempio Preparazione di uno stato GHZ
Tre qubit partono da $\ket{000}$. Si applicano $H$ al qubit $2$, poi $\mathrm{CNOT}_{21}$ e $\mathrm{CNOT}_{10}$. Quale stato si ottiene?

**Dopo H.** $\tfrac1{\sqrt2}(\ket{000}+\ket{100})$.

**Dopo i due CNOT.** $\ket{000}$ resta fermo. $\ket{100}$ diventa $\ket{110}$ e poi $\ket{111}$. In tutto $\tfrac1{\sqrt2}(\ket{000}+\ket{111})$.

**La lettura.** Una sola porta ha creato la sovrapposizione, e due CNOT l'hanno estesa. Con altri $n$ qubit bastano altri $n$ CNOT.
:::

```python Quante tabelle si raggiungono
from math import factorial

def mosse(n):
    via = [[x ^ (1 << q) for x in range(2 ** n)] for q in range(n)]                # X
    for c in range(n):
        for b in range(n):
            if b != c:                                                       # CNOT
                via.append([x ^ (((x >> c) & 1) << b) for x in range(2 ** n)])
    return via

for n in (1, 2, 3):
    partenza = tuple(range(2 ** n))
    viste, nuove = {partenza}, [partenza]
    while nuove:
        altre = []
        for tabella in nuove:
            for m in mosse(n):
                t = tuple(m[x] for x in tabella)
                if t not in viste:
                    viste.add(t)
                    altre.append(t)
        nuove = altre
    print(n, len(viste), factorial(2 ** n))
>>> uscita
1 2 2
2 24 24
3 1344 40320
```

Ogni riga dà il numero di bit, le tabelle raggiunte e tutte quelle possibili. Il programma parte dalla tabella che non cambia nulla e prova ogni porta su ogni tabella nuova, finché non ne compaiono altre.

## Gli errori tipici {#errori}

::: errore CNOT inteso come lettura del controllo
Se lo leggesse, il controllo passerebbe da $\alpha\ket0+\beta\ket1$ a uno dei due valori, e il risultato sarebbe $\ket{00}$ oppure $\ket{11}$. La porta conserva entrambi i termini, con le loro ampiezze.
:::

::: errore Scambio fra controllo e bersaglio
In $\mathrm{CNOT}_{10}$ il primo indice è il controllo. Nei disegni il controllo è il pallino pieno, il bersaglio il cerchio con la croce. Con l'ordine opposto le configurazioni che si scambiano sono $01$ e $11$, invece di $10$ e $11$.
:::

::: errore Inversione di un circuito nello stesso ordine
Ogni CNOT è il contrario di se stesso. Un circuito di più CNOT si disfa dall'ultimo al primo, come si tolgono le scarpe prima dei calzini.
:::

## Esercizi {#esercizi}

::: esercizio Evoluzione di una configurazione [base]
Un registro di tre qubit è in $\ket{110}$. Si applicano $\mathrm{CNOT}_{21}$ e poi $\mathrm{CNOT}_{10}$. Dove finisce? E se l'ordine delle porte fosse l'opposto?
>>> soluzione
**Nell'ordine dato.** Il qubit $2$ vale $1$: il qubit $1$ passa da $1$ a $0$, e si ha $\ket{100}$. Ora il qubit $1$ vale $0$: il secondo CNOT tace. Risultato $\ket{100}$.
---
**Nell'ordine opposto.** Prima il qubit $1$, che vale $1$, cambia il qubit $0$: $\ket{111}$. Poi il qubit $2$ cambia il qubit $1$: $\ket{101}$.
:::

::: esercizio Lettura del controllo dopo un CNOT [base]
Il controllo è in $\tfrac35\ket0+\tfrac45\ket1$ e il bersaglio in $\ket0$. Dopo un CNOT si misura il bersaglio. Con quale probabilità esce $1$? In quale stato resta il controllo?
>>> soluzione
**Lo stato.** $\tfrac35\ket{00}+\tfrac45\ket{11}$.
---
**La lettura.** $1$ esce con probabilità $\tfrac{16}{25}=64\%$, e allora il controllo è in $\ket1$. Con il restante $36\%$ è in $\ket0$. Leggere il bersaglio equivale a leggere il controllo.
:::

::: esercizio Circuito inverso [medio]
Un circuito esegue $\mathrm{CNOT}_{10}$, poi $X$ sul qubit $1$, poi $\mathrm{CNOT}_{01}$. Scrivi il circuito che lo disfa, e controllalo sulla configurazione $00$.
>>> soluzione
**Il contrario.** Le tre porte sono il contrario di se stesse; si rovescia l'ordine: $\mathrm{CNOT}_{01}$, $X$ sul qubit $1$, $\mathrm{CNOT}_{10}$.
---
**L'andata.** $00\to00\to10\to10$, perché alla fine il qubit $0$ vale $0$.
---
**Il ritorno.** $10\to10\to00\to00$.
:::

::: esercizio Commutatività fra CNOT [medio]
Due CNOT si applicano uno dopo l'altro. In quali di questi casi l'ordine è indifferente? (a) Stesso controllo, bersagli diversi. (b) Stesso bersaglio, controlli diversi. (c) Il bersaglio del primo è il controllo del secondo.
>>> soluzione
**(a) e (b).** Nel primo caso il controllo non cambia mai, quindi le due decisioni sono indipendenti. Nel secondo al bersaglio si aggiungono due bit, e l'ordine di una somma è indifferente.
---
**(c).** L'ordine conta: lo mostra il primo esercizio, dove $\ket{110}$ finisce in $\ket{100}$ oppure in $\ket{101}$.
:::

::: esercizio Numero di circuiti affini su tre bit [avanzato]
Con i soli CNOT su tre bit ogni uscita è una somma di ingressi. Il circuito è descritto da tre righe di tre bit, che dicono quali ingressi entrano in ogni uscita. Quante scelte sono possibili, se il circuito si deve poter disfare? E aggiungendo $X$?
>>> soluzione
**La prima riga.** Qualunque riga diversa da $000$: $7$ scelte.
---
**La seconda.** Diversa da $000$ e dalla prima, altrimenti due uscite direbbero la stessa cosa: $6$ scelte.
---
**La terza.** Diversa dalle quattro somme che si fanno con le prime due: $8-4=4$ scelte. In tutto $7\cdot6\cdot4=168$.
---
**Con X.** Ogni uscita può avere un $1$ in più: $2^3=8$ possibilità per ciascuna, e $168\cdot8=1344$.
:::

## Hai capito? {#domande}

::: domanda Involutività del CNOT
Si applica due volte di seguito lo stesso CNOT a uno stato qualunque di due qubit. Che cosa succede?
( ) I due qubit si scambiano. | Per lo scambio servono tre CNOT con i controlli alternati.
(x) Lo stato torna quello di partenza. | Il bersaglio riceve due volte lo stesso bit, e $x\oplus x=0$; per linearità vale per ogni stato.
( ) I due qubit restano intrecciati. | Il secondo CNOT scioglie il legame creato dal primo.
:::

::: domanda Matrice del CNOT
Con le configurazioni in ordine $00,01,10,11$, quali scambia $\mathrm{CNOT}_{01}$, cioè controllo $0$ e bersaglio $1$?
( ) $01$ e $10$. | È lo scambio dei due qubit.
(x) $01$ e $11$. | Il bit di destra vale $1$ in entrambe, e quello di sinistra cambia.
( ) $10$ e $11$. | È $\mathrm{CNOT}_{10}$, con il controllo a sinistra.
:::

::: domanda Limiti dei circuiti lineari
Con $X$ e CNOT, su tre bit, quale di questi compiti è impossibile?
( ) Cambiare il terzo bit quando i primi due sono diversi. | È la somma dei primi due: due CNOT.
( ) Scambiare il primo bit con il terzo. | Bastano tre CNOT fra quei due.
(x) Cambiare il terzo bit solo quando i primi due sono entrambi $1$. | Serve un prodotto di bit, e queste porte fanno soltanto somme.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il CNOT cambia il bersaglio quando il controllo è a $1$: $y$ diventa $y\oplus x$.
- Un circuito reversibile riordina le configurazioni, e si disfa dall'ultima porta alla prima.
- Tre CNOT con i controlli alternati scambiano due qubit.
- Su una sovrapposizione il CNOT agisce su ogni termine, e di solito crea un legame.
- Con $X$ e CNOT si fanno tutte e sole le somme senza riporto. Per i prodotti serve la Toffoli.
:::

**Prima di questa lezione**: [La radice di NOT](unit:porte-a-un-qubit-1); [Stati di due qubit](unit:sistemi-composti-ed-entanglement-1); per le porte classiche, [logica digitale](unit:logica-digitale-1).

**Dopo questa lezione**: [Rinculo di fase](unit:porte-a-piu-qubit-2).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 1.3 e 1.4; M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezione 1.3.
