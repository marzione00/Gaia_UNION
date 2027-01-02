---
unit: matrici-densita-e-canali-1
titolo: Stati misti e matrice densità
sottotitolo: Miscele e sovrapposizioni danno le stesse risposte a una domanda e risposte diverse a un'altra
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Sorgenti con le stesse statistiche
Tre scatole emettono qubit. La prima lancia una moneta e manda $\ket0$ oppure $\ket1$. La seconda lancia una moneta e manda $\ket+$ oppure $\ket-$. La terza manda sempre $\ket+$. Chiedi a ogni qubit «zero o uno?»: tutte e tre rispondono a metà. Le scatole sono uguali?
:::

La terza si smaschera cambiando domanda: con la misura lungo $\ket+,\ket-$ risponde sempre $\ket+$, mentre la prima continua a rispondere a caso. La seconda sembra una via di mezzo fra le due, e qui arriva la sorpresa: **nessuna** misura, per quanto ripetuta, la distingue dalla prima.

Finora uno stato era un vettore. Per dire che cosa esce dalla prima scatola un vettore è troppo e troppo poco: serve un oggetto che contenga ciò che si sa e lasci fuori la storia che nessuno potrà mai verificare.

## L'idea in parole {#idea}

::: idea Due luci bianche
Una lampada mescola tutti i colori dell'arcobaleno, uno schermo soltanto rosso, verde e blu. L'occhio vede lo stesso bianco. Le ricette sono diverse, l'effetto è uno, perché l'occhio fa della luce soltanto tre domande.
:::

Un qubit si comporta così. Ogni misura possibile dipende da tre numeri soltanto, le medie di $X$, $Y$ e $Z$. Due preparazioni che danno gli stessi tre numeri sono, per chiunque le riceva, la stessa cosa.

L'analogia ha due limiti.

- Un prisma separa i due bianchi: la differenza c'è, ed è l'occhio che la ignora. Per le due scatole il prisma non esiste.
- Il bianco è un colore come gli altri. Il punto in cui cadono le due scatole è invece il più povero di tutti, quello in cui ogni domanda riceve una risposta a caso.

## L'esperimento guidato {#esperimento}

Nel laboratorio una ricetta ha due stati, ciascuno con il suo angolo dalla verticale, e la frequenza con cui arriva il primo. Il punto verde è la miscela.

::: previsione Miscela di due stati non ortogonali
Il primo stato è $\ket0$, il secondo $\ket+$, e arrivano alla pari. Quanto dista il punto dal centro, se il raggio vale $1$?
( ) $0$
( ) $0{,}5$
(x) $0{,}71$
( ) $1$
>>> esito
Il punto è a metà del segmento fra $(0,1)$ e $(1,0)$, cioè in $(0{,}5;0{,}5)$. La distanza dal centro è $\sqrt{0{,}5}\approx0{,}71$. Una misura lungo quella direzione dà la risposta più probabile l'$85\%$ delle volte.
:::

::: laboratorio miscele
{"vista":"ricetta","primo":0,"secondo":180,"peso":0.5,"scelte":[{"nome":"0 oppure 1","primo":0,"secondo":180,"peso":0.5},{"nome":"+ oppure −","primo":90,"secondo":270,"peso":0.5},{"nome":"0 oppure +","primo":0,"secondo":90,"peso":0.5}]}
---
Confronta le prime due ricette: la matrice cambia? Poi parti da $\ket0$ e $\ket1$, porta la quota del primo al $75\%$ e cerca un'altra ricetta, alla pari, che cada nello stesso punto. Quali angoli servono?
:::

Gli angoli sono $60°$ e $300°$: due stati alla stessa altezza, uno a destra e uno a sinistra, si compensano in orizzontale. Ogni corda che passa per il punto è una ricetta, e ce ne sono infinite.

## Il formalismo {#formalismo}

La probabilità di leggere $\ket m$ dallo stato $\ket\psi$ è $|\braket m\psi|^2=\braket m\psi\braket\psi m$. Se lo stato è $\ket{\psi_i}$ con probabilità $p_i$, si fa la media:

$$P(m)=\sum_ip_i\braket m{\psi_i}\braket{\psi_i}m=\bra m\Bigl(\sum_ip_i\ket{\psi_i}\bra{\psi_i}\Bigr)\ket m.$$

La ricetta entra soltanto attraverso la parentesi.

::: definizione Matrice densità
La **matrice densità** di una ricetta è

$$\rho=\sum_ip_i\,\ket{\psi_i}\bra{\psi_i}.$$

Uno stato **puro** ha un solo termine. Gli altri si chiamano **miscele**.
:::

$\ket\psi\bra\psi$ è la tabella dei prodotti fra le ampiezze. Per le prime due scatole e per la terza si ha

$$\rho_{1,2}=\frac12\begin{pmatrix}1&0\\0&1\end{pmatrix},\qquad\rho_3=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}.$$

Sulla diagonale ci sono le probabilità di $0$ e di $1$, uguali in tutti i casi. Fuori dalla diagonale sta l'**accordo** fra i due termini, che i libri chiamano *coerenza*: è ciò che distingue una sovrapposizione da una moneta.

::: lettura Due ricette, un punto
{"w":432,"h":256,"items":[{"t":"poly","pts":[[226.0,126.0],[225.5,135.6],[224.0,145.1],[221.5,154.4],[218.0,163.4],[213.7,172.0],[208.4,180.1],[202.4,187.6],[195.6,194.4],[188.1,200.4],[180.0,205.7],[171.4,210.0],[162.4,213.5],[153.1,216.0],[143.6,217.5],[134.0,218.0],[124.4,217.5],[114.9,216.0],[105.6,213.5],[96.6,210.0],[88.0,205.7],[79.9,200.4],[72.4,194.4],[65.6,187.6],[59.6,180.1],[54.3,172.0],[50.0,163.4],[46.5,154.4],[44.0,145.1],[42.5,135.6],[42.0,126.0],[42.5,116.4],[44.0,106.9],[46.5,97.6],[50.0,88.6],[54.3,80.0],[59.6,71.9],[65.6,64.4],[72.4,57.6],[79.9,51.6],[88.0,46.3],[96.6,42.0],[105.6,38.5],[114.9,36.0],[124.4,34.5],[134.0,34.0],[143.6,34.5],[153.1,36.0],[162.4,38.5],[171.4,42.0],[180.0,46.3],[188.1,51.6],[195.6,57.6],[202.4,64.4],[208.4,71.9],[213.7,80.0],[218.0,88.6],[221.5,97.6],[224.0,106.9],[225.5,116.4],[226.0,126.0]],"c":"muted","w":1.8},{"t":"line","p":[42,126,226,126],"c":"muted","w":1},{"t":"line","p":[134,34,134,218],"c":"muted","w":1},{"t":"text","p":[134,25],"s":"|0⟩","size":14,"c":"muted"},{"t":"text","p":[134,238],"s":"|1⟩","size":14,"c":"muted"},{"t":"text","p":[244,131],"s":"|+⟩","size":14,"c":"muted"},{"t":"text","p":[24,131],"s":"|−⟩","size":14,"c":"muted"},{"t":"line","p":[213.7,80.0,54.3,80.0],"c":"force","w":2.4,"dash":"5 4","parte":"a"},{"t":"circle","p":[213.7,80.0,6],"c":"force","parte":"a"},{"t":"circle","p":[54.3,80.0,6],"c":"force","parte":"a"},{"t":"line","p":[134.0,34.0,134.0,218.0],"c":"accent","w":2.4,"dash":"5 4","parte":"b"},{"t":"circle","p":[134.0,34.0,6],"c":"accent","parte":"b"},{"t":"circle","p":[134.0,218.0,6],"c":"accent","parte":"b"},{"t":"circle","p":[134,80.0,8],"c":"force2","parte":"r"},{"t":"text","p":[276,66],"s":"metà e metà","size":15,"c":"force","a":"start","parte":"a"},{"t":"text","p":[276,112],"s":"tre quarti |0⟩,","size":15,"c":"accent","a":"start","parte":"b"},{"t":"text","p":[276,132],"s":"un quarto |1⟩","size":15,"c":"accent","a":"start","parte":"b"},{"t":"text","p":[276,178],"s":"lo stesso punto","size":15,"c":"force2","a":"start","parte":"r"}]}
---
$$\parte{a}{\tfrac12\ket{a}\bra{a}+\tfrac12\ket{b}\bra{b}}=\parte{b}{\tfrac34\ket0\bra0+\tfrac14\ket1\bra1}=\parte{r}{\tfrac12\bigl(I+\tfrac12Z\bigr)}$$

[a] corda orizzontale : due stati a $\pm60°$ dalla verticale, alla pari
[b] corda verticale : $\ket0$ tre volte su quattro, $\ket1$ una
[r] il punto : sta in $z=\tfrac12$, e nessuna misura dice quale corda sia stata usata
:::

::: legge Rappresentazione nella sfera di Bloch
Ogni matrice densità di un qubit si scrive in un modo solo come

$$\rho=\tfrac12\bigl(I+xX+yY+zZ\bigr),\qquad x^2+y^2+z^2\le1.$$

I tre numeri sono le medie di $X$, $Y$, $Z$, e il punto di una ricetta è la media, pesata, dei punti dei suoi stati.
:::

La [sfera degli stati](unit:qubit-2) diventa così una palla piena: sulla superficie gli stati puri, dentro le miscele, al centro il caso completo.

::: metodo Calcolo con la matrice densità
1. La probabilità di leggere $\ket m$ è $\bra m\rho\ket m$.
2. La media di una grandezza $A$ è $\operatorname{Tr}(\rho A)$, la somma degli elementi sulla diagonale del prodotto.
3. Una porta $U$ trasforma $\rho$ in $U\rho U^\dagger$.
4. La **purezza** $\operatorname{Tr}\rho^2=\tfrac{1+\ell^2}2$, con $\ell$ distanza dal centro, va da $\tfrac12$ a $1$ e vale $1$ solo per gli stati puri.
:::

**Quanto manca.** Gli autovalori di $\rho$ sono $\tfrac{1\pm\ell}2$. La loro [entropia](unit:entropia-e-informazione-1), in bit, misura la notizia che manca: zero sulla superficie, un bit intero al centro. Per la ricetta «metà $\ket0$, metà $\ket+$» fa $0{,}60$ bit, meno del bit usato per lanciare la moneta: i due stati si somigliano, e una parte del segreto è già persa.

::: approfondimento Non unicità della scomposizione
Quante ricette ha una miscela? Per un qubit si vedono: ogni corda che passa per il punto ne dà una con due stati, e poligoni e corpi inscritti nella sfera ne danno con tre, quattro, mille. Erwin Schrödinger lo osservò nel $1936$, e la regola generale dice che due ricette danno la stessa $\rho$ esattamente quando i loro vettori, moltiplicati per $\sqrt{p_i}$, si ottengono gli uni dagli altri con una matrice unitaria. Una sola ricetta è speciale, quella fatta di stati perpendicolari: sono gli autovettori di $\rho$, con gli autovalori come pesi. Al centro anche lei smette di essere speciale, e ogni base va bene.
:::

## Le dimostrazioni {#dimostrazione}

**Il punto è la media.** Per uno stato puro nella direzione $(x,y,z)$ si ha $\ket\psi\bra\psi=\tfrac12(I+xX+yY+zZ)$: è il proiettore sul valore $+1$ della [grandezza lungo quella direzione](unit:osservabili-e-autovalori-2). L'espressione è di primo grado in $x,y,z$, quindi la media delle matrici è la matrice del punto medio. Una media di punti della sfera cade dentro la sfera. $\square$

**I tre numeri sono medie.** $\operatorname{Tr}(X^2)=2$, e le tracce di $X$, $XY$, $XZ$ sono nulle. Allora $\operatorname{Tr}(\rho X)=\tfrac12\cdot2x=x$, e così per $Y$ e $Z$. $\square$

**La purezza.** Nel prodotto $\rho\rho$ i termini misti fra matrici di Pauli diverse hanno traccia nulla, e restano $\tfrac14\operatorname{Tr}(I)(1+x^2+y^2+z^2)=\tfrac{1+\ell^2}2$. $\square$

**Gli autovalori.** La loro somma è $\operatorname{Tr}\rho=1$, la somma dei quadrati $\tfrac{1+\ell^2}2$. Solo $\tfrac{1+\ell}2$ e $\tfrac{1-\ell}2$ soddisfano entrambe. Sono probabilità, quindi $\ge0$: di nuovo $\ell\le1$. $\square$

## Esempi svolti {#esempi}

::: esempio Matrice densità di una miscela
Una sorgente manda $\ket0$ o $\ket+$ alla pari. Scrivi $\rho$, calcola la purezza e trova la misura con la risposta più prevedibile.

**La matrice.** $\tfrac12\begin{pmatrix}1&0\\0&0\end{pmatrix}+\tfrac14\begin{pmatrix}1&1\\1&1\end{pmatrix}=\tfrac14\begin{pmatrix}3&1\\1&1\end{pmatrix}$.

**Il punto.** $x=2\cdot\tfrac14=\tfrac12$ e $z=\tfrac34-\tfrac14=\tfrac12$: $\ell^2=\tfrac12$, purezza $\tfrac34$.

**La misura.** Lungo la direzione del punto, a $45°$ dalla verticale: la risposta più probabile esce con probabilità $\tfrac{1+0{,}707}2\approx0{,}854$.
:::

::: esempio Sorgente con difetto del $6\%$
Un laboratorio vorrebbe $\ket+$. Nel $6\%$ dei casi esce un qubit completamente a caso. Che cosa si legge lungo $\ket+,\ket-$? E nella base $0,1$?

**Il punto.** $0{,}94\cdot(1,0,0)+0{,}06\cdot(0,0,0)=(0{,}94;0;0)$.

**Le letture.** Lungo $x$: $\ket+$ con probabilità $\tfrac{1{,}94}2=0{,}97$. Nella base $0,1$: metà e metà, come per una sorgente perfetta.

**La lettura.** Il difetto si vede soltanto facendo la domanda giusta. Un collaudo nella sola base $0,1$ promuoverebbe anche una sorgente che lancia monete.
:::

::: esempio Discriminazione fra due sorgenti
Ricevi un solo qubit, dalla prima scatola oppure dalla terza, con uguale probabilità. Quanto spesso puoi indovinare?

**I punti.** La prima sta nel centro, la terza in $(1,0,0)$: distano $1$.

**La regola.** Al meglio si indovina con probabilità $\tfrac12\bigl(1+\tfrac d2\bigr)$, dove $d$ è la distanza fra i punti: $75\%$. È la regola dei [due stati vicini](unit:misura-e-regola-di-born-3), che vale anche per le miscele.

**La strategia.** Si misura lungo $\ket+,\ket-$. Con $\ket-$ si è sicuri che è la prima; con $\ket+$ si dice la terza.

**Fra la prima e la seconda** la distanza è zero, e si indovina una volta su due, come tirando a caso.
:::

```python Tre scatole, due domande, un punto
from math import cos, hypot, log2, radians, sin

def matrice(ricetta):
    """Somma di p |psi><psi|, con psi a un certo angolo dalla verticale."""
    m = [[0.0, 0.0], [0.0, 0.0]]
    for p, gradi in ricetta:
        v = (cos(radians(gradi) / 2), sin(radians(gradi) / 2))
        for i in range(2):
            for j in range(2):
                m[i][j] += p * v[i] * v[j]
    return m

scatole = {
    "0 oppure 1": [(0.5, 0), (0.5, 180)],
    "+ oppure -": [(0.5, 90), (0.5, 270)],
    "sempre +": [(1, 90)],
    "0 oppure +": [(0.5, 0), (0.5, 90)],
}
print("scatola      P(0)   P(+)   purezza  bit")
for nome, ricetta in scatole.items():
    (a, b), (_, d) = matrice(ricetta)
    x, z = 2 * b, a - d
    lunga = hypot(x, z)
    bit = -sum(q * log2(q) for q in ((1 + lunga) / 2, (1 - lunga) / 2) if q > 1e-12)
    print(f"{nome:12} {a:.3f}  {(1 + x) / 2:.3f}  {(1 + lunga**2) / 2:.3f}   {abs(bit):.3f}")
>>> uscita
scatola      P(0)   P(+)   purezza  bit
0 oppure 1   0.500  0.500  0.500   1.000
+ oppure -   0.500  0.500  0.500   1.000
sempre +     0.500  1.000  1.000   0.000
0 oppure +   0.750  0.750  0.750   0.601
```

Le prime due righe sono identiche in ogni colonna, e lo sarebbero per qualunque altra domanda. La terza ha la stessa prima colonna e una purezza piena.

## Gli errori tipici {#errori}

::: errore Sovrapposizione scambiata per miscela
$\ket+$ risponde a caso alla domanda «zero o uno?», e per questo si dice a volte che è «metà zero e metà uno». Una moneta lo è davvero; $\ket+$ è uno stato preciso, che a un'altra domanda dà sempre la stessa risposta.
:::

::: errore Media dei vettori di stato
La media di $\ket0$ e $\ket1$, come vettori, darebbe $\tfrac12\ket0+\tfrac12\ket1$, che normalizzato è $\ket+$: un altro stato. Si mescolano le tabelle $\ket\psi\bra\psi$, mai i vettori.
:::

::: errore Ricerca di una scomposizione privilegiata
Chi ha costruito la scatola conosce la ricetta. Chi riceve i qubit può ricostruire $\rho$ con molte misure e lì si ferma: la domanda «quale corda?» resta senza risposta, anche con infiniti qubit.
:::

## Esercizi {#esercizi}

::: esercizio Matrici densità elementari [base]
Scrivi le matrici densità di $\ket1$, di $\ket-$ e di una moneta truccata che manda $\ket0$ nell'$80\%$ dei casi e $\ket1$ negli altri.
>>> soluzione
**Gli stati puri.** $\begin{pmatrix}0&0\\0&1\end{pmatrix}$ e $\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.
---
**La moneta.** $\begin{pmatrix}0{,}8&0\\0&0{,}2\end{pmatrix}$: il punto è in $z=0{,}6$.
:::

::: esercizio Probabilità dalla matrice densità [base]
$\rho=\begin{pmatrix}0{,}6&0{,}3\\0{,}3&0{,}4\end{pmatrix}$. Con quale probabilità si legge $0$? E $\ket+$? Qual è la purezza?
>>> soluzione
**Le letture.** $P(0)=0{,}6$. $x=2\cdot0{,}3=0{,}6$, quindi $P(+)=\tfrac{1{,}6}2=0{,}8$.
---
**La purezza.** $z=0{,}2$ e $\ell^2=0{,}36+0{,}04=0{,}4$: la purezza è $0{,}7$.
:::

::: esercizio Scomposizione alternativa di una miscela [medio]
Il punto di una miscela è $(0{,}6;0;0)$. Trova una ricetta con $\ket+$ e $\ket-$ e una con due stati alla pari.
>>> soluzione
**Lungo l'asse.** $p-(1-p)=0{,}6$ dà $p=0{,}8$: $\ket+$ nell'$80\%$ dei casi.
---
**Alla pari.** Due punti con $x=0{,}6$ e $z$ opposti: $z=\pm\sqrt{1-0{,}36}=\pm0{,}8$. Sono gli stati a circa $37°$ e $143°$ dalla verticale.
:::

::: esercizio Miscela di tre stati equidistanti [medio]
Una sorgente manda, con uguale probabilità, tre stati a $0°$, $120°$ e $240°$ dalla verticale. Qual è la matrice densità? Quanta notizia manca?
>>> soluzione
**Il punto.** Tre frecce uguali a $120°$ si annullano: il centro.
---
**La matrice.** $\tfrac12I$, con un bit di entropia, come lanciare una moneta fra $\ket0$ e $\ket1$. Chi sceglie fra i tre usa $\log_23\approx1{,}58$ bit, e un qubit solo ne può restituire al più uno.
:::

::: esercizio Discriminazione e distanza fra punti [avanzato]
Ricevi con uguale probabilità $\rho$ o $\sigma$, con punti $\vect r$ e $\vect s$. Misuri lungo una direzione $\vers n$ di lunghezza $1$ e rispondi $\rho$ se esce $+$. Dimostra che la probabilità migliore di indovinare è $\tfrac12\bigl(1+\tfrac{|\vect r-\vect s|}2\bigr)$.
>>> soluzione
**Le due letture.** Con $\rho$ esce $+$ con probabilità $\tfrac{1+\vers n\cdot\vect r}2$, con $\sigma$ esce $-$ con probabilità $\tfrac{1-\vers n\cdot\vect s}2$.
---
**La media.** $\tfrac12\Bigl(\tfrac{1+\vers n\cdot\vect r}2+\tfrac{1-\vers n\cdot\vect s}2\Bigr)=\tfrac12\Bigl(1+\tfrac{\vers n\cdot(\vect r-\vect s)}2\Bigr)$.
---
**La direzione migliore.** Il prodotto scalare è massimo quando $\vers n$ è allineato con $\vect r-\vect s$, e vale $|\vect r-\vect s|$. Se i due punti coincidono, ogni direzione dà $\tfrac12$. $\square$
:::

## Hai capito? {#domande}

::: domanda Equivalenza di due sorgenti
Una scatola lancia una moneta fra $\ket0$ e $\ket1$, l'altra fra $\ket+$ e $\ket-$. Hai un milione di qubit di ciascuna. Come le distingui?
( ) Con un milione di qubit le piccole differenze emergono. | Le differenze sono esattamente zero: nessun numero di prove le ingrandisce.
(x) In nessun modo. | La matrice densità è la stessa, e ogni probabilità dipende soltanto da lei.
( ) Misurando metà dei qubit in una base e metà nell'altra. | In entrambe le basi le due scatole danno metà e metà.
:::

::: domanda Ruolo degli elementi fuori diagonale
Due sorgenti hanno la stessa diagonale $\tfrac12,\tfrac12$. La prima ha zero fuori dalla diagonale, la seconda $\tfrac12$. Che cosa le separa?
( ) Il numero di qubit emessi al secondo. | La matrice descrive un qubit, qualunque sia il ritmo.
(x) La risposta lungo $\ket+,\ket-$: a caso per la prima, sempre $\ket+$ per la seconda. | I termini fuori dalla diagonale danno la media di $X$.
( ) La probabilità di leggere $0$. | È sulla diagonale, ed è la stessa.
:::

::: domanda Purezza vicino al centro
Il punto di una miscela è a distanza $0{,}1$ dal centro. Che cosa puoi dire delle sue misure?
( ) Esiste comunque una direzione in cui la risposta è certa. | Vale per i punti sulla superficie, gli stati puri.
(x) Nessuna domanda ha una risposta con probabilità superiore al $55\%$. | La migliore è lungo il punto: $\tfrac{1{,}1}2$.
( ) È stata fatta mescolando due stati vicini fra loro. | Due stati vicini danno un punto vicino alla superficie.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La matrice densità $\rho=\sum p_i\ket{\psi_i}\bra{\psi_i}$ contiene tutto ciò che una misura può rivelare, e niente di più.
- Sulla diagonale le probabilità, fuori l'accordo fra i termini di una sovrapposizione.
- Per un qubit è un punto nella palla: puro sulla superficie, a caso nel centro.
- Ricette diverse con lo stesso punto sono la stessa cosa per chiunque misuri.
:::

**Prima di questa lezione**: [Sfera di Bloch](unit:qubit-2); [Matrici associate alle grandezze](unit:osservabili-e-autovalori-2).

**Dopo questa lezione**: [Traccia parziale e stati ridotti](unit:matrici-densita-e-canali-2).

**Per approfondire**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sezioni 2.4.1 e 2.4.2; E. Schrödinger, «Probability relations between separated systems», 1936; L. P. Hughston, R. Jozsa, W. K. Wootters, «A complete classification of quantum ensembles having a given density matrix», 1993.
