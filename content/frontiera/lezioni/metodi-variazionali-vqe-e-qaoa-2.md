---
unit: metodi-variazionali-vqe-e-qaoa-2
titolo: Ansatz e regola dello spostamento
sottotitolo: Come si sceglie un circuito con parametri, come se ne misura la pendenza senza approssimazioni e quando la pendenza sparisce
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Derivata di un circuito quantistico
Un circuito ha cento angoli, e l'energia che ne esce è una funzione di cento variabili. Per farla scendere occorre la pendenza lungo ciascuna. In una rete di neuroni la calcola la [retropropagazione](unit:gradiente-e-retropropagazione-2), che conserva tutti i valori intermedi. In un circuito quantistico i valori intermedi sono ampiezze: guardarle le distrugge. Da dove si ricava la derivata?
:::

Si ricava da due esecuzioni dello stesso circuito, con l'angolo spostato di un quarto di giro in avanti e poi all'indietro. Il risultato è esatto, benché lo spostamento sia enorme. La ragione sta nella forma semplicissima che l'energia ha lungo ogni singolo angolo.

## L'idea in parole {#idea}

::: idea Pendenza di un'onda nota
Una boa sale e scende su un'onda perfettamente regolare, di cui si conosce soltanto la lunghezza. Si vuole la pendenza dell'acqua in un punto. Si può confrontare l'altezza in due punti vicinissimi, e allora un piccolo errore di lettura rovina tutto. Oppure si misura un quarto di lunghezza d'onda prima e un quarto dopo: su un'onda regolare la differenza fra quelle due altezze è **proporzionale** alla pendenza nel mezzo, e i due valori sono lontani fra loro, quindi facili da distinguere.
:::

L'onda è l'energia in funzione di un angolo, con gli altri fermi. La sua lunghezza è un giro intero, per ogni porta di rotazione.

L'analogia ha due limiti.

- L'onda regolare descrive **un** angolo alla volta. Tutti insieme gli angoli formano un paesaggio con molte valli.
- La boa si legge una volta. Ogni altezza del circuito è una media di molte esecuzioni, e la pendenza eredita la loro incertezza.

## L'esperimento guidato {#esperimento}

Il laboratorio mostra il paesaggio di un circuito a due angoli, costruito per una catena di due spin con $J=1$ e $h=0{,}7$. Le zone blu hanno energia bassa. La discesa segue la pendenza misurata, quaranta passi in tutto.

::: previsione Discesa con poche esecuzioni
Ogni media viene stimata con dieci esecuzioni soltanto, quindi ogni pendenza è molto incerta. Dove arriva la discesa dopo quaranta passi?
( ) Si perde: passi sbagliati portano lontano.
( ) Resta ferma: il rumore copre la pendenza.
(x) Quasi nello stesso fondo delle misure ideali.
( ) Scende più in basso del minimo.
>>> esito
L'energia arriva entro l'uno per cento del minimo, $-1{,}7205$. Gli errori di un passo puntano a caso, e quaranta passi li mediano. È lo stesso fenomeno che fa funzionare l'[addestramento a piccoli lotti](unit:gradiente-e-retropropagazione-3): si spende poco per ogni passo, e se ne fanno molti.
:::

::: laboratorio variazioni
{"vista":"paesaggio","a":2.4,"b":0.4,"passo":0.2,"colpi":0,"campo":0.7,"scelte":[{"nome":"misure ideali","colpi":0,"passo":0.2},{"nome":"dieci esecuzioni","colpi":10,"passo":0.2},{"nome":"passo lungo","colpi":0,"passo":1.5}]}
---
Fai avanzare la discesa con misure ideali, poi con dieci esecuzioni. Porta il passo a $1$: arriva prima? E sopra $1$? Tocca il piano per partire da una zona arancio: quante valli trovi, e hanno tutte la stessa energia?
:::

Con il passo $1$ bastano pochi passi. Con $1{,}5$ la discesa rimbalza da un versante all'altro e può finire altrove: è la stessa condizione sul passo della [discesa ordinaria](unit:derivate-e-studio-di-funzione-4).

## Il formalismo {#formalismo}

**La scelta del circuito.** Un ansatz è un compromesso fra tre richieste: raggiungere lo stato cercato, essere corto, essere facile da regolare. Se ne usano tre famiglie.

| famiglia | come si costruisce | pregio | difetto |
|---|---|---|---|
| adatta alla macchina | strati di giri e di porte native | corta | ignora il problema |
| ispirata alla chimica | spostamenti di uno o due elettroni | raggiunge gli stati giusti | molto lunga |
| ispirata a $H$ | passi di Trotter con angoli liberi | pochi angoli | richiede più strati |

**Due regole di costruzione.** Senza porte a due qubit l'ansatz produce soltanto prodotti, e uno stato fondamentale intrecciato resta irraggiungibile. E un angolo che agisce subito prima di una misura della sua stessa lettera è sprecato: $R_z$ seguita da una misura di $Z$ non cambia nulla.

::: legge Energia lungo un solo angolo
Se l'angolo $\theta$ compare in una sola porta $e^{-i\theta P/2}$, con $P$ stringa di Pauli, l'energia media è un'onda sola:

$$E(\theta)=A+B\cos\theta+C\sin\theta,$$

dove $A$, $B$, $C$ dipendono dagli altri angoli.
:::

::: legge Regola dello spostamento del parametro
Nelle stesse condizioni

$$E'(\theta)=\frac{E(\theta+\tfrac\pi2)-E(\theta-\tfrac\pi2)}2$$

in modo esatto. Se lo stesso angolo comanda più porte, si sposta una porta alla volta e si sommano i contributi.
:::

::: lettura Pendenza da due valori distanti
{"w":436,"h":212,"items":[{"t":"line","p":[19.6,104,416.4,104],"c":"muted","w":1.4},{"t":"poly","pts":[[23.3,104.1],[29.8,111.6],[36.3,119.1],[42.8,126.3],[49.3,133.4],[55.8,140.1],[62.3,146.4],[68.7,152.2],[75.2,157.6],[81.7,162.3],[88.2,166.4],[94.7,169.8],[101.2,172.5],[107.7,174.4],[114.2,175.6],[120.7,176.0],[127.1,175.6],[133.6,174.4],[140.1,172.5],[146.6,169.8],[153.1,166.3],[159.6,162.2],[166.1,157.5],[172.6,152.2],[179.1,146.3],[185.6,140.0],[192.0,133.3],[198.5,126.2],[205.0,119.0],[211.5,111.5],[218.0,104.0],[224.5,96.5],[231.0,89.0],[237.5,81.8],[244.0,74.7],[250.4,68.0],[256.9,61.7],[263.4,55.8],[269.9,50.5],[276.4,45.8],[282.9,41.7],[289.4,38.2],[295.9,35.5],[302.4,33.6],[308.9,32.4],[315.3,32.0],[321.8,32.4],[328.3,33.6],[334.8,35.5],[341.3,38.2],[347.8,41.6],[354.3,45.7],[360.8,50.4],[367.3,55.8],[373.7,61.6],[380.2,67.9],[386.7,74.6],[393.2,81.7],[399.7,88.9],[406.2,96.4],[412.7,103.9]],"c":"muted","w":2.6},{"t":"line","p":[157.8,104,157.8,163.4],"c":"accent","w":1.8,"dash":"4 4","parte":"s"},{"t":"circle","p":[157.8,163.4,6.5],"c":"accent","parte":"s"},{"t":"line","p":[352.6,104,352.6,44.6],"c":"accent","w":1.8,"dash":"4 4","parte":"s"},{"t":"circle","p":[352.6,44.6,6.5],"c":"accent","parte":"s"},{"t":"line","p":[196.3,119.8,314.1,6.9],"c":"force","w":3,"parte":"t"},{"t":"circle","p":[255.2,63.3,6.5],"c":"force","parte":"t"},{"t":"text","p":[243.2,37.3],"s":"pendenza","size":15,"c":"force","a":"end","parte":"t"},{"t":"text","p":[157.8,200],"s":"θ − π/2","size":15,"c":"accent","i":true,"parte":"s"},{"t":"text","p":[352.6,128],"s":"θ + π/2","size":15,"c":"accent","i":true,"parte":"s"},{"t":"text","p":[255.2,124],"s":"θ","size":16,"c":"force","i":true,"parte":"t"}]}
---
$$\parte{t}{E'(\theta)}=\tfrac12\Bigl(\parte{s}{E(\theta+\tfrac\pi2)-E(\theta-\tfrac\pi2)}\Bigr)$$

[t] $E'(\theta)$ : la pendenza nel punto, che nessuno misura direttamente
[s] $E(\theta\pm\tfrac\pi2)$ : due energie medie dello stesso circuito, con un solo angolo cambiato
:::

::: metodo Gradiente di un circuito
1. Per ogni porta con un parametro si preparano due copie del circuito, con quell'angolo spostato di $+90°$ e di $-90°$.
2. Di ciascuna si stima l'energia media, con le letture nelle basi che servono.
3. Metà della differenza è il contributo di quella porta; si sommano le porte con lo stesso angolo.
4. Si aggiorna $\theta\leftarrow\theta-\eta\,\nabla E$.
:::

**Il costo.** Con $p$ porte e $b$ basi di misura un gradiente chiede $2pb$ circuiti, ognuno ripetuto molte volte. La retropropagazione costa invece quanto due valutazioni, qualunque sia $p$. Con mille parametri la differenza è di un fattore mille, e limita la grandezza dei circuiti che si possono addestrare.

::: definizione Altopiano sterile
Un paesaggio ha un **altopiano sterile** se, scegliendo gli angoli a caso, la varianza di ogni derivata cala in modo esponenziale con il numero $n$ dei qubit.
:::

::: legge Varianza della derivata e costo globale
Su $\ket{0\dots0}$ si applica un giro $R_x(\theta_j)$ a ogni qubit, con angoli a caso. Se il costo è $1-\text{Pr}(\text{tutti zero})$, la varianza di ogni derivata è $\tfrac18\bigl(\tfrac38\bigr)^{n-1}$. Se è la media dei costi dei singoli qubit, $1-\tfrac1n\sum_j\text{Pr}(x_j=0)$, è $\tfrac1{8n^2}$.
:::

Una derivata tipica grande $\sigma$ si distingue dal rumore con circa $\tfrac1{\sigma^2}$ esecuzioni. Con venti qubit il costo globale ne chiede un miliardo, quello locale tremila. Lo stesso accade ai circuiti profondi senza struttura, qualunque sia il costo: a furia di mescolare, ogni punto assomiglia alla media.

::: approfondimento Rimedi e loro prezzo
Si parte da angoli vicini a una soluzione semplice, si aggiungono strati poco alla volta, si usano circuiti poco profondi con costi locali, o circuiti costretti da una simmetria. Un articolo del $2025$ su *Nature Communications* osserva però una coincidenza: in quasi tutti i casi in cui si è **dimostrato** che l'altopiano manca, si è trovato anche un metodo ordinario che simula il circuito. La struttura che rende il paesaggio percorribile è spesso la stessa che lo rende calcolabile. Restano fuori le partenze ben scelte e i problemi in cui i dati nascono già quantistici.
:::

## Le dimostrazioni {#dimostrazione}

**L'energia è un'onda sola.** Si scrive il circuito come $W\,e^{-i\theta P/2}\,V$. Sia $\ket\phi=V\ket{0\dots0}$ e $K=W^\dagger HW$. Con $e^{-i\theta P/2}=cI-isP$, $c=\cos\tfrac\theta2$, $s=\sin\tfrac\theta2$,

$$E(\theta)=\bra{\phi}(cI+isP)K(cI-isP)\ket{\phi}=c^2\langle K\rangle+s^2\langle PKP\rangle+cs\,\langle i(PK-KP)\rangle.$$

Le identità $c^2=\tfrac{1+\cos\theta}2$, $s^2=\tfrac{1-\cos\theta}2$, $cs=\tfrac{\sin\theta}2$ danno la forma $A+B\cos\theta+C\sin\theta$. $\square$

**La regola.** Un quarto di giro trasforma $\cos\theta$ in $\mp\sin\theta$ e $\sin\theta$ in $\pm\cos\theta$. Quindi $E(\theta\pm\tfrac\pi2)=A\mp B\sin\theta\pm C\cos\theta$, e metà della differenza è $-B\sin\theta+C\cos\theta=E'(\theta)$. $\square$

**Le due varianze.** $R_x(\theta)\ket0$ dà $0$ con probabilità $\cos^2\tfrac\theta2$. Il costo globale è $1-\prod_j\cos^2\tfrac{\theta_j}2$, e la sua derivata rispetto a $\theta_1$ è $\tfrac12\sin\theta_1\prod_{j\ge2}\cos^2\tfrac{\theta_j}2$, con media zero. La varianza è il prodotto delle medie dei quadrati: $\tfrac14\cdot\tfrac12$ per il primo fattore e $\overline{\cos^4}=\tfrac38$ per ognuno degli altri $n-1$. Nel costo locale la derivata è $\tfrac1{2n}\sin\theta_1$, con varianza $\tfrac1{4n^2}\cdot\tfrac12$. $\square$

## Esempi svolti {#esempi}

::: esempio Gradiente nel punto di partenza
Per la catena di due spin con $h=0{,}7$ il circuito dà $E(a,b)=-\cos^2b-\sin a\,\sin^2b-1{,}4\cos a\,\sin b$. Calcola la pendenza lungo $a$ in $(2{,}4;\,0{,}4)$ con la regola, sapendo che $E(2{,}4+\tfrac\pi2;\,0{,}4)=-0{,}3683$ ed $E(2{,}4-\tfrac\pi2;\,0{,}4)=-1{,}3284$.

**La regola.** $\tfrac{-0{,}3683+1{,}3284}2=0{,}4801$.

**Il controllo.** $\partial_aE=-\cos a\sin^2b+1{,}4\sin a\sin b=0{,}1118+0{,}3683=0{,}4801$. I due valori coincidono in tutte le cifre.
:::

::: esempio Parametro condiviso da due porte
Due qubit partono da $\ket{00}$ e ricevono lo stesso giro $R_y(b)$. Vale $\langle ZZ\rangle=\cos^2b$. Ricava la derivata spostando una porta alla volta, poi tutte e due insieme.

**Una alla volta.** Con angoli diversi $\langle ZZ\rangle=\cos b_1\cos b_0$. Spostando $b_1$: $\tfrac{-\sin b\cos b-\sin b\cos b}2=-\sin b\cos b$. Lo stesso per $b_0$. La somma è $-2\sin b\cos b=-\sin2b$, la derivata giusta.

**Tutte e due.** $\tfrac{\sin^2b-\sin^2b}2=0$. Il metodo fallisce: l'angolo comune produce un'onda di frequenza doppia, e un quarto di giro ne salta metà.
:::

::: esempio Esecuzioni per un gradiente
Un ansatz su otto qubit ha quattro strati, ognuno con un giro $R_y$ e un giro $R_z$ per qubit. L'energia si misura in due basi, con $1000$ esecuzioni ciascuna. Quanto costa un gradiente?

**I parametri.** $8\cdot2\cdot4=64$.

**Le esecuzioni.** $64\cdot2\cdot2\cdot1000=256\,000$. A diecimila esecuzioni al secondo sono ventisei secondi; duecento passi di discesa durano un'ora e mezza.
:::

```qiskit Ampiezza dello spostamento e incertezza
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

rng = np.random.default_rng(3)
J, h, a, b = 1.0, 0.7, 2.4, 0.4

def probabilità(a, b, base):
    qc = QuantumCircuit(2)
    qc.ry(a, 0)
    qc.cx(0, 1)
    qc.ry(b, [0, 1])
    if base == "X":
        qc.h([0, 1])
    return Statevector(qc).probabilities()

segni = {"Z": -J * np.array([1, -1, -1, 1]), "X": -h * np.array([2, 0, 0, -2])}   # valori di 00, 01, 10, 11

def energia(a, b, letture, volte):
    totale = 0
    for base in "ZX":
        conti = rng.multinomial(letture, probabilità(a, b, base), size=volte)
        totale = totale + conti @ segni[base] / letture
    return totale

vera = -np.cos(a) * np.sin(b) ** 2 + 2 * h * np.sin(a) * np.sin(b)
print(f"pendenza vera {vera:.4f}")
print("spostamento   stima media   incertezza")
for s in (0.01, 0.1, 0.5, np.pi / 2):
    d = (energia(a + s, b, 1000, 4000) - energia(a - s, b, 1000, 4000)) / (2 * np.sin(s))
    print(f"{s:8.2f}      {d.mean():8.4f}      {d.std():8.4f}")
>>> uscita
pendenza vera 0.4801
spostamento   stima media   incertezza
    0.01        0.5184        2.8078
    0.10        0.4741        0.2891
    0.50        0.4794        0.0571
    1.57        0.4796        0.0253
```

Tutte le stime sono giuste in media, perché si divide per $2\sin s$. L'incertezza invece è cento volte minore con il quarto di giro: conviene spostarsi il più possibile.

## Gli errori tipici {#errori}

::: errore Derivata numerica con spostamenti piccoli
Il rapporto incrementale con $s=0{,}01$ divide per $0{,}02$ una differenza fatta quasi soltanto di rumore. Con letture casuali più piccolo è lo spostamento, peggiore è la stima.
:::

::: errore Spostamento simultaneo di più porte
La regola vale per una porta alla volta. Un parametro ripetuto chiede tanti spostamenti quante sono le porte che comanda.
:::

::: errore Profondità scambiata per qualità
Aggiungere strati allarga gli stati raggiungibili, e insieme aggiunge rumore, parametri e rischio di altopiano. Spesso un ansatz più corto, costruito sul problema, trova un'energia più bassa.
:::

## Esercizi {#esercizi}

::: esercizio Verifica della regola su un'onda [base]
Sia $E(\theta)=3+2\cos\theta$. Applica la regola dello spostamento in $\theta=30°$ e confronta con la derivata.
>>> soluzione
**I due valori.** $E(120°)=3-1=2$ ed $E(-60°)=3+1=4$.
---
**La regola.** $\tfrac{2-4}2=-1$. La derivata è $-2\sin30°=-1$.
:::

::: esercizio Riconoscimento di un angolo inutile [base]
Un qubit riceve $R_y(\theta_1)$, poi $R_z(\theta_2)$, e si misura $Z$. Quale dei due parametri ha derivata nulla ovunque? E se si misura $X$?
>>> soluzione
**Misura di Z.** $\langle Z\rangle=\cos\theta_1$: $R_z$ cambia soltanto le fasi, e $\theta_2$ è inutile.
---
**Misura di X.** $\langle X\rangle=\sin\theta_1\cos\theta_2$: contano tutti e due.
:::

::: esercizio Costo globale e costo locale [medio]
Con le formule delle due varianze, quante esecuzioni ($\approx1/\sigma^2$) servono per vedere una derivata tipica con $n=5$ e con $n=10$, nei due casi? Da quale numero di qubit il costo locale conviene?
>>> soluzione
**Globale.** $8\cdot(8/3)^{n-1}$: circa $405$ e $55\,000$.
---
**Locale.** $8n^2$: $200$ e $800$.
---
**Il confronto.** Con $n=2,3,4$ il globale chiede circa $21$, $57$, $152$, il locale $32$, $72$, $128$. Il locale conviene da $n=4$.
:::

::: esercizio Minimo di un'onda da tre misure [medio]
Lungo un angolo si misura $E(0)=1$, $E(90°)=-2$, $E(180°)=-3$. Trova $A$, $B$, $C$ e il valore minimo senza alcuna discesa.
>>> soluzione
**I coefficienti.** $A+B=1$ e $A-B=-3$ danno $A=-1$, $B=2$. Da $A+C=-2$ si ha $C=-1$.
---
**Il minimo.** $A-\sqrt{B^2+C^2}=-1-\sqrt5\approx-3{,}24$. Tre misure bastano per saltare direttamente al minimo lungo quell'angolo: ripetendo per ogni angolo a turno si ottiene un metodo che fa a meno del passo $\eta$.
:::

::: esercizio Spostamento arbitrario [avanzato]
Mostra che per ogni $s$ con $\sin s\neq0$ vale $E'(\theta)=\tfrac{E(\theta+s)-E(\theta-s)}{2\sin s}$. Se ogni energia ha la stessa incertezza $\sigma_E$, quale $s$ rende minima quella della derivata?
>>> soluzione
**La formula.** $\cos(\theta+s)-\cos(\theta-s)=-2\sin\theta\sin s$ e $\sin(\theta+s)-\sin(\theta-s)=2\cos\theta\sin s$. Quindi $E(\theta+s)-E(\theta-s)=2\sin s\,(-B\sin\theta+C\cos\theta)$.
---
**L'incertezza.** La differenza ha incertezza $\sqrt2\,\sigma_E$, la derivata $\tfrac{\sigma_E}{\sqrt2\,|\sin s|}$. È minima quando $|\sin s|=1$, cioè $s=\tfrac\pi2$, e vale $\tfrac{\sigma_E}{\sqrt2}$. $\square$
:::

## Hai capito? {#domande}

::: domanda Esattezza della regola
Uno spostamento di $90°$ è molto grande. Per quale ragione la derivata risulta esatta?
( ) Perché tutte le funzioni si comportano così per angoli grandi. | Con una porta ripetuta la stessa formula fallisce.
(x) Perché lungo un angolo l'energia è un'onda sola, di periodo noto. | Due valori opportuni la determinano quanto serve.
( ) Perché le misure quantistiche sono esatte. | Hanno un'incertezza, che passa alla derivata.
:::

::: domanda Rimedio contro un altopiano
Con venti qubit la discesa non si muove dal valore iniziale, qualunque partenza a caso si provi. Quale rimedio agisce sulla causa?
( ) Un passo $\eta$ più lungo. | Moltiplica anche il rumore, e la direzione resta casuale.
(x) Un circuito meno profondo, con una partenza ragionata e un costo locale. | Così la varianza della derivata cala come una potenza di $n$.
( ) Un metodo che confronta soltanto i valori, senza derivate. | Su un altopiano anche le differenze fra i valori sono esponenzialmente piccole.
:::

::: domanda Stati raggiungibili da un ansatz
Un ansatz ha soltanto giri a un qubit, in cinquanta strati. Lo stato fondamentale cercato è intrecciato. Che cosa si trova?
(x) La migliore energia fra gli stati prodotto, sopra quella vera. | Senza porte a due qubit l'intreccio manca.
( ) Un'energia sotto quella vera. | Il principio variazionale lo vieta.
( ) Il minimo vero, perché gli strati sono molti. | Cinquanta giri sullo stesso qubit equivalgono a uno.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lungo ogni angolo l'energia è $A+B\cos\theta+C\sin\theta$.
- La derivata esatta è metà della differenza fra i valori a $+90°$ e $-90°$, una porta alla volta.
- Un gradiente costa due circuiti per porta e per base, molto più della retropropagazione.
- Costi globali e circuiti profondi senza struttura producono altopiani: la pendenza cala in modo esponenziale con i qubit.
:::

**Prima di questa lezione**: [Principio variazionale e VQE](unit:metodi-variazionali-vqe-e-qaoa-1); [Algoritmi di addestramento](unit:gradiente-e-retropropagazione-3); [Decomposizione in angoli di Eulero](unit:porte-a-un-qubit-3).

**Dopo questa lezione**: [QAOA e taglio massimo](unit:metodi-variazionali-vqe-e-qaoa-3).

**Per approfondire**: K. Mitarai, M. Negoro, M. Kitagawa, K. Fujii, «Quantum circuit learning», *Physical Review A*, 2018; M. Schuld e altri, «Evaluating analytic gradients on quantum hardware», *Physical Review A*, 2019; J. R. McClean e altri, «Barren plateaus in quantum neural network training landscapes», *Nature Communications*, 2018; M. Cerezo e altri, «Cost function dependent barren plateaus in shallow parametrized quantum circuits», *Nature Communications*, 2021; M. Cerezo e altri, «Does provable absence of barren plateaus imply classical simulability?», *Nature Communications*, 2025.
