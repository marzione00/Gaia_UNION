---
unit: sistemi-composti-ed-entanglement-1
titolo: Stati di due qubit
sottotitolo: Una tabella che dice tutto della coppia
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stato di una coppia e stato delle parti
Ada e Bruno hanno un qubit ciascuno. Un amico fidato scrive su un foglio lo stato della coppia, completo: quattro numeri, nessun dubbio. Ada chiede: «E il mio, da solo, in che stato è?». L'amico guarda il foglio a lungo e risponde: «Nessuno». Che cosa può voler dire conoscere tutto di una coppia e nulla delle sue parti?
:::

Con gli oggetti di ogni giorno è impossibile: sapere tutto di una coppia di guanti significa sapere tutto del destro e del sinistro. Erwin Schrödinger, nel $1935$, scrisse che questa è la caratteristica che separa la meccanica quantistica da ogni idea precedente, e le diede un nome: intreccio, *entanglement*.

## L'idea in parole {#idea}

::: idea Un calendario di appuntamenti
Pensa a una tabella con le mattine di Ada nelle righe e quelle di Bruno nelle colonne: ogni casella dice quanto è probabile che lei faccia una cosa e lui un'altra. Se i due vivono ognuno per conto proprio, la tabella si riempie moltiplicando le abitudini dell'una per quelle dell'altro, e tutte le righe si somigliano. Se si sono messi d'accordo, le caselle seguono un disegno che nessuna moltiplicazione produce.
:::

Per due qubit la tabella contiene ampiezze, con segno e fase. È sempre due per due, è sempre completa, e a volte si scompone, a volte no.

L'analogia ha due limiti.

- Nel calendario ognuno ha comunque un'abitudine sua, che si ricava sommando le caselle. Per un qubit intrecciato quella somma dà probabilità, e nessuno stato $\alpha\ket0+\beta\ket1$ la riproduce per tutte le misure.
- Un accordo si prende parlando. Qui il legame sta nello stato, e resta anche quando i due sono lontani e zitti.

## L'esperimento guidato {#esperimento}

La tabella ha le cifre del qubit $1$, a sinistra nel ket, sulle righe, e quelle del qubit $0$ sulle colonne. Con quattro ampiezze uguali i due qubit sono indipendenti: ognuno è in $\ket+$.

::: previsione Segno relativo e separabilità
Si cambia soltanto il segno dell'ultima ampiezza, quella di $\ket{11}$. Le quattro probabilità restano $25\%$. Che cosa diventa la coppia?
( ) Resta un prodotto: le probabilità sono uguali.
( ) Un prodotto di $\ket+$ e $\ket-$.
(x) Una coppia intrecciata al massimo.
( ) Uno stato impossibile.
>>> esito
Le due righe sono ora $(1,1)$ e $(1,-1)$: puntano in direzioni perpendicolari. Se fosse un prodotto sarebbero proporzionali. $\ket+\ket-$ avrebbe invece due segni meno, nelle caselle $01$ e $11$.
:::

::: laboratorio coppie
{"vista":"tabella","ampiezze":[1,1,1,1]}
---
Cambia un segno, poi un altro: quanti segni meno rendono intrecciata la tabella, e quanti no? Poi costruisci uno stato in cui il qubit $1$ dà sempre $0$. È un prodotto?
:::

Con un numero dispari di segni meno le righe sono perpendicolari, con un numero pari sono proporzionali. Le due sfere a destra raccontano ciò che ogni qubit sa da solo: una freccia piena, oppure una freccia accorciata fino a sparire.

## Il formalismo {#formalismo}

::: definizione Stato di due qubit
Lo stato di una coppia è

$$\ket\Psi=a\ket{00}+b\ket{01}+c\ket{10}+d\ket{11},\qquad |a|^2+|b|^2+|c|^2+|d|^2=1.$$

Le due cifre del ket sono il qubit $1$ e il qubit $0$, da sinistra.
:::

::: lettura Le ampiezze piegate in tabella
{"w":430,"h":200,"items":[{"t":"rect","p":[150,60,62,62],"c":"force","vuoto":true,"r":4},{"t":"text","p":[181.0,97.0],"s":"a","size":17,"c":"ax","i":true},{"t":"rect","p":[212,60,62,62],"c":"force","vuoto":true,"r":4},{"t":"text","p":[243.0,97.0],"s":"b","size":17,"c":"ax","i":true},{"t":"rect","p":[150,122,62,62],"c":"force","vuoto":true,"r":4},{"t":"text","p":[181.0,159.0],"s":"c","size":17,"c":"ax","i":true},{"t":"rect","p":[212,122,62,62],"c":"force","vuoto":true,"r":4},{"t":"text","p":[243.0,159.0],"s":"d","size":17,"c":"ax","i":true},{"t":"text","p":[212,24],"s":"qubit 0, a destra","size":15,"c":"accent","parte":"d"},{"t":"text","p":[181.0,50],"s":"0","size":16,"c":"accent","parte":"d"},{"t":"text","p":[243.0,50],"s":"1","size":16,"c":"accent","parte":"d"},{"t":"text","p":[74,116],"s":"qubit 1,","size":15,"c":"force2","parte":"s"},{"t":"text","p":[74,136],"s":"a sinistra","size":15,"c":"force2","parte":"s"},{"t":"text","p":[134,97.0],"s":"0","size":16,"c":"force2","parte":"s"},{"t":"text","p":[134,159.0],"s":"1","size":16,"c":"force2","parte":"s"},{"t":"line","p":[146,56,278,56],"c":"force2","w":2.6,"parte":"r"},{"t":"line","p":[278,56,278,126],"c":"force2","w":2.6,"parte":"r"},{"t":"line","p":[278,126,146,126],"c":"force2","w":2.6,"parte":"r"},{"t":"line","p":[146,126,146,56],"c":"force2","w":2.6,"parte":"r"},{"t":"arrow","p":[284,91.0,320,91.0],"c":"force2","w":2.2,"parte":"r"},{"t":"text","p":[326,87.0],"s":"qubit 1","size":14.5,"c":"force2","a":"start","parte":"r"},{"t":"text","p":[326,105.0],"s":"dà 0","size":14.5,"c":"force2","a":"start","parte":"r"}]}
---
$$C=\begin{pmatrix}\parte{r}{a}&\parte{r}{b}\\c&d\end{pmatrix},\qquad P(\text{qubit 1 dà 0})=\parte{r}{|a|^2+|b|^2}$$

[s] righe : la cifra del qubit $1$
[d] colonne : la cifra del qubit $0$
[r] prima riga : ciò che resta, dopo aver riscalato, se il qubit $1$ dà $0$: lo stato del qubit $0$ in quel caso
:::

**Stati prodotto.** Se il qubit $1$ è in $\alpha\ket0+\beta\ket1$ e il qubit $0$ in $\gamma\ket0+\delta\ket1$, la tabella è fatta di prodotti:

$$\begin{pmatrix}\alpha\gamma&\alpha\delta\\\beta\gamma&\beta\delta\end{pmatrix}.$$

Ogni riga è un multiplo di $(\gamma,\delta)$. Misurare un qubit, allora, lascia l'altro com'era.

::: definizione Entanglement
Uno stato che si può scrivere come prodotto si dice **separabile**. Tutti gli altri sono **intrecciati**.
:::

Quanti sono gli uni e gli altri? Uno stato di un qubit ha due numeri liberi, i due angoli della sfera, quindi una coppia separabile ne ha quattro. Uno stato qualunque della coppia ne ha sei: otto parti reali e immaginarie, meno la lunghezza e la fase comune. I prodotti sono una superficie sottile in uno spazio più grande, e una tabella scelta a caso è quasi sempre intrecciata.

**Come nasce un legame.** Le porte su un qubit solo mandano prodotti in prodotti. Ne serve una che tocchi entrambi:

$$\ket{00}\ \xrightarrow{\ H_1\ }\ \tfrac{\ket{00}+\ket{10}}{\sqrt2}\ \xrightarrow{\ C_{10}\ }\ \tfrac{\ket{00}+\ket{11}}{\sqrt2}.$$

::: laboratorio circuiti
{"qubit":2,"porte":"H 1; CNOT 1 0","esempi":false}
---
Avanza una porta alla volta e guarda le sfere dei due qubit: dopo quale porta le frecce spariscono? Poi aggiungi una $Z$ sul qubit $1$ e una $X$ sul qubit $0$: le quattro probabilità cambiano? Le frecce tornano?
:::

Partendo dai quattro stati $\ket{00},\ket{01},\ket{10},\ket{11}$ lo stesso circuito produce i quattro **stati di Bell**, $\tfrac{\ket{00}\pm\ket{11}}{\sqrt2}$ e $\tfrac{\ket{01}\pm\ket{10}}{\sqrt2}$: una base della coppia fatta solo di stati intrecciati.

::: approfondimento Articolo di Einstein, Podolsky e Rosen
Nel maggio del $1935$ Albert Einstein, Boris Podolsky e Nathan Rosen pubblicarono un esempio di due particelle con questa proprietà, per sostenere che la meccanica quantistica fosse incompleta: se misurando la prima si può prevedere con certezza la seconda, lontana, la seconda doveva avere già un valore, e la teoria lo ignorava. Schrödinger rispose pochi mesi dopo coniando la parola. Per trent'anni sembrò una discussione filosofica. Nell'ultima lezione di questa stazione diventerà un esperimento, con un punteggio.
:::

## Le dimostrazioni {#dimostrazione}

**La coppia di Bell è priva di fattori.** Se $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ fosse un prodotto, avremmo $\alpha\delta=0$ e $\beta\gamma=0$, ma anche $\alpha\gamma\ne0$ e $\beta\delta\ne0$. Le ultime due dicono che nessuno dei quattro numeri è zero, le prime due che almeno uno lo è. $\square$

**Nessuno stato proprio.** Nella coppia di Bell supponiamo che il qubit $1$, da solo, si comporti come uno stato $\ket\chi$. Misurandolo nella base che contiene $\ket\chi$ darebbe quella risposta con certezza. Ma in qualunque base $\ket e,\ket f$ le due risposte sono alla pari: se $\ket e=\alpha\ket0+\beta\ket1$, la parte della coppia che risponde $\ket e$ è $\tfrac1{\sqrt2}(\bar\alpha\ket0+\bar\beta\ket1)$, di quadrato $\tfrac12$. Quindi $\ket\chi$ manca. $\square$

**Porte locali e prodotti.** $(U\otimes V)(\ket\chi\ket\phi)=(U\ket\chi)(V\ket\phi)$: un prodotto resta un prodotto. E poiché $U$ e $V$ si possono invertire, uno stato intrecciato resta intrecciato. $\square$

## Esempi svolti {#esempi}

::: esempio Prodotto tensoriale e fattorizzazione
Il qubit $1$ è in $0{,}6\ket0+0{,}8\ket1$, il qubit $0$ in $\tfrac{\ket0-\ket1}{\sqrt2}$. Scrivi la tabella. Quanto è probabile che le due cifre siano uguali?

**La tabella.** $\tfrac1{\sqrt2}\begin{pmatrix}0{,}6&-0{,}6\\0{,}8&-0{,}8\end{pmatrix}$. La seconda riga è la prima moltiplicata per $\tfrac43$.

**Cifre uguali.** $\tfrac{0{,}36}2+\tfrac{0{,}64}2=0{,}5$.

**La lettura.** Tornando indietro: la direzione di una riga dà il qubit $0$, le lunghezze delle due righe, $0{,}6$ e $0{,}8$, il qubit $1$.
:::

::: esempio Misura locale su una coppia intrecciata
La coppia è $\tfrac{\ket{01}+\ket{10}}{\sqrt2}$ e Ada ha il qubit $1$. Che cosa ottiene misurando nella base $\ket0,\ket1$? E nella base $\ket+,\ket-$? Che cosa può dire di Bruno nei due casi?

**Prima base.** $0$ o $1$ alla pari. Se le esce $0$, Bruno ha $\ket1$, e viceversa.

**Seconda base.** Lo stato si riscrive $\tfrac{\ket{++}-\ket{--}}{\sqrt2}$: ancora alla pari, e se le esce $+$ anche Bruno ha $\ket+$.

**La lettura.** Da sola Ada vede sempre una moneta. Il disegno sta nel confronto fra i due elenchi: opposti nella prima base, uguali nella seconda.
:::

::: esempio Memoria per uno stato di $50$ qubit
Quanta memoria serve per scrivere uno stato qualunque di $50$ qubit, a $16$ byte per ampiezza? E per uno stato prodotto?

**Qualunque.** $2^{50}\cdot16\approx 1{,}8\cdot10^{16}$ byte: diciotto milioni di miliardi, la memoria di centinaia di migliaia di calcolatori.

**Prodotto.** Due ampiezze per qubit: $50\cdot2\cdot16=1600$ byte.

**La lettura.** Tutta la differenza fra un calcolatore quantistico e uno ordinario passa dall'intreccio. Un circuito che ne crea poco si simula facilmente su un portatile.
:::

```python La tabella di una coppia
from math import sqrt

def prodotto(q1, q0):
    return [[x * y for y in q0] for x in q1]

def porta_h(t):
    # H sul qubit 1: combina le righe
    return [[(a + s * b) / sqrt(2) for a, b in zip(*t)] for s in (1, -1)]

def controllata(t):
    # se il qubit 1 vale 1, scambia le due colonne
    return [t[0], t[1][::-1]]

def mostra(nome, t):
    det = t[0][0] * t[1][1] - t[0][1] * t[1][0]
    print(f"{nome:12}", [[round(v, 2) + 0.0 for v in r] for r in t], "intrecciata" if abs(det) > 1e-9 else "separabile")

s = 1 / sqrt(2)
t = prodotto((1, 0), (1, 0))
mostra("partenza", t)
t = porta_h(t)
mostra("dopo H", t)
t = controllata(t)
mostra("dopo C", t)
mostra("un prodotto", prodotto((0.6, 0.8), (s, -s)))
>>> uscita
partenza     [[1.0, 0.0], [0.0, 0.0]] separabile
dopo H       [[0.71, 0.0], [0.71, 0.0]] separabile
dopo C       [[0.71, 0.0], [0.0, 0.71]] intrecciata
un prodotto  [[0.42, -0.42], [0.57, -0.57]] separabile
```

Le porte sono operazioni sulle righe e sulle colonne. Il controllo finale, il determinante, è l'argomento della prossima lezione.

## Gli errori tipici {#errori}

::: errore Intreccio confuso con correlazione
Due buste con dentro lo stesso biglietto sono correlate e del tutto ordinarie. L'intreccio dà correlazioni in **ogni** base, più forti di quelle che due buste possono avere. La terza lezione misura la differenza.
:::

::: errore Indipendenza dedotta dalle sole probabilità
Con segni diversi le stesse probabilità possono venire da un prodotto o da una coppia intrecciata al massimo. Per saperlo servono le ampiezze, oppure misure in più basi.
:::

::: errore Scambio fra righe e colonne
Il qubit $1$ sta a sinistra nel ket e sulle righe. Con la numerazione opposta la tabella diventa la sua trasposta: l'essere separabile resta, mentre $\ket{01}$ e $\ket{10}$ si scambiano. Prima di copiare un conto conviene controllare la convenzione su $\ket{01}$.
:::

## Esercizi {#esercizi}

::: esercizio Tabelle delle ampiezze [base]
Scrivi le tabelle di $\ket1\ket+$, di $\ket+\ket1$ e di $\tfrac{\ket{00}-\ket{11}}{\sqrt2}$. Quali sono separabili?
>>> soluzione
**Le tabelle.** $\tfrac1{\sqrt2}\begin{pmatrix}0&0\\1&1\end{pmatrix}$, $\tfrac1{\sqrt2}\begin{pmatrix}0&1\\0&1\end{pmatrix}$, $\tfrac1{\sqrt2}\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.
---
**Separabili** le prime due. Nella terza le righe sono perpendicolari.
:::

::: esercizio Probabilità marginali [base]
Lo stato è $0{,}5\ket{00}+0{,}1\ket{01}+0{,}7\ket{10}+0{,}5\ket{11}$. Verifica che è normalizzato. Con quale probabilità il qubit $1$ dà $1$? E il qubit $0$ dà $0$?
>>> soluzione
**La somma.** $0{,}25+0{,}01+0{,}49+0{,}25=1$.
---
**Il qubit $1$.** Seconda riga: $0{,}49+0{,}25=0{,}74$.
---
**Il qubit $0$.** Prima colonna: $0{,}25+0{,}49=0{,}74$.
:::

::: esercizio Inversione del circuito di Bell [medio]
Quale circuito porta $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ in $\ket{00}$? Che cosa dà, applicato agli altri tre stati di Bell? A che cosa può servire?
>>> soluzione
**Il circuito.** Le stesse porte nell'ordine opposto: prima $C_{10}$, poi $H_1$, perché ognuna è l'inversa di se stessa.
---
**Gli altri.** $\tfrac{\ket{00}-\ket{11}}{\sqrt2}\to\ket{10}$, $\tfrac{\ket{01}+\ket{10}}{\sqrt2}\to\ket{01}$, $\tfrac{\ket{01}-\ket{10}}{\sqrt2}\to\ket{11}$.
---
**L'uso.** Seguito dalla misura consueta, è una misura nella base di Bell. Due bit distinguono i quattro stati: è il cuore del [teletrasporto](unit:teletrasporto-e-codifica-superdensa-2) e della [codifica superdensa](unit:teletrasporto-e-codifica-superdensa-1).
:::

::: esercizio Codifica densa di due bit [medio]
Ada e Bruno condividono $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. Ada applica al suo qubit una fra $I$, $Z$, $X$, $ZX$. Quale stato produce ciascuna? Se poi manda il suo qubit a Bruno, quanti bit gli comunica?
>>> soluzione
**Gli stati.** $I$: $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. $Z$: $\tfrac{\ket{00}-\ket{11}}{\sqrt2}$. $X$: $\tfrac{\ket{10}+\ket{01}}{\sqrt2}$. $ZX$: $\tfrac{-\ket{10}+\ket{01}}{\sqrt2}$.
---
**I bit.** I quattro stati sono perpendicolari, e Bruno, con entrambi i qubit in mano, li distingue senza errori: due bit.
---
**Il conto è onesto**: i qubit usati sono due, ma uno era già da Bruno prima che Ada scegliesse il messaggio.
:::

::: esercizio Parametri di uno stato di $n$ qubit [avanzato]
Quanti numeri reali liberi ha uno stato di $n$ qubit? E uno stato prodotto? Confrontali per $n=3$ e $n=10$. Lo stato $\tfrac{\ket{000}+\ket{111}}{\sqrt2}$ resta intrecciato se si misura il qubit $0$ nella base $\ket0,\ket1$? E nella base $\ket+,\ket-$?
>>> soluzione
**I numeri.** $2\cdot2^n-2$ contro $2n$: $14$ contro $6$, e $2046$ contro $20$.
---
**Prima base.** Resta $\ket{00}$ oppure $\ket{11}$ per gli altri due: separabile.
---
**Seconda base.** Con $\ket0=\tfrac{\ket++\ket-}{\sqrt2}$ e $\ket1=\tfrac{\ket+-\ket-}{\sqrt2}$, la risposta $\pm$ lascia $\tfrac{\ket{00}\pm\ket{11}}{\sqrt2}$: intrecciato al massimo. Il modo in cui si interroga il terzo decide il destino degli altri due.
:::

## Hai capito? {#domande}

::: domanda Riconoscimento di uno stato separabile
Quale di questi stati, a meno della normalizzazione, è separabile?
(x) $\ket{00}+2\ket{01}+3\ket{10}+6\ket{11}$ | La seconda riga è tre volte la prima.
( ) $\ket{00}+\ket{01}+\ket{10}$ | Le righe sono $(1,1)$ e $(1,0)$.
( ) $\ket{01}+\ket{10}$ | Le righe sono $(0,1)$ e $(1,0)$.
:::

::: domanda Operazioni locali e intreccio
Ada e Bruno, lontani, partono da un prodotto e applicano ciascuno le porte che vogliono al proprio qubit. Possono ottenere una coppia intrecciata?
( ) Sì, se entrambi applicano $H$. | Ottengono $\ket+\ket+$, un prodotto.
( ) Sì, scegliendo le porte giuste per telefono. | Coordinarsi cambia quale prodotto ottengono.
(x) No: serve una porta che tocchi entrambi i qubit. | $U\otimes V$ manda prodotti in prodotti.
:::

::: domanda Informazione di una coppia nota
Sul foglio c'è $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. Che cosa può prevedere Ada con certezza?
(x) Che nella base $\ket0,\ket1$ la sua risposta sarà uguale a quella di Bruno. | È una certezza che riguarda la coppia.
( ) Nulla. | Il confronto fra le due risposte è prevedibile.
( ) La propria risposta, scegliendo la base adatta. | In ogni base è una moneta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lo stato di due qubit è una tabella due per due di ampiezze.
- Se le righe sono proporzionali lo stato è un prodotto, e ogni qubit ha il suo.
- Altrimenti è intrecciato: la coppia ha uno stato, i singoli no.
- Le porte locali non possono creare né distruggere l'intreccio; una porta controllata sì.
- Descrivere $n$ qubit intrecciati costa $2^n$ ampiezze, un prodotto ne costa $2n$.
:::

**Prima di questa lezione**: [La porta di misura](unit:misura-e-regola-di-born-1); [Fattorizzazione e decomposizione di Schmidt](unit:spazi-complessi-e-prodotto-tensoriale-3).

**Dopo questa lezione**: [Stati separabili e stati intrecciati](unit:sistemi-composti-ed-entanglement-2); [Codifica superdensa](unit:teletrasporto-e-codifica-superdensa-1), il primo uso dei quattro stati di Bell.

**Per approfondire**: N. D. Mermin, *Quantum Computer Science: An Introduction*, capitolo 1; A. Einstein, B. Podolsky, N. Rosen, «Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?», 1935; E. Schrödinger, «Discussion of Probability Relations between Separated Systems», 1935.
