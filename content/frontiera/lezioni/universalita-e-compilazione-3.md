---
unit: universalita-e-compilazione-3
titolo: Ottimizzazione e instradamento dei circuiti
sottotitolo: Le regole per accorciare un circuito e per portarlo su una macchina vera
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Semplificazione di una sequenza di porte
Un programma produce questa fila su due qubit: $H_0$, $\mathrm{CNOT}_{10}$, $H_0$, $T_1$, $\mathrm{CZ}$, $T_1$, $H_1$, $H_1$. Ogni porta a due qubit sbaglia una volta su duecento. Prima di mandarla alla macchina, puoi scriverla in modo più corto? Quanto più corto?
:::

Una porta sola, $S$ sul qubit $1$. Nessuna porta a due qubit. Chi scrive programmi ragiona per blocchi, e fra un blocco e l'altro restano porte che si annullano. Su un calcolatore ordinario qualche istruzione inutile costa tempo; qui ogni porta in più è un'occasione di errore, e nessuna memoria la corregge.

## L'idea in parole {#idea}

::: idea Riordinare per far incontrare
In una fila di persone ci sono coppie che, se stessero vicine, uscirebbero insieme dalla fila. Fra loro c'è qualcuno in mezzo. Alcuni si lasciano scavalcare volentieri, altri no. Accorciare un circuito è lo stesso gioco: si cercano porte che si annullano o si fondono, e si guarda se quelle in mezzo si lasciano **scavalcare**.
:::

Due porte si lasciano scavalcare quando agiscono su qubit diversi, oppure quando, sul qubit in comune, girano attorno allo **stesso asse**.

L'analogia ha due limiti.

- In una fila le persone restano le stesse. Una porta che ne attraversa un'altra a volte cambia: una $X$ sul controllo passa un CNOT e ne esce con una $X$ in più sul bersaglio.
- Una fila più corta è sempre migliore. Un circuito può avere meno porte e durare di più, se le porte rimaste devono aspettarsi a vicenda.

## L'esperimento guidato {#esperimento}

Nel laboratorio il circuito di partenza sta in alto, quello attuale in basso. A ogni passo si accendono le porte coinvolte nella mossa successiva.

::: previsione Fusione di porte attraverso una CZ
Fra le due $T$ sul qubit $1$ c'è una CZ. Che cosa si può fare?
( ) Nulla: la CZ le tiene separate.
(x) Accostarle attraverso la CZ e fonderle in una $S$.
( ) Annullarle fra loro.
( ) Spostarle sul qubit $0$.
>>> esito
$T$ e la CZ girano entrambe attorno all'asse $z$, e quindi si lasciano scavalcare. Due $T$ vicine fanno $S$. Dopo questa mossa le due $H$ finali si toccano e spariscono, le prime tre porte diventano una CZ, e due CZ si annullano.
:::

::: laboratorio officina
{"vista":"riscrivi","scelte":[{"nome":"le otto porte del problema","qubit":2,"porte":"H 0; CNOT 1 0; H 0; T 1; CZ 1 0; T 1; H 1; H 1"},{"nome":"lo scambio con le CZ","qubit":2,"porte":"H 0; CZ 1 0; H 0; H 1; CZ 1 0; H 1; H 0; CZ 1 0; H 0"},{"nome":"dodici porte","qubit":2,"porte":"H 1; CNOT 1 0; H 1; H 0; S 1; CNOT 0 1; CNOT 0 1; H 0; H 1; X 1; H 1; Sdg 1"}]}
---
Avanza una mossa alla volta e nomina la regola prima di leggerla. Poi scegli «dodici porte»: quante ne restano? Riesci a immaginare un circuito più corto ancora, che le regole del laboratorio non trovano?
:::

Le regole sono poche e locali, e guardano due o tre porte per volta. Trovare il circuito più corto in assoluto è un problema molto più difficile, e in pratica ci si accontenta di uno corto.

## Il formalismo {#formalismo}

Due circuiti sono **uguali** se danno la stessa uscita per ogni ingresso, a meno di una fase comune. Ogni regola sostituisce un pezzo con uno uguale.

| Regola | Esempi |
|---|---|
| si annullano | $HH$, $XX$, $ZZ$, $TT^\dagger$, $\mathrm{CNOT}\,\mathrm{CNOT}$ |
| si fondono | $TT=S$, $SS=Z$, $R_z(\alpha)R_z(\beta)=R_z(\alpha+\beta)$ |
| cambiano nome | $HXH=Z$, $HZH=X$, $H$ intorno al bersaglio di un CNOT: CZ |
| si scavalcano | porte sullo stesso asse, porte su qubit diversi |

Il CNOT ha un asse per ogni filo: $z$ sul controllo e $x$ sul bersaglio.

::: lettura Chi passa attraverso un CNOT
{"w":462,"h":208,"items":[{"t":"line","p":[18,62,142,62],"c":"muted","w":1.8},{"t":"line","p":[18,122,142,122],"c":"muted","w":1.8},{"t":"line","p":[80,62,80,133],"c":"accent","w":2.2},{"t":"circle","p":[80,62,5],"c":"accent"},{"t":"poly","pts":[[91.0,122.0],[90.8,124.1],[90.2,126.2],[89.1,128.1],[87.8,129.8],[86.1,131.1],[84.2,132.2],[82.1,132.8],[80.0,133.0],[77.9,132.8],[75.8,132.2],[73.9,131.1],[72.2,129.8],[70.9,128.1],[69.8,126.2],[69.2,124.1],[69.0,122.0],[69.2,119.9],[69.8,117.8],[70.9,115.9],[72.2,114.2],[73.9,112.9],[75.8,111.8],[77.9,111.2],[80.0,111.0],[82.1,111.2],[84.2,111.8],[86.1,112.9],[87.8,114.2],[89.1,115.9],[90.2,117.8],[90.8,119.9],[91.0,122.0]],"c":"accent","w":2.2},{"t":"line","p":[69,122,91,122],"c":"accent","w":2.2},{"t":"rect","p":[25.0,46,34,32],"c":"body","r":5},{"t":"rect","p":[25.0,46,34,32],"c":"force","r":5,"vuoto":true,"parte":"z"},{"t":"text","p":[42,68],"s":"T","size":16,"c":"ax","i":true,"parte":"z"},{"t":"poly","pts":[[42.0,40.0],[46.8,36.5],[51.5,33.1],[56.2,30.0],[61.0,27.3],[65.8,25.0],[70.5,23.4],[75.2,22.3],[80.0,22.0],[84.8,22.3],[89.5,23.4],[94.2,25.0],[99.0,27.3],[103.8,30.0],[108.5,33.1],[113.2,36.5]],"c":"force","w":2.2,"parte":"z"},{"t":"arrow","p":[108.5,33.1,118,42],"c":"force","w":2.2,"parte":"z"},{"t":"rect","p":[101,46,34,32],"c":"body","r":5},{"t":"rect","p":[101,46,34,32],"c":"force","r":5,"vuoto":true,"dash":true,"parte":"z"},{"t":"text","p":[118,68],"s":"T","size":16,"c":"force","i":true,"parte":"z"},{"t":"text","p":[80,196],"s":"passa","size":14.5,"c":"force","parte":"z"},{"t":"line","p":[170,62,294,62],"c":"muted","w":1.8},{"t":"line","p":[170,122,294,122],"c":"muted","w":1.8},{"t":"line","p":[232,62,232,133],"c":"accent","w":2.2},{"t":"circle","p":[232,62,5],"c":"accent"},{"t":"poly","pts":[[243.0,122.0],[242.8,124.1],[242.2,126.2],[241.1,128.1],[239.8,129.8],[238.1,131.1],[236.2,132.2],[234.1,132.8],[232.0,133.0],[229.9,132.8],[227.8,132.2],[225.9,131.1],[224.2,129.8],[222.9,128.1],[221.8,126.2],[221.2,124.1],[221.0,122.0],[221.2,119.9],[221.8,117.8],[222.9,115.9],[224.2,114.2],[225.9,112.9],[227.8,111.8],[229.9,111.2],[232.0,111.0],[234.1,111.2],[236.2,111.8],[238.1,112.9],[239.8,114.2],[241.1,115.9],[242.2,117.8],[242.8,119.9],[243.0,122.0]],"c":"accent","w":2.2},{"t":"line","p":[221,122,243,122],"c":"accent","w":2.2},{"t":"rect","p":[177.0,106,34,32],"c":"body","r":5},{"t":"rect","p":[177.0,106,34,32],"c":"force2","r":5,"vuoto":true,"parte":"x"},{"t":"text","p":[194,128],"s":"X","size":16,"c":"ax","i":true,"parte":"x"},{"t":"poly","pts":[[194.0,144.0],[198.8,147.5],[203.5,150.9],[208.2,154.0],[213.0,156.7],[217.8,159.0],[222.5,160.6],[227.2,161.7],[232.0,162.0],[236.8,161.7],[241.5,160.6],[246.2,159.0],[251.0,156.7],[255.8,154.0],[260.5,150.9],[265.2,147.5]],"c":"force2","w":2.2,"parte":"x"},{"t":"arrow","p":[260.5,150.9,270,142],"c":"force2","w":2.2,"parte":"x"},{"t":"rect","p":[253,106,34,32],"c":"body","r":5},{"t":"rect","p":[253,106,34,32],"c":"force2","r":5,"vuoto":true,"dash":true,"parte":"x"},{"t":"text","p":[270,128],"s":"X","size":16,"c":"force2","i":true,"parte":"x"},{"t":"text","p":[232,196],"s":"passa","size":14.5,"c":"force2","parte":"x"},{"t":"line","p":[322,62,446,62],"c":"muted","w":1.8},{"t":"line","p":[322,122,446,122],"c":"muted","w":1.8},{"t":"line","p":[384,62,384,133],"c":"accent","w":2.2},{"t":"circle","p":[384,62,5],"c":"accent"},{"t":"poly","pts":[[395.0,122.0],[394.8,124.1],[394.2,126.2],[393.1,128.1],[391.8,129.8],[390.1,131.1],[388.2,132.2],[386.1,132.8],[384.0,133.0],[381.9,132.8],[379.8,132.2],[377.9,131.1],[376.2,129.8],[374.9,128.1],[373.8,126.2],[373.2,124.1],[373.0,122.0],[373.2,119.9],[373.8,117.8],[374.9,115.9],[376.2,114.2],[377.9,112.9],[379.8,111.8],[381.9,111.2],[384.0,111.0],[386.1,111.2],[388.2,111.8],[390.1,112.9],[391.8,114.2],[393.1,115.9],[394.2,117.8],[394.8,119.9],[395.0,122.0]],"c":"accent","w":2.2},{"t":"line","p":[373,122,395,122],"c":"accent","w":2.2},{"t":"rect","p":[329.0,46,34,32],"c":"body","r":5},{"t":"rect","p":[329.0,46,34,32],"c":"muted","r":5,"vuoto":true,"parte":"n"},{"t":"text","p":[346,68],"s":"H","size":16,"c":"ax","i":true,"parte":"n"},{"t":"arrow","p":[350,24,374,24],"c":"muted","w":2.2,"parte":"n"},{"t":"line","p":[384,15,384,33],"c":"muted","w":3,"parte":"n"},{"t":"text","p":[384,196],"s":"resta bloccata","size":14.5,"c":"ax","parte":"n"}]}
---
$$\mathrm{CNOT}_{10}\;\parte{z}{T_1}=\parte{z}{T_1}\;\mathrm{CNOT}_{10}\qquad\mathrm{CNOT}_{10}\;\parte{x}{X_0}=\parte{x}{X_0}\;\mathrm{CNOT}_{10}$$

[z] $T_1$ : sul controllo passano le porte attorno a $z$: $Z$, $S$, $T$, $R_z$, $P$
[x] $X_0$ : sul bersaglio passano le porte attorno a $x$: $X$, $\sqrt X$, $R_x$
[n] $H$ : una porta attorno a un altro asse resta bloccata
:::

**Due misure.** Il numero di porte a due qubit dice quanto si rischia. La **profondità**, cioè il numero di colonne quando si eseguono insieme le porte indipendenti, dice quanto si aspetta. Se ogni porta doppia riesce con probabilità $1-e$, un circuito con $g$ porte doppie riesce con probabilità circa $(1-e)^g$. Con $e=0{,}5\%$ e $100$ porte si ha il $61\%$, con $300$ il $22\%$.

**La mappa.** In molte macchine un qubit parla soltanto con i vicini. Per un CNOT fra due qubit lontani si inseriscono **scambi**, che costano tre CNOT ciascuno. Il lavoro si divide in fasi, come in un [compilatore](unit:compilatori-3) ordinario.

1. **Tradurre** le porte del programma in quelle della macchina.
2. **Collocare** i qubit del programma sui posti della macchina.
3. **Instradare**, aggiungendo gli scambi che mancano.
4. **Accorciare**, con le regole di questa lezione, e ricominciare se conviene.

::: laboratorio officina
{"vista":"mappa","mappa":"linea","scelte":[{"nome":"tre coppie lontane","porte":"H 3; CNOT 3 0; CNOT 2 0; CNOT 3 1"},{"nome":"uno verso tutti","porte":"H 0; CNOT 0 1; CNOT 0 2; CNOT 0 3"},{"nome":"una catena","porte":"H 3; CNOT 3 2; CNOT 2 1; CNOT 1 0"}]}
---
I numeri nei cerchi dicono quale qubit del programma si trova in ogni posto. Per ciascuno dei tre circuiti cerca la macchina più adatta. «Uno verso tutti» e «una catena» preparano lo stesso stato: quale scriveresti per una macchina in linea?
:::

::: approfondimento Verifica di equivalenza fra circuiti
Con pochi qubit si confrontano le uscite su tutte le configurazioni, fasi comprese. Con cinquanta qubit le configurazioni sono un milione di miliardi. Si esegue allora il circuito vecchio e poi il **contrario** del nuovo: se sono uguali ogni stato torna alla partenza. Bastano pochi stati scelti a caso per scoprire quasi sempre una differenza, e gli strumenti seri aggiungono una dimostrazione, regola per regola.
:::

## Le dimostrazioni {#dimostrazione}

**Che cosa passa attraverso un CNOT.** Nella lezione sul [rinculo di fase](unit:porte-a-piu-qubit-2) il CNOT è scritto come $\tfrac12\bigl(I+Z_1+X_0-Z_1X_0\bigr)$. Contiene soltanto $Z_1$ e $X_0$. Una porta $R_z$ sul qubit $1$ è una combinazione di $I$ e $Z_1$, che si scambia con ogni termine; una $R_x$ sul qubit $0$ è una combinazione di $I$ e $X_0$, e si scambia anch'essa. $\square$

**Che cosa succede a una X sul controllo.** $X_1$ si scambia con $X_0$ e cambia segno a $Z_1$: $\mathrm{CNOT}\,X_1=X_1\cdot\tfrac12\bigl(I-Z_1+X_0+Z_1X_0\bigr)$. La parentesi vale $X_0\cdot\tfrac12\bigl(I+Z_1+X_0-Z_1X_0\bigr)$, perché $X_0^2=I$. Quindi $\mathrm{CNOT}\,X_1=X_1X_0\,\mathrm{CNOT}$: la porta passa, e ne porta con sé una seconda. $\square$

**Il conto degli scambi.** In linea, un CNOT fra qubit distanti $d$ posti richiede $d-1$ scambi per avvicinarli. Uno scambio seguito da un CNOT fra gli stessi due posti si accorcia: $\mathrm{CNOT}\,\mathrm{CNOT}=I$ toglie due delle quattro porte, e ne restano due. $\square$

## Esempi svolti {#esempi}

::: esempio Semplificazione passo per passo
Riduci $H_0,\ \mathrm{CNOT}_{10},\ H_0,\ T_1,\ \mathrm{CZ},\ T_1,\ H_1,\ H_1$.

**Le T.** La seconda scavalca la CZ e si fonde con la prima: $S_1$. Restano sette porte.

**Le H in fondo.** Si annullano: cinque.

**Le prime tre.** $H_0\,\mathrm{CNOT}_{10}\,H_0=\mathrm{CZ}$: tre porte, cioè $\mathrm{CZ}$, $S_1$, $\mathrm{CZ}$.

**Le CZ.** $S_1$ si lascia scavalcare, e le due CZ si annullano: resta $S_1$.

**La lettura.** Le due porte doppie erano sparse fra le altre, e nessuna delle due sembrava inutile. Il risultato si vede solo dopo due mosse che, da sole, guadagnano poco.
:::

::: esempio Profondità di due preparazioni equivalenti
Per preparare $\tfrac1{\sqrt2}(\ket{00000000}+\ket{11111111})$ su otto qubit si può usare una catena di CNOT, oppure raddoppiare ogni volta i qubit raggiunti. Confronta porte e profondità.

**La catena.** $7$ CNOT, ognuno aspetta il precedente: profondità $7$, più la $H$.

**Il raddoppio.** Un CNOT porta a due qubit, due CNOT insieme a quattro, quattro insieme a otto: ancora $7$ CNOT, profondità $3$.

**La lettura.** Le porte sono le stesse, il tempo è meno della metà. Il secondo circuito però usa qubit lontani: su una macchina in linea gli scambi mangiano il guadagno.
:::

::: esempio Guadagno di affidabilità
Un circuito con $60$ porte doppie, ciascuna con errore dello $0{,}5\%$, viene ridotto a $40$. Di quanto cresce la probabilità di riuscire? E quante esecuzioni si risparmiano per avere $1000$ risultati buoni?

**Le probabilità.** $0{,}995^{60}\approx74\%$ e $0{,}995^{40}\approx82\%$.

**Le esecuzioni.** $\tfrac{1000}{0{,}740}\approx1351$ contro $\tfrac{1000}{0{,}818}\approx1222$.

**La lettura.** Con pochi errori il guadagno è modesto. Con $300$ porte ridotte a $200$ la probabilità passa dal $22\%$ al $37\%$, e le esecuzioni quasi si dimezzano.
:::

```python Un piccolo ottimizzatore, con la prova che non cambia nulla
from cmath import exp, pi

# una porta: nome, fili (per cx: controllo e bersaglio), numero di T per le fasi
partenza = [("cx", (1, 0), 0), ("p", (1,), 1), ("x", (0,), 0), ("cx", (1, 0), 0), ("h", (0,), 0),
            ("p", (1,), 1), ("h", (0,), 0), ("x", (0,), 0), ("p", (1,), 2)]

def asse(g, q):
    return {"p": "z", "x": "x", "h": "h"}.get(g[0]) or ("z" if g[1][0] == q else "x")

def passa(a, b):
    return all(asse(a, q) == asse(b, q) != "h" for q in a[1] if q in b[1])

def accorcia(l):
    for i, a in enumerate(l):
        for j in range(i + 1, len(l)):
            b = l[j]
            if a[:2] == b[:2]:                               # stessa porta, stessi fili
                k = (a[2] + b[2]) % 8
                nuova = [("p", a[1], k)] if a[0] == "p" and k else []
                return l[:i] + nuova + l[i + 1:j] + l[j + 1:]
            if not passa(a, b):
                break
    return None

def esegui(l, x):
    s = [0j] * 4
    s[x] = 1
    for nome, q, k in l:
        if nome == "cx":
            s = [s[i ^ (((i >> q[0]) & 1) << q[1])] for i in range(4)]
        elif nome == "p":
            s = [v * (exp(1j * pi * k / 4) if (i >> q[0]) & 1 else 1) for i, v in enumerate(s)]
        else:
            b = 1 << q[0]
            rovescia = [s[i ^ b] for i in range(4)]
            somma = [(s[i & ~b] + (-1 if i & b else 1) * s[i | b]) / 2 ** 0.5 for i in range(4)]
            s = rovescia if nome == "x" else somma
    return s

circuito = partenza
while altro := accorcia(circuito):
    circuito = altro
    print(len(circuito), " ".join(n + (str(k) if n == "p" else "") + "".join(map(str, q)) for n, q, k in circuito))
scarto = max(abs(a - b) for x in range(4) for a, b in zip(esegui(partenza, x), esegui(circuito, x)))
print("differenza massima fra le uscite:", round(scarto, 12))
>>> uscita
7 p11 x0 h0 p11 h0 x0 p21
6 p21 x0 h0 h0 x0 p21
5 p41 x0 h0 h0 x0
3 p41 x0 x0
1 p41
differenza massima fra le uscite: 0.0
```

Ogni riga è il circuito dopo una mossa, preceduto dal numero di porte. «p» è una fase con il numero di $T$ che contiene, seguito dal qubit. Nove porte diventano una sola, che contiene quattro $T$ ed è quindi $Z$ sul qubit $1$. L'ultima riga controlla che le uscite siano rimaste le stesse, fasi comprese.

## Gli errori tipici {#errori}

::: errore Commutazione dedotta dai soli fili
$T$ passa sul controllo di un CNOT e resta bloccata sul bersaglio. Conta l'asse su cui agisce l'altra porta, filo per filo.
:::

::: errore Porte contate con lo stesso peso
Dieci giri attorno a $z$ possono costare zero, un CNOT costa molto. Un circuito con più porte in totale e meno porte doppie è quasi sempre migliore.
:::

::: errore Permutazione finale dei qubit trascurata
Dopo gli scambi il qubit $3$ può trovarsi nel posto $1$. Chi legge il posto $3$ legge un altro qubit. Gli strumenti tengono un elenco aggiornato, e chi compila a mano deve fare altrettanto.
:::

## Esercizi {#esercizi}

::: esercizio Riduzione di sei porte [base]
Accorcia $S_1,\ \mathrm{CNOT}_{10},\ X_0,\ S_1,\ X_0,\ \mathrm{CNOT}_{10}$.
>>> soluzione
**Le X.** Fra loro c'è una porta sull'altro qubit: si annullano.
---
**I CNOT.** Fra loro resta $S_1$, che sta sul controllo e si lascia scavalcare: si annullano.
---
**Il resto.** $S_1S_1=Z_1$: una porta.
:::

::: esercizio Commutazione con un CNOT [base]
Quali di queste porte si lasciano scavalcare da $\mathrm{CNOT}_{10}$? $Z_1$, $Z_0$, $\sqrt X_0$, $H_1$, $\mathrm{CNOT}_{12}$, $\mathrm{CNOT}_{21}$.
>>> soluzione
**Sì.** $Z_1$, sul controllo attorno a $z$; $\sqrt X_0$, sul bersaglio attorno a $x$; $\mathrm{CNOT}_{12}$, che ha lo stesso controllo.
---
**No.** $Z_0$, sul bersaglio attorno a $z$; $H_1$; $\mathrm{CNOT}_{21}$, il cui bersaglio è il controllo dell'altro.
:::

::: esercizio Scambio assorbito da un CNOT [medio]
Il circuito contiene $\mathrm{SWAP}$ fra i qubit $1$ e $0$ e subito dopo $\mathrm{CNOT}_{10}$. Quanti CNOT servono davvero? Scrivi il risultato e controllalo su $\ket{01}$.
>>> soluzione
**Lo scambio.** Si può scrivere $\mathrm{CNOT}_{10}$, $\mathrm{CNOT}_{01}$, $\mathrm{CNOT}_{10}$, nell'ordine di esecuzione. L'ultimo si annulla con quello che segue.
---
**Il risultato.** $\mathrm{CNOT}_{10}$ e poi $\mathrm{CNOT}_{01}$: due.
---
**La prova.** Con lo scambio: $01\to10\to11$. Con i due CNOT: $01\to01\to11$.
:::

::: esercizio Assegnazione iniziale dei qubit [medio]
Un circuito contiene CNOT fra le coppie $a$–$b$, $b$–$c$, $b$–$d$, una volta ciascuna. La macchina ha quattro posti in linea. Come disponi i qubit per usare meno scambi? E se la macchina fosse a stella?
>>> soluzione
**In linea.** $b$ ha tre compagni e in linea al più due vicini. Con l'ordine $a\,b\,c\,d$ le prime due coppie sono vicine, e per $b$–$d$ basta uno scambio.
---
**A stella.** $b$ al centro: nessuno scambio. La collocazione iniziale può valere più di tutte le regole messe insieme.
:::

::: esercizio Propagazione di $X$ attraverso un CNOT [avanzato]
Usa $\mathrm{CNOT}\,X_1=X_1X_0\,\mathrm{CNOT}$ e la regola simile per $Z_0$ per spostare in fondo tutte le porte $X$ e $Z$ del circuito $X_1,\ \mathrm{CNOT}_{10},\ Z_0,\ H_0,\ \mathrm{CNOT}_{10}$. Perché è comodo avere tutte le $X$ e le $Z$ alla fine, se subito dopo si misura?
>>> soluzione
**Il primo CNOT.** $X_1$ lo attraversa e diventa $X_1X_0$. Il circuito è $\mathrm{CNOT}_{10}$, poi $X_1$, $X_0$, $Z_0$, $H_0$, $\mathrm{CNOT}_{10}$.
---
**La H.** $X_0Z_0$ attraversa $H_0$ scambiando i nomi: $Z_0X_0$, a meno di un segno.
---
**Il secondo CNOT.** $X_1$ diventa $X_1X_0$, $Z_0$ diventa $Z_1Z_0$, $X_0$ resta. In tutto $X_1\,X_0X_0\,Z_1Z_0=X_1Z_1Z_0$, a meno di un segno.
---
**Prima di una misura.** Le $Z$ non cambiano le probabilità e si tolgono. La $X_1$ rovescia l'esito del qubit $1$, e si può rovesciare su carta. Il circuito da eseguire resta $\mathrm{CNOT}_{10}$, $H_0$, $\mathrm{CNOT}_{10}$.
:::

## Hai capito? {#domande}

::: domanda Compromesso fra porte e profondità
Un circuito passa da $10$ a $8$ porte, e la sua profondità cresce da $4$ a $7$. Quando può convenire quello vecchio?
( ) Mai: meno porte sono sempre meglio. | I qubit che aspettano perdono il loro stato.
( ) Quando le porte sbagliano molto. | In quel caso conviene averne meno.
(x) Quando i qubit perdono in fretta il loro stato, e le porte sbagliano poco. | L'attesa pesa allora più delle porte.
:::

::: domanda Porta $T$ fra due CNOT
Fra due CNOT uguali c'è una $T$ sul **bersaglio**. I due CNOT si annullano?
(x) No: la $T$ agisce lungo $z$ e il CNOT, sul bersaglio, lungo $x$. | La fila CNOT, $T$, CNOT è una porta vera, che mette una fase sulla parità dei due bit.
( ) Sì, ma la $T$ diventa $T^\dagger$. | La regola vale per una $X$ che circonda un giro, e qui l'$X$ dipende dal controllo.
( ) Sì, come con la $T$ sul controllo. | Sul controllo gli assi coincidono, sul bersaglio no.
:::

::: domanda Priorità nell'ottimizzazione
Un programma per una macchina in linea ha dieci CNOT fra qubit lontani. Da dove conviene cominciare?
(x) Dalla collocazione iniziale dei qubit. | Ogni scambio evitato vale tre CNOT.
( ) Dalle $H$ che si annullano. | Tolgono porte quasi gratuite.
( ) Dall'ordine delle misure. | Le misure finali non cambiano il numero di scambi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Due circuiti sono uguali se coincidono su ogni ingresso, a meno di una fase comune.
- Si accorcia annullando, fondendo, cambiando nome e scavalcando lungo lo stesso asse.
- Attraverso un CNOT passano le porte attorno a $z$ sul controllo e quelle attorno a $x$ sul bersaglio.
- Si contano le porte doppie e la profondità; uno scambio costa tre CNOT.
- La disposizione iniziale dei qubit è spesso la scelta più importante.
:::

**Prima di questa lezione**: [Decomposizione delle porte controllate](unit:universalita-e-compilazione-2); [Rinculo di fase](unit:porte-a-piu-qubit-2); per i compilatori ordinari, [Ottimizzazione del codice](unit:compilatori-3).

**Dopo questa lezione**: [Teorema di Gottesman-Knill e costo della porta T](unit:universalita-e-compilazione-4); [Numero di esecuzioni e incertezza](unit:programmazione-in-qiskit-e-q-3), dove un programma fa questo lavoro da solo.

**Per approfondire**: D. Maslov, G. Dueck, D. M. Miller, C. Negrevergne, «Quantum circuit simplification and level compaction», 2008; G. Li, Y. Ding, Y. Xie, «Tackling the qubit mapping problem for NISQ-era quantum devices», 2019.
