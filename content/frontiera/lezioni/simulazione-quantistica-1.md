---
unit: simulazione-quantistica-1
titolo: Hamiltoniana e livelli di energia
sottotitolo: Una fila di piccoli magneti, due spinte in disaccordo e una tabella che raddoppia a ogni magnete
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Catena di trenta spin
Trenta minuscoli magneti stanno in fila. Ognuno preferisce puntare come i vicini, e intanto un campo li spinge tutti di lato. Vuoi sapere quale sia la loro energia più bassa, e quanta energia serva per il primo scossone. Le regole stanno in una riga. Perché un portatile si ferma a trenta, e nessun calcolatore al mondo arriva a sessanta scrivendo tutto?
:::

Perché lo stato di trenta magneti quantistici è un elenco di $2^{30}$ ampiezze, più di un miliardo di numeri. A trentuno l'elenco raddoppia. Nel $1981$ Richard Feynman propose un rimedio: usare come calcolatore un altro sistema quantistico, che di quelle ampiezze è fatto.

Prima di simulare bisogna scrivere le regole. In fisica stanno tutte in un oggetto solo, l'**hamiltoniana**: la grandezza che, misurata, dà l'energia.

## L'idea in parole {#idea}

::: idea Un coro e un rumore di fondo
In un coro ogni cantante ascolta i vicini e cerca di prendere la loro nota. Se la sala è silenziosa tutti finiscono sulla stessa, e una sola persona fuori posto si nota subito. Se dalla strada arriva un ronzio forte, ciascuno segue il ronzio e smette di ascoltare chi ha accanto. In mezzo c'è un volume a cui le due voglie si equivalgono, e il coro ondeggia tutto insieme.
:::

I cantanti sono i magneti, l'ascolto dei vicini è il legame, il ronzio è il campo. L'energia più bassa è l'accordo migliore che il coro può raggiungere.

L'analogia ha due limiti.

- Un cantante segue il vicino oppure il ronzio, un poco per uno. Per un qubit «puntare come il vicino» e «puntare di lato» sono [grandezze in disaccordo](unit:osservabili-e-autovalori-3): nessuno stato le ha sicure tutte e due.
- Il coro si descrive cantante per cantante. I magneti nello stato più basso sono [intrecciati](unit:sistemi-composti-ed-entanglement-1), e l'elenco delle note dei singoli non basta.

## L'esperimento guidato {#esperimento}

Il laboratorio disegna i livelli di energia di una catena mentre il campo cresce. La linea blu in basso è il livello più basso, preso come zero; quella arancio è il livello successivo; le grigie sono gli altri.

::: previsione Salto e lunghezza della catena
Il campo vale metà del legame, $h=0{,}5$ e $J=1$. Con quattro magneti il salto fra i due livelli più bassi è $0{,}095$. Quanto vale con otto?
( ) Circa il doppio, $0{,}19$.
( ) Circa la metà, $0{,}05$.
(x) Circa un sedicesimo, $0{,}006$.
( ) È identico: i magneti in più sono uguali agli altri.
>>> esito
Il salto si divide per due a ogni magnete aggiunto, e quattro dimezzamenti fanno un sedicesimo. Per passare da «tutti su» a «tutti giù» il campo deve rovesciarli uno dopo l'altro, e ogni magnete in più è un ostacolo in più. Con $h=1{,}5$ accade il contrario: il salto resta vicino a $1$ per quanto la catena si allunghi.
:::

::: laboratorio catene
{"vista":"livelli","qubit":4,"campo":0.5,"scelte":[{"nome":"quattro spin","qubit":4,"campo":0.5},{"nome":"otto spin","qubit":8,"campo":0.5},{"nome":"dodici spin","qubit":12,"campo":1}]}
---
Porta gli spin a otto e controlla la previsione. Poi fai scorrere il campo da $0$ a $2$: dove la linea arancio si stacca dalla blu? Guarda la media di $X$: cresce di colpo o con calma? Ripeti con dodici spin.
:::

Attorno a $h=J$ la catena cambia carattere. Con due spin il passaggio è sfumato, con dodici è già uno spigolo: è l'ombra di una **transizione di fase**, che diventa netta quando gli spin sono tantissimi.

## Il formalismo {#formalismo}

Ogni magnete è un qubit: $\ket0$ punta in su, $\ket1$ in giù. Una **stringa di Pauli** è una lettera per qubit, con il qubit più grande a sinistra: $ZZII$ è il prodotto di $Z$ sui qubit $3$ e $2$, e lascia in pace gli altri due. Misurarla dà $+1$ se i due sono d'accordo, $-1$ se sono contrari.

::: definizione Hamiltoniana
L'**hamiltoniana** $H$ di un sistema è la grandezza che corrisponde alla sua energia. Si scrive come somma di stringhe di Pauli $P_k$ con pesi reali $a_k$: $H=\sum_ka_kP_k$. I suoi autovalori sono i **livelli di energia**, il più basso si chiama energia dello **stato fondamentale**, e la distanza dal successivo è il **salto**.
:::

::: lettura Catena di Ising in campo trasversale
{"w":436,"h":196,"items":[{"t":"line","p":[80,92,140,92],"c":"force","w":4,"parte":"l"},{"t":"poly","pts":[[78.0,92.0],[77.7,95.4],[76.9,98.8],[75.6,102.0],[73.8,104.9],[71.6,107.6],[68.9,109.8],[66.0,111.6],[62.8,112.9],[59.4,113.7],[56.0,114.0],[52.6,113.7],[49.2,112.9],[46.0,111.6],[43.1,109.8],[40.4,107.6],[38.2,104.9],[36.4,102.0],[35.1,98.8],[34.3,95.4],[34.0,92.0],[34.3,88.6],[35.1,85.2],[36.4,82.0],[38.2,79.1],[40.4,76.4],[43.1,74.2],[46.0,72.4],[49.2,71.1],[52.6,70.3],[56.0,70.0],[59.4,70.3],[62.8,71.1],[66.0,72.4],[68.9,74.2],[71.6,76.4],[73.8,79.1],[75.6,82.0],[76.9,85.2],[77.7,88.6],[78.0,92.0]],"c":"muted","w":1.6},{"t":"arrow","p":[56,109,56,75],"c":"ax","w":3},{"t":"arrow","p":[36,150,76,150],"c":"accent","w":2.6,"parte":"c"},{"t":"text","p":[56,40],"s":"3","size":15,"c":"muted"},{"t":"line","p":[188,92,248,92],"c":"force","w":4,"parte":"l"},{"t":"poly","pts":[[186.0,92.0],[185.7,95.4],[184.9,98.8],[183.6,102.0],[181.8,104.9],[179.6,107.6],[176.9,109.8],[174.0,111.6],[170.8,112.9],[167.4,113.7],[164.0,114.0],[160.6,113.7],[157.2,112.9],[154.0,111.6],[151.1,109.8],[148.4,107.6],[146.2,104.9],[144.4,102.0],[143.1,98.8],[142.3,95.4],[142.0,92.0],[142.3,88.6],[143.1,85.2],[144.4,82.0],[146.2,79.1],[148.4,76.4],[151.1,74.2],[154.0,72.4],[157.2,71.1],[160.6,70.3],[164.0,70.0],[167.4,70.3],[170.8,71.1],[174.0,72.4],[176.9,74.2],[179.6,76.4],[181.8,79.1],[183.6,82.0],[184.9,85.2],[185.7,88.6],[186.0,92.0]],"c":"muted","w":1.6},{"t":"arrow","p":[164,109,164,75],"c":"ax","w":3},{"t":"arrow","p":[144,150,184,150],"c":"accent","w":2.6,"parte":"c"},{"t":"text","p":[164,40],"s":"2","size":15,"c":"muted"},{"t":"line","p":[296,92,356,92],"c":"force","w":4,"parte":"l"},{"t":"poly","pts":[[294.0,92.0],[293.7,95.4],[292.9,98.8],[291.6,102.0],[289.8,104.9],[287.6,107.6],[284.9,109.8],[282.0,111.6],[278.8,112.9],[275.4,113.7],[272.0,114.0],[268.6,113.7],[265.2,112.9],[262.0,111.6],[259.1,109.8],[256.4,107.6],[254.2,104.9],[252.4,102.0],[251.1,98.8],[250.3,95.4],[250.0,92.0],[250.3,88.6],[251.1,85.2],[252.4,82.0],[254.2,79.1],[256.4,76.4],[259.1,74.2],[262.0,72.4],[265.2,71.1],[268.6,70.3],[272.0,70.0],[275.4,70.3],[278.8,71.1],[282.0,72.4],[284.9,74.2],[287.6,76.4],[289.8,79.1],[291.6,82.0],[292.9,85.2],[293.7,88.6],[294.0,92.0]],"c":"muted","w":1.6},{"t":"arrow","p":[272,75,272,109],"c":"ax","w":3},{"t":"arrow","p":[252,150,292,150],"c":"accent","w":2.6,"parte":"c"},{"t":"text","p":[272,40],"s":"1","size":15,"c":"muted"},{"t":"poly","pts":[[402.0,92.0],[401.7,95.4],[400.9,98.8],[399.6,102.0],[397.8,104.9],[395.6,107.6],[392.9,109.8],[390.0,111.6],[386.8,112.9],[383.4,113.7],[380.0,114.0],[376.6,113.7],[373.2,112.9],[370.0,111.6],[367.1,109.8],[364.4,107.6],[362.2,104.9],[360.4,102.0],[359.1,98.8],[358.3,95.4],[358.0,92.0],[358.3,88.6],[359.1,85.2],[360.4,82.0],[362.2,79.1],[364.4,76.4],[367.1,74.2],[370.0,72.4],[373.2,71.1],[376.6,70.3],[380.0,70.0],[383.4,70.3],[386.8,71.1],[390.0,72.4],[392.9,74.2],[395.6,76.4],[397.8,79.1],[399.6,82.0],[400.9,85.2],[401.7,88.6],[402.0,92.0]],"c":"muted","w":1.6},{"t":"arrow","p":[380,109,380,75],"c":"ax","w":3},{"t":"arrow","p":[360,150,400,150],"c":"accent","w":2.6,"parte":"c"},{"t":"text","p":[380,40],"s":"0","size":15,"c":"muted"},{"t":"text","p":[218,74],"s":"Z Z","size":17,"c":"force","i":true,"parte":"l"},{"t":"text","p":[218,182],"s":"il campo spinge di lato: X","size":15,"c":"accent","parte":"c"}]}
---
$$H=\parte{l}{-J\sum_{q}Z_{q+1}Z_q}\;\parte{c}{-\,h\sum_qX_q}$$

[l] $-JZ_{q+1}Z_q$ : un legame per ogni coppia di vicini: vale $-J$ se sono d'accordo, $+J$ se sono contrari
[c] $-hX_q$ : il campo su ogni spin: vale $-h$ in $\ket+$, $+h$ in $\ket-$
:::

Con $n$ spin la formula ha $n-1$ legami e $n$ campi, $2n-1$ stringhe in tutto. La matrice che le raccoglie ha invece $2^n$ righe. È qui che sta la difficoltà: regole corte, conto lunghissimo.

::: legge Livelli di una coppia di spin
Per $n=2$ i quattro livelli sono $\pm J$ e $\pm\sqrt{J^2+4h^2}$. Lo stato fondamentale è

$$\cos\varphi\,\frac{\ket{00}+\ket{11}}{\sqrt2}+\sin\varphi\,\frac{\ket{01}+\ket{10}}{\sqrt2},\qquad\tan2\varphi=\frac{2h}J.$$
:::

Senza campo $\varphi=0$, e la coppia è in uno stato di Bell. Con un campo enorme $\varphi$ tende a $45°$, e la formula diventa $\ket{++}$: due qubit separati, ognuno voltato di lato.

**Misurare l'energia.** Nessuno strumento legge $H$ in un colpo solo. Si misurano le stringhe, e si sommano le medie con i loro pesi: $\langle H\rangle=\sum_ka_k\langle P_k\rangle$. Le stringhe di sole $Z$ si leggono tutte insieme, quelle di sole $X$ pure, dopo una $H$ su ogni qubit. Alla catena bastano quindi due preparazioni diverse, per quanto sia lunga.

::: approfondimento Soluzione esatta di Pfeuty
Per questa catena esiste una scorciatoia, trovata da Pierre Pfeuty nel $1970$. I $2^n$ livelli sono tutte le somme $\pm e_1\pm e_2\dots\pm e_n$ di $n$ numeri soli, che si ricavano da una matrice con $n$ righe. Il laboratorio usa questa formula, e arriverebbe a mille spin senza fatica. Basta però inclinare un poco il campo, o disporre gli spin su un quadrato, e la scorciatoia sparisce: è in quei casi che una macchina quantistica diventa interessante. La catena risolta resta preziosa come banco di prova, perché si conosce la risposta.
:::

## Le dimostrazioni {#dimostrazione}

**I livelli di due spin.** Le quattro combinazioni $\ket{00}\pm\ket{11}$ e $\ket{01}\pm\ket{10}$ sono stati propri di $ZZ$, le prime due con valore $+1$, le altre con $-1$. Il campo $X_1+X_0$ manda $\ket{00}-\ket{11}$ in $\ket{10}+\ket{01}-\ket{01}-\ket{10}=0$, e così $\ket{01}-\ket{10}$. Questi due stati hanno quindi energia $-J$ e $+J$.

Restano le due combinazioni con il più, che chiamiamo $\ket s$ e $\ket t$ dopo averle divise per $\sqrt2$. Il campo le scambia: $(X_1+X_0)\ket s=2\ket t$ e viceversa. Su di loro $H$ è la matrice

$$\begin{pmatrix}-J&-2h\\-2h&J\end{pmatrix}.$$

La traccia è zero e il determinante è $-(J^2+4h^2)$: gli autovalori sono opposti, con prodotto $-(J^2+4h^2)$, cioè $\pm\sqrt{J^2+4h^2}$. $\square$

**Lo stato fondamentale.** La matrice è $-(J\,Z+2h\,X)$ nella base $\ket s,\ket t$: una grandezza di un qubit solo, con asse nella direzione $(2h,0,J)$. Il suo stato più basso punta lungo quell'asse, che forma con la verticale un angolo $2\varphi$ di tangente $\tfrac{2h}J$. $\square$

**La media è una somma.** Per ogni stato $\bra{\psi}H\ket{\psi}=\sum_ka_k\bra{\psi}P_k\ket{\psi}$, perché il prodotto interno è lineare. Vale anche quando le stringhe sono in disaccordo fra loro: le medie si sommano, le letture singole no. $\square$

## Esempi svolti {#esempi}

::: esempio Livelli di tre spin in assenza di campo
$n=3$, $J=1$, $h=0$. Quali energie sono possibili, e con quante configurazioni?

**I legami.** Sono due, e ognuno vale $-1$ se i vicini sono d'accordo, $+1$ altrimenti.

**I conti.** Tutti d'accordo: $\ket{000}$ e $\ket{111}$, energia $-2$. Un solo disaccordo: $\ket{001}$, $\ket{011}$, $\ket{100}$, $\ket{110}$, energia $0$. Due disaccordi: $\ket{010}$ e $\ket{101}$, energia $2$.

**Il fondo è doppio.** I due stati più bassi hanno la stessa energia: il salto è zero, e il campo lo apre appena.
:::

::: esempio Stato fondamentale di una coppia
$J=1$ e $h=0{,}7$. Trova i livelli, lo stato fondamentale e le medie di $ZZ$ e di $X_0$.

**I livelli.** $\sqrt{1+4\cdot0{,}49}=\sqrt{2{,}96}\approx1{,}720$: quindi $-1{,}720$, $-1$, $1$, $1{,}720$.

**Lo stato.** $\tan2\varphi=1{,}4$ dà $2\varphi\approx54{,}5°$. Le ampiezze di $\ket{00}$ e $\ket{11}$ sono $\tfrac{\cos27{,}2°}{\sqrt2}\approx0{,}629$, quelle di $\ket{01}$ e $\ket{10}$ sono $\tfrac{\sin27{,}2°}{\sqrt2}\approx0{,}324$.

**Le medie.** $\langle ZZ\rangle=\cos2\varphi\approx0{,}581$ e $\langle X_0\rangle=\sin2\varphi\approx0{,}814$. Controllo: $-0{,}581-0{,}7\cdot2\cdot0{,}814\approx-1{,}72$.
:::

::: esempio Memoria per uno stato quantistico
Un'ampiezza complessa occupa $16$ byte. Quanta memoria chiede lo stato di $30$, $40$, $50$ spin?

**Trenta.** $16\cdot2^{30}\approx1{,}7\cdot10^{10}$ byte: $17$ gigabyte, un buon portatile.

**Quaranta.** Mille volte tanto: $17{,}6$ terabyte, un armadio di macchine.

**Cinquanta.** Un altro fattore mille: $18$ petabyte, più della memoria di ogni calcolatore costruito finora.
:::

```python Livelli di una catena: matrice e formula di Pfeuty
import numpy as np

I, X, Z = np.eye(2), np.array([[0, 1], [1, 0]]), np.diag([1, -1])

def stringa(lettere):
    M = np.eye(1)
    for p in lettere:
        M = np.kron(M, {"I": I, "X": X, "Z": Z}[p])
    return M

def ising(n, J, h):
    H = np.zeros((2**n, 2**n))
    for q in range(n - 1):
        H -= J * stringa("I" * q + "ZZ" + "I" * (n - 2 - q))
    for q in range(n):
        H -= h * stringa("I" * q + "X" + "I" * (n - 1 - q))
    return H

coppia = np.linalg.eigvalsh(ising(2, 1, 0.7))
print("due spin:", " ".join(f"{e:.3f}" for e in coppia))

print(" n   h  righe  fondo   salto   scorciatoia")
for n in (4, 8):
    for h in (0.5, 1.0, 1.5):
        e = np.linalg.eigvalsh(ising(n, 1, h))
        # la matrice piccola di Pfeuty: h sulla diagonale, J sopra
        s = np.linalg.svd(h * np.eye(n) + np.diag(np.ones(n - 1), 1), compute_uv=False)
        print(f"{n:2} {h:.1f} {len(e):5}  {e[0]:.4f} {e[1] - e[0]:.4f}  {-s.sum():.4f}")
>>> uscita
due spin: -1.720 -1.000 1.000 1.720
 n   h  righe  fondo   salto   scorciatoia
 4 0.5    16  -3.4270 0.0948  -3.4270
 4 1.0    16  -4.7588 0.6946  -4.7588
 4 1.5    16  -6.5039 1.5664  -6.5039
 8 0.5   256  -7.6406 0.0059  -7.6406
 8 1.0   256  -9.8380 0.3691  -9.8380
 8 1.5   256  -13.1914 1.2315  -13.1914
```

La scorciatoia usa quattro o otto numeri al posto di sedici o duecentocinquantasei, e il fondo coincide fino all'ultima cifra.

## Gli errori tipici {#errori}

::: errore Somma di letture di grandezze incompatibili
Leggere $ZZ$ e poi $X$ sulla stessa copia dà due numeri che, sommati, dicono poco sull'energia, perché la seconda misura trova uno stato già cambiato. Si sommano le medie, prese su copie diverse.
:::

::: errore Confusione fra hamiltoniana e soluzione
L'hamiltoniana di cento spin ha $199$ stringhe e sta in una pagina. La sua matrice ha $2^{100}$ righe, e nessuno la scriverà mai.
:::

::: errore Segno del contributo del campo
Con il campo il livello più basso **scende**: a $h=0$ vale $-J(n-1)$, e ogni altro valore di $h$ lo porta più giù. Il sistema ha un modo in più di accontentarsi.
:::

## Esercizi {#esercizi}

::: esercizio Conteggio delle stringhe di Pauli [base]
Quante stringhe di Pauli ha la catena di Ising con $n=20$ e il campo? Quante diventano se gli spin formano un anello?
>>> soluzione
**La catena.** $19$ legami e $20$ campi: $39$.
---
**L'anello.** Il primo e l'ultimo diventano vicini: un legame in più, $40$.
:::

::: esercizio Azione di una stringa su una configurazione [base]
Quanto valgono $ZZII$, $IZZI$ e $ZIIZ$ sulla configurazione $\ket{0110}$?
>>> soluzione
**La regola.** Si guardano soltanto i qubit con la $Z$: $+1$ se gli uni sono in numero pari, $-1$ se sono dispari.
---
**I valori.** $ZZII$ guarda $01$: $-1$. $IZZI$ guarda $11$: $+1$. $ZIIZ$ guarda i due estremi, $0$ e $0$: $+1$.
:::

::: esercizio Salto di una coppia di spin [medio]
Per due spin con $J=1$ scrivi il salto in funzione di $h$. Quanto vale per $h=0{,}1$ e per $h=10$? A quale formula semplice somiglia nei due casi?
>>> soluzione
**La formula.** Il fondo è $-\sqrt{1+4h^2}$, il livello successivo è $-1$: il salto è $\sqrt{1+4h^2}-1$.
---
**Campo debole.** $\sqrt{1{,}04}-1\approx0{,}0198$. Per $h$ piccolo $\sqrt{1+4h^2}\approx1+2h^2$, e il salto è circa $2h^2=0{,}02$.
---
**Campo forte.** $\sqrt{401}-1\approx19{,}02$, vicino a $2h-1=19$: rovesciare uno spin contro il campo costa $2h$, e il legame restituisce circa $1$.
:::

::: esercizio Energia media di uno stato assegnato [medio]
Quattro spin, $J=1$, $h=0{,}5$. Calcola l'energia media di $\ket{0000}$ e quella di $\ket{++++}$. Quale delle due è più vicina al fondo, $-3{,}427$?
>>> soluzione
**Tutti su.** I tre legami valgono $-1$ ciascuno, e la media di $X$ su $\ket0$ è zero: $-3$.
---
**Tutti di lato.** La media di $ZZ$ su $\ket{++}$ è zero, e i quattro campi valgono $-0{,}5$ ciascuno: $-2$.
---
**Il confronto.** Il primo dista $0{,}427$ dal fondo, il secondo $1{,}427$. Con un campo di $2$ andrebbe al contrario: $-3$ contro $-8$, e il fondo è $-8{,}377$.
:::

::: esercizio Energia fondamentale in funzione del campo [avanzato]
Dimostra che per $h\ge0$ l'energia più bassa $E_0(h)$ della catena può soltanto scendere o restare uguale quando $h$ aumenta. Usa un fatto solo: $E_0$ è il minimo di $\langle H\rangle$ su tutti gli stati.
>>> soluzione
**Simmetria.** Applicare $Z$ a tutti i qubit cambia segno a ogni $X$ e lascia i legami come sono: $E_0(-h)=E_0(h)$.
---
**Un minimo di rette.** Per uno stato fissato $\langle H\rangle=a-h\,b$ è una retta in $h$. Il minimo di una famiglia di rette è una funzione concava: sul segmento fra due valori di $h$ sta sopra la corda.
---
**La conclusione.** Una funzione concava e pari ha il massimo in $0$. Se $0\le h<k$, il punto $h$ sta fra $-k$ e $k$, dove la corda vale $E_0(k)$: quindi $E_0(h)\ge E_0(k)$. $\square$
:::

## Hai capito? {#domande}

::: domanda Origine della difficoltà
Che cosa rende difficile trovare l'energia più bassa di sessanta spin?
( ) La precisione con cui si conoscono $J$ e $h$. | Anche con numeri esatti il conto resta enorme.
( ) Il numero delle stringhe dell'hamiltoniana. | Sono poche: crescono come il numero degli spin.
(x) Il numero delle ampiezze di uno stato. | Raddoppia a ogni spin, e la matrice ha altrettante righe.
:::

::: domanda Termini incompatibili dell'hamiltoniana
Perché lo stato fondamentale con $h=J$ è intrecciato, mentre con $h$ enorme è quasi separato?
(x) Con $h$ enorme ogni spin segue il campo per conto suo; con $h=J$ deve tenere conto anche dei vicini. | Il campo agisce su uno spin per volta, i legami su coppie.
( ) Perché un campo forte misura gli spin. | Il campo è una parte dell'energia, e nessuno legge nulla.
( ) Perché con $h$ enorme il salto è zero. | È grande: circa $2h$.
:::

::: domanda Numero di preparazioni
Vuoi l'energia media di una catena di venti spin. Quante preparazioni diverse servono per leggere tutte le stringhe?
( ) Una: si misura $H$ direttamente. | Legami e campo sono in disaccordo, e una lettura sola non li contiene entrambi.
(x) Due: una per le $Z$, una per le $X$. | Ognuna va poi ripetuta quanto serve alla precisione.
( ) Trentanove, una per stringa. | Le stringhe di sole $Z$ si leggono insieme.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'hamiltoniana è la grandezza energia: una somma di stringhe di Pauli con i loro pesi.
- I suoi autovalori sono i livelli; il più basso è lo stato fondamentale, e il salto dice quanto è isolato.
- Le stringhe crescono come $n$, le ampiezze come $2^n$: oltre i cinquanta spin scriverle tutte è impossibile.
- L'energia media si legge a pezzi: medie di stringhe, sommate con i loro pesi.
:::

**Prima di questa lezione**: [Evoluzione temporale e oscillazioni di Rabi](unit:osservabili-e-autovalori-4); [Stati di due qubit](unit:sistemi-composti-ed-entanglement-1); [Spettri di energia e conteggio quantistico](unit:stima-di-fase-4).

**Dopo questa lezione**: [Formula di Trotter](unit:simulazione-quantistica-2); [Principio variazionale e VQE](unit:metodi-variazionali-vqe-e-qaoa-1).

**Per approfondire**: R. P. Feynman, «Simulating physics with computers», *International Journal of Theoretical Physics*, 1982; P. Pfeuty, «The one-dimensional Ising model with a transverse field», *Annals of Physics*, 1970; S. Sachdev, *Quantum Phase Transitions*, capitolo 1.
