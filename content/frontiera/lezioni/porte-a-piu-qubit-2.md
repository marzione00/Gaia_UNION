---
unit: porte-a-piu-qubit-2
titolo: Rinculo di fase
sottotitolo: Il segno che torna indietro, e le porte controllate viste da un'altra base
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Inversione dei ruoli nella base di Hadamard
In un CNOT il controllo decide e il bersaglio esegue: così dice la tabella. Un tecnico prepara il controllo in $\ket+$ e il bersaglio in $\ket-$, esegue la porta e controlla i due qubit. Il bersaglio è esattamente com'era. Il controllo è passato da $\ket+$ a $\ket-$, che è lo stato opposto. Chi ha comandato chi?
:::

La tabella è giusta, e il tecnico ha lavorato bene. Le parole «controllo» e «bersaglio» descrivono ciò che accade a $\ket0$ e $\ket1$. Con altri stati la stessa porta si può descrivere altrettanto bene al contrario. Questo rovesciamento è il motore di quasi tutti gli algoritmi quantistici: si calcola su un qubit, e la risposta compare su un altro.

## L'idea in parole {#idea}

::: idea Spingere un muro da una barca
Sei su una barca accanto a un molo e spingi il molo con le mani. Il molo resta fermo, e la barca si allontana. L'azione era diretta al molo, l'effetto si vede sulla barca. Il molo non si muove perché è fatto per resistere a quella spinta. Un bersaglio in $\ket-$ è un molo per la porta $X$: la porta lo lascia dov'è, a parte un **segno**. Il segno deve finire da qualche parte, e finisce sul controllo.
:::

In inglese l'effetto si chiama *phase kickback*: il rinculo della fase.

L'analogia ha due limiti.

- In meccanica anche il molo riceve una spinta, piccolissima. Qui il bersaglio resta identico, con esattezza.
- La barca si muove sempre. Il controllo cambia soltanto se era in una sovrapposizione: un segno davanti a $\ket1$ da solo è una fase comune, e nessuno la vede.

## L'esperimento guidato {#esperimento}

Nel laboratorio si scelgono gli stati di partenza dei due qubit. Le due tabelle mostrano le quattro ampiezze prima e dopo: le righe sono il qubit $1$, il controllo, e le colonne il qubit $0$, il bersaglio.

::: previsione CNOT su due stati dell'equatore
Il controllo è in $\ket-$ e il bersaglio in $\ket-$. Dopo il CNOT dove sono?
( ) Fermi entrambi.
( ) Il controllo in $\ket-$, il bersaglio in $\ket+$.
(x) Il controllo in $\ket+$, il bersaglio in $\ket-$.
( ) Intrecciati.
>>> esito
Il CNOT cambia segno alla riga in cui il controllo vale $1$. Quella riga aveva già un segno meno, e ora ne ha due: il controllo diventa $\ket+$. Letta sugli stati $\ket+$ e $\ket-$, la tabella è quella di un CNOT in cui comanda il qubit $0$.
:::

::: laboratorio registro
{"vista":"rinculo","controllo":"+","bersaglio":"-","porta":"CNOT"}
---
Prova le quattro coppie con $\ket+$ e $\ket-$, e scrivi una tabella: chi cambia, e quando? Poi metti il bersaglio in $\ket0$ e il controllo in $\ket+$: perché nessuno dei due ha più uno stato suo? Infine scegli CZ e scambia i due stati fra loro.
:::

Con $\ket0$ e $\ket1$ il CNOT copia un bit dal controllo al bersaglio. Con $\ket+$ e $\ket-$ copia un segno dal bersaglio al controllo. Con un misto dei due, intreccia.

## Il formalismo {#formalismo}

Il punto di partenza è che $\ket+$ e $\ket-$ sono i punti fermi di $X$: $X\ket+=\ket+$ e $X\ket-=-\ket-$. Se il controllo vale $x$, il bersaglio in $\ket-$ riceve $x$ volte il segno meno:

$$\mathrm{CNOT}_{10}\,\ket x\ket-=(-1)^x\ket x\ket-.$$

Il segno è un numero, e un numero davanti a un prodotto si può attribuire all'uno o all'altro fattore. Conviene attribuirlo a $\ket x$: su una sovrapposizione $\alpha\ket0+\beta\ket1$ diventa $\alpha\ket0-\beta\ket1$, cioè una porta $Z$ sul controllo.

::: legge Rinculo di fase
Una porta $U$ è controllata da un qubit, e il bersaglio è in uno stato $\ket u$ con $U\ket u=e^{i\varphi}\ket u$. Allora il bersaglio resta in $\ket u$ e il controllo riceve la porta $P(\varphi)$: $\alpha\ket0+\beta\ket1$ diventa $\alpha\ket0+e^{i\varphi}\beta\ket1$.
:::

La legge ha una conseguenza sulle fasi comuni. Per una porta da sola $U$ e $e^{i\alpha}U$ sono indistinguibili. Controllate, differiscono per una porta $P(\alpha)$ sul controllo. Per questo $Z$ controllata e $R_z(180°)$ controllata sono porte diverse, anche se $Z$ e $R_z(180°)$ fanno [lo stesso giro](unit:porte-a-un-qubit-2).

**Rovesciare un CNOT.** $H$ trasforma $\ket0,\ket1$ in $\ket+,\ket-$ e viceversa. Mettendo una $H$ su ogni filo, prima e dopo, si guarda la porta dall'altra base.

::: lettura Quattro H e i ruoli si scambiano
{"w":430,"h":184,"items":[{"t":"line","p":[38,48,222,48],"c":"muted","w":1.8},{"t":"text","p":[24,53],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[38,122,222,122],"c":"muted","w":1.8},{"t":"text","p":[24,127],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[55.0,32,34,32],"c":"body","r":5},{"t":"rect","p":[55.0,32,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[72,54],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[55.0,106,34,32],"c":"body","r":5},{"t":"rect","p":[55.0,106,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[72,128],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[171.0,32,34,32],"c":"body","r":5},{"t":"rect","p":[171.0,32,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[188,54],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[171.0,106,34,32],"c":"body","r":5},{"t":"rect","p":[171.0,106,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[188,128],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[130,48,130,133],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[130,48,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[141.0,122.0],[140.8,124.1],[140.2,126.2],[139.1,128.1],[137.8,129.8],[136.1,131.1],[134.2,132.2],[132.1,132.8],[130.0,133.0],[127.9,132.8],[125.8,132.2],[123.9,131.1],[122.2,129.8],[120.9,128.1],[119.8,126.2],[119.2,124.1],[119.0,122.0],[119.2,119.9],[119.8,117.8],[120.9,115.9],[122.2,114.2],[123.9,112.9],[125.8,111.8],[127.9,111.2],[130.0,111.0],[132.1,111.2],[134.2,111.8],[136.1,112.9],[137.8,114.2],[139.1,115.9],[140.2,117.8],[140.8,119.9],[141.0,122.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[119,122,141,122],"c":"accent","w":2.2,"parte":"c"},{"t":"text","p":[252,92],"s":"=","size":26,"c":"ax"},{"t":"line","p":[298,48,404,48],"c":"muted","w":1.8},{"t":"text","p":[284,53],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[298,122,404,122],"c":"muted","w":1.8},{"t":"text","p":[284,127],"s":"0","size":14.5,"c":"muted"},{"t":"line","p":[351,122,351,37],"c":"force","w":2.2,"parte":"r"},{"t":"circle","p":[351,122,5],"c":"force","parte":"r"},{"t":"poly","pts":[[362.0,48.0],[361.8,50.1],[361.2,52.2],[360.1,54.1],[358.8,55.8],[357.1,57.1],[355.2,58.2],[353.1,58.8],[351.0,59.0],[348.9,58.8],[346.8,58.2],[344.9,57.1],[343.2,55.8],[341.9,54.1],[340.8,52.2],[340.2,50.1],[340.0,48.0],[340.2,45.9],[340.8,43.8],[341.9,41.9],[343.2,40.2],[344.9,38.9],[346.8,37.8],[348.9,37.2],[351.0,37.0],[353.1,37.2],[355.2,37.8],[357.1,38.9],[358.8,40.2],[360.1,41.9],[361.2,43.8],[361.8,45.9],[362.0,48.0]],"c":"force","w":2.2,"parte":"r"},{"t":"line","p":[340,48,362,48],"c":"force","w":2.2,"parte":"r"},{"t":"text","p":[130,168],"s":"comanda il qubit 1","size":14.5,"c":"accent","parte":"c"},{"t":"text","p":[351,168],"s":"comanda il qubit 0","size":14.5,"c":"force","parte":"r"}]}
---
$$\parte{h}{(H\otimes H)}\;\parte{c}{\mathrm{CNOT}_{10}}\;\parte{h}{(H\otimes H)}=\parte{r}{\mathrm{CNOT}_{01}}$$

[h] $H\otimes H$ : una $H$ per ogni qubit: si entra nella base $\ket+,\ket-$ e se ne esce
[c] $\mathrm{CNOT}_{10}$ : controllo $1$, bersaglio $0$
[r] $\mathrm{CNOT}_{01}$ : la stessa porta, vista dall'altra base: controllo $0$, bersaglio $1$
:::

**La porta simmetrica.** Mettendo le $H$ solo sul bersaglio si ottiene la $Z$ controllata, o **CZ**: $\mathrm{CZ}=(I\otimes H)\,\mathrm{CNOT}_{10}\,(I\otimes H)$. Cambia segno alla sola configurazione $\ket{11}$. In questa descrizione i due qubit hanno lo stesso ruolo, e la domanda «chi comanda» perde senso. Molte macchine eseguono proprio questa.

**Le matrici.** Il simbolo $A\otimes B$ mette $A$ sul qubit $1$, a sinistra, e $B$ sul qubit $0$. La matrice si ottiene sostituendo ogni numero $a_{jk}$ di $A$ con il blocco $a_{jk}B$, come nella stazione sui [prodotti tensoriali](unit:spazi-complessi-e-prodotto-tensoriale-3). Una porta $U$ controllata dal qubit $1$ ha due blocchi:

$$\begin{pmatrix}I&0\\0&U\end{pmatrix}.$$

In alto a sinistra il controllo vale $0$ e non succede nulla, in basso a destra vale $1$ e agisce $U$.

::: approfondimento Propagazione degli errori di segno
Il rovesciamento vale anche per gli errori. Se il controllo subisce un $X$ accidentale prima di un CNOT, l'errore passa al bersaglio, come ci si aspetta. Se il **bersaglio** subisce un $Z$ accidentale, l'errore passa al **controllo**: $\mathrm{CNOT}\,(I\otimes Z)=(Z\otimes Z)\,\mathrm{CNOT}$. Chi progetta circuiti che resistono agli errori deve seguire entrambe le direzioni.
:::

## Le dimostrazioni {#dimostrazione}

**Il CNOT scritto con le matrici di Pauli.** Sul qubit $1$ la combinazione $\tfrac12(I+Z_1)$ vale $1$ se il bit è $0$ e vale $0$ se è $1$; $\tfrac12(I-Z_1)$ fa il contrario. La porta lascia il bersaglio com'è nel primo caso, e applica $X_0$ nel secondo:

$$\mathrm{CNOT}_{10}=\tfrac12(I+Z_1)+\tfrac12(I-Z_1)X_0=\tfrac12\bigl(I+Z_1+X_0-Z_1X_0\bigr).$$

**Il rovesciamento.** Una $H$ prima e una dopo trasformano $Z$ in $X$ e $X$ in $Z$. Con una $H$ su ogni filo l'espressione diventa $\tfrac12\bigl(I+X_1+Z_0-X_1Z_0\bigr)$. È quella di prima con i nomi $1$ e $0$ scambiati, cioè $\mathrm{CNOT}_{01}$. $\square$

**La CZ è simmetrica.** Con le $H$ solo sul qubit $0$ si ha $\tfrac12\bigl(I+Z_1+Z_0-Z_1Z_0\bigr)$, che resta uguale scambiando i nomi. Su $\ket{11}$ vale $\tfrac12(1-1-1-1)=-1$, sulle altre configurazioni $+1$. $\square$

**Il rinculo.** La porta controllata porta $\alpha\ket0\ket u+\beta\ket1\ket u$ in $\alpha\ket0\ket u+\beta\ket1\,U\ket u$, cioè in $\bigl(\alpha\ket0+e^{i\varphi}\beta\ket1\bigr)\ket u$. Il fattore $\ket u$ si raccoglie, e lo stato resta un prodotto. $\square$

## Esempi svolti {#esempi}

::: esempio Identificazione di un CNOT con una interrogazione
Una scatola con due fili contiene un CNOT, oppure niente. La puoi usare una volta, e puoi misurare **soltanto il filo di controllo**. Come scopri che cosa contiene?

**La preparazione.** Controllo in $\ket+$, bersaglio in $\ket-$.

**Dopo la scatola.** Se è vuota il controllo è ancora in $\ket+$. Se c'è il CNOT è in $\ket-$.

**La lettura.** Una $H$ e una misura: $0$ per la scatola vuota, $1$ per il CNOT, con certezza. Il filo misurato è quello che la porta «lascia com'è».
:::

::: esempio Fase acquisita dal controllo di una porta $S$
Il controllo è in $\ket+$, il bersaglio in $\ket1$, la porta controllata è $S$. Dove finiscono i due qubit?

**Il punto fermo.** $S\ket1=i\ket1$: la fase è $90°$.

**Il rinculo.** Il controllo riceve $P(90°)$ e diventa $\tfrac1{\sqrt2}(\ket0+i\ket1)=\ket i$. Il bersaglio resta in $\ket1$.

**La lettura.** Il controllo è diventato una lancetta che segna la fase della porta. Leggere lancette di questo genere, una per ogni cifra della fase, è l'idea della **stima di fase**, uno degli algoritmi quantistici più usati.
:::

::: esempio Matrici di CNOT e CZ
Scrivi $\mathrm{CNOT}_{01}$ e $\mathrm{CZ}$ con le configurazioni in ordine $00,01,10,11$.

**Le configurazioni.** $\mathrm{CNOT}_{01}$ scambia $01$ e $11$; $\mathrm{CZ}$ lascia tutte ferme e cambia segno a $11$.

**Le matrici.** $\begin{pmatrix}1&0&0&0\\0&0&0&1\\0&0&1&0\\0&1&0&0\end{pmatrix}$ e $\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&1&0\\0&0&0&-1\end{pmatrix}$.

**La lettura.** La forma a due blocchi vale per il controllo a sinistra. Con il controllo a destra i numeri si sparpagliano, e la porta è altrettanto semplice.
:::

```python Il rovesciamento, controllato con le matrici
def tensore(a, b):
    n = len(b)
    return [[a[i // n][j // n] * b[i % n][j % n] for j in range(len(a) * n)] for i in range(len(a) * n)]

def per(*m):
    r = m[0]
    for b in m[1:]:
        r = [[sum(r[i][k] * b[k][j] for k in range(len(b))) for j in range(len(b))] for i in range(len(b))]
    return r

def cnot(c, b):
    # configurazione x: il qubit q è il bit di peso 2**q
    va = [x ^ (((x >> c) & 1) << b) for x in range(4)]
    return [[1 if va[x] == y else 0 for x in range(4)] for y in range(4)]

def uguali(a, b):
    return all(abs(u - v) < 1e-12 for r, s in zip(a, b) for u, v in zip(r, s))

s = 0.5 ** 0.5
I, H = [[1, 0], [0, 1]], [[s, s], [s, -s]]
HH, IH, HI = tensore(H, H), tensore(I, H), tensore(H, I)
print("quattro H rovesciano il CNOT:", uguali(per(HH, cnot(1, 0), HH), cnot(0, 1)))
cz = per(IH, cnot(1, 0), IH)
print("diagonale della CZ:", [round(cz[k][k]) for k in range(4)])
print("CZ uguale dai due lati:", uguali(cz, per(HI, cnot(0, 1), HI)))
>>> uscita
quattro H rovesciano il CNOT: True
diagonale della CZ: [1, 1, 1, -1]
CZ uguale dai due lati: True
```

L'ultima riga dice che la CZ ottenuta con le $H$ sul qubit $0$ e quella ottenuta con le $H$ sul qubit $1$ sono la stessa matrice.

## Gli errori tipici {#errori}

::: errore Invariabilità del controllo
Vale per $\ket0$ e $\ket1$. Un controllo in $\ket+$ con un bersaglio in $\ket0$ perde del tutto il suo stato, perché i due qubit si intrecciano. Con un bersaglio in $\ket-$ passa allo stato opposto.
:::

::: errore Fase globale di una porta controllata
Sostituire $Z$ con $R_z(180°)$ in un circuito è lecito finché la porta agisce da sola. Sotto un controllo la sostituzione aggiunge una $S^\dagger$ sul filo di controllo, e il risultato cambia.
:::

::: errore Ordine dei fattori nel prodotto tensoriale
$H\otimes I$ agisce sul qubit $1$, quello scritto a sinistra. Alcuni programmi stampano le matrici con lo stesso ordine e disegnano il qubit $0$ in alto: prima di confrontare due matrici conviene provare entrambe su $\ket{01}$.
:::

## Esercizi {#esercizi}

::: esercizio CNOT nella base di Hadamard [base]
Completa la tabella del CNOT con controllo $1$ e bersaglio $0$ per le partenze $\ket{+}\ket{+}$, $\ket{+}\ket{-}$, $\ket{-}\ket{+}$, $\ket{-}\ket{-}$.
>>> soluzione
**Bersaglio in più.** $X\ket+=\ket+$: nessun segno, nulla cambia. $\ket+\ket+$ e $\ket-\ket+$ restano fermi.
---
**Bersaglio in meno.** Il controllo riceve $Z$, che scambia $\ket+$ e $\ket-$: $\ket+\ket-\to\ket-\ket-$ e $\ket-\ket-\to\ket+\ket-$.
:::

::: esercizio Porta $T$ controllata [base]
Il controllo è in $\ket+$, il bersaglio in $\ket1$, e si esegue una $T$ controllata otto volte. In quale stato è il controllo dopo quattro volte? E dopo otto?
>>> soluzione
**Ogni volta.** $T\ket1=e^{i\pi/4}\ket1$: il controllo gira di $45°$ attorno a $z$.
---
**Dopo quattro e otto.** $180°$: $\ket-$. Dopo otto ha fatto un giro intero ed è di nuovo in $\ket+$.
:::

::: esercizio CNOT da CZ e Hadamard [medio]
La tua macchina esegue $H$ e $\mathrm{CZ}$. Scrivi $\mathrm{CNOT}_{10}$ e $\mathrm{CNOT}_{01}$. Poi scrivi lo scambio dei due qubit con sole $H$ e $\mathrm{CZ}$: quante porte servono, cancellando le $H$ che si annullano?
>>> soluzione
**I due CNOT.** $H$ sul bersaglio, $\mathrm{CZ}$, $H$ sul bersaglio.
---
**Lo scambio.** $\mathrm{CNOT}_{10}\,\mathrm{CNOT}_{01}\,\mathrm{CNOT}_{10}$ diventa: $H_0\,\mathrm{CZ}\,H_0\;\,H_1\,\mathrm{CZ}\,H_1\;\,H_0\,\mathrm{CZ}\,H_0$. Nessuna coppia di $H$ uguali è vicina sullo stesso filo.
---
**Il conto.** Tre $\mathrm{CZ}$ e sei $H$: nove porte. Le due $H$ in mezzo a due $\mathrm{CZ}$, una per filo, si eseguono insieme.
:::

::: esercizio Rinculo di fase su due controlli [medio]
Due qubit di controllo sono in $\ket+\ket+$, e un bersaglio comune è in $\ket-$. Si esegue un CNOT dal primo al bersaglio e uno dal secondo al bersaglio. In quale stato sono i due controlli? E con una Toffoli al posto dei due CNOT, sono ancora indipendenti?
>>> soluzione
**Due CNOT.** Ogni controllo riceve la sua $Z$: $\ket-\ket-$. Il segno complessivo è $(-1)^{x+y}$, prodotto di due segni.
---
**Una Toffoli.** Il segno è $(-1)^{xy}$, cioè meno soltanto per $\ket{11}$: sui due controlli agisce una $\mathrm{CZ}$.
---
**Il legame.** $\tfrac12(\ket{00}+\ket{01}+\ket{10}-\ket{11})$ ha righe $(1,1)$ e $(1,-1)$, che non sono in proporzione. I due controlli sono intrecciati, senza essersi mai incontrati.
:::

::: esercizio Fase globale trasferita al controllo [avanzato]
Dimostra che la porta $e^{i\alpha}U$ controllata è uguale a $U$ controllata seguita da $P(\alpha)$ sul controllo. Usa il risultato per scrivere $Z$ controllata con $R_z(180°)$ controllata e una porta sul controllo.
>>> soluzione
**Sulle due metà.** Se il controllo vale $0$ entrambe non fanno nulla. Se vale $1$ la prima applica $e^{i\alpha}U$, la seconda applica $U$ e poi moltiplica per $e^{i\alpha}$. Coincidono su entrambe, e quindi ovunque.
---
**Il caso di Z.** $Z=iR_z(180°)$, quindi $\alpha=90°$: $\mathrm{CZ}$ è $R_z(180°)$ controllata seguita da $P(90°)=S$ sul controllo.
:::

## Hai capito? {#domande}

::: domanda Scelta dello stato del bersaglio
Vuoi che una porta $X$ controllata cambi il controllo e lasci il bersaglio com'è. In quale stato prepari il bersaglio?
( ) $\ket1$. | Il bersaglio passerebbe a $\ket0$ quando il controllo è a $1$.
( ) $\ket+$. | $X\ket+=\ket+$ senza segno: non torna indietro nulla.
(x) $\ket-$. | $X\ket-=-\ket-$: il segno passa al controllo.
:::

::: domanda Controllo in uno stato di base
Il controllo è in $\ket1$ e il bersaglio in $\ket-$. Dopo il CNOT quale misura sui due qubit rivela che la porta ha agito?
( ) Una misura del controllo. | Il controllo è ancora in $\ket1$.
( ) Una misura del bersaglio dopo una $H$. | Il bersaglio è ancora in $\ket-$.
(x) Nessuna. | Lo stato è $-\ket1\ket-$, e un segno comune è invisibile.
:::

::: domanda Simmetria della porta CZ
Perché nel disegno della CZ si mettono spesso due pallini uguali, uno per filo?
( ) Perché la CZ usa due controlli e un bersaglio nascosto. | Agisce su due qubit soltanto.
(x) Perché scambiando i due qubit la porta resta la stessa. | Cambia segno a $\ket{11}$, che è uguale letto dai due lati.
( ) Perché entrambi i qubit restano sempre fermi. | Su $\ket+\ket+$ la porta crea un intreccio.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Se il bersaglio è un punto fermo della porta, la fase che riceve compare sul controllo.
- Sugli stati $\ket+$ e $\ket-$ il CNOT ha i ruoli scambiati: quattro $H$ lo rovesciano.
- La CZ cambia segno a $\ket{11}$ ed è simmetrica; una $H$ prima e una dopo sul bersaglio la trasformano in CNOT.
- La fase comune di una porta diventa visibile quando la porta è controllata.
:::

**Prima di questa lezione**: [La porta CNOT](unit:porte-a-piu-qubit-1); [Porte come rotazioni della sfera](unit:porte-a-un-qubit-2); [Fattorizzazione e decomposizione di Schmidt](unit:spazi-complessi-e-prodotto-tensoriale-3).

**Dopo questa lezione**: [Calcolo reversibile e qubit di servizio](unit:porte-a-piu-qubit-3).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 1.4 e 2.2; R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, «Quantum algorithms revisited», 1998.
