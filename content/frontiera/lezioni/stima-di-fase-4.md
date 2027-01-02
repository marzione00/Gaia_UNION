---
unit: stima-di-fase-4
titolo: Spettri di energia e conteggio quantistico
sottotitolo: Che cosa si legge quando lo stato di partenza mescola più fasi, e tre modi di usarlo
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Bersaglio diverso da un autostato
La stima di fase vuole il bersaglio in uno stato proprio $\ket u$. Per una molecola gli stati propri dell'energia sono proprio ciò che si cerca, e nessuno sa prepararli. Che cosa succede partendo da uno stato qualunque?
:::

Succede qualcosa di molto comodo. Ogni stato è una somma di stati propri, e la lettura ne **sceglie uno**: esce la sua fase, con probabilità uguale al suo peso nella somma, e il bersaglio resta in quello stato. La stima di fase è quindi una misura dell'energia, eseguita con porte.

Con la stessa idea si può costruire un orologio e contare le soluzioni di un problema senza trovarne nessuna.

## L'idea in parole {#idea}

::: idea Un accordo e un orecchio che sente una nota
Un pianista suona un accordo, e un ascoltatore molto particolare ne sente una nota sola, a caso, più spesso quelle suonate forte. Dopo l'ascolto l'accordo è cambiato: continua a vibrare soltanto la corda sentita. Riascoltando esce ancora quella.
:::

Le note sono gli stati propri, il volume è il loro peso, l'altezza è la fase. Per sentire la nota più grave, che per una molecola è l'energia più bassa, conviene suonarla forte: preparare uno stato di partenza che le somigli.

L'analogia ha due limiti.

- L'altezza di una nota si sente esatta. La fase si legge con l'incertezza della [lezione precedente](unit:stima-di-fase-3), che dipende dal numero di controlli.
- Le note hanno un ordine da grave ad acuto. Le fasi stanno su un cerchio, e un'energia troppo alta ricompare dalla parte opposta.

## L'esperimento guidato {#esperimento}

Nel laboratorio lo stato di partenza contiene tre livelli, con pesi diversi. Le linee tratteggiate sono le fasi vere. Il pulsante prepara lo stato e fa una lettura.

::: previsione Proiezione su un autostato
Una lettura indica il livello con fase $0{,}55$, che pesa il $28\%$. Senza preparare di nuovo lo stato, ripeti la stima sullo stesso bersaglio. Che cosa esce?
( ) Un livello a caso, con gli stessi pesi di prima.
(x) Quasi sempre lo stesso livello.
( ) Il livello più pesante, perché era il più probabile.
( ) Nulla: il bersaglio è stato distrutto.
>>> esito
La lettura ha proiettato il bersaglio sullo stato proprio corrispondente, e da lì la fase non cambia più. È una differenza importante rispetto alle misure che distruggono: qui si legge il controllo, e il bersaglio resta disponibile.
:::

::: laboratorio fase
{"vista":"livelli","qubit":6,"livelli":[[0.2,0.64],[0.55,0.28],[0.8,0.08]],"casi":0,"buoni":0,"seme":1,"scelte":[{"nome":"tre livelli","casi":0,"buoni":0,"qubit":6},{"nome":"contare le soluzioni","casi":64,"buoni":5,"qubit":7}]}
---
Riduci i qubit a tre: i tre livelli si distinguono ancora? Poi scegli dal menu il conteggio: le due righe sono i due versi di rotazione del passo di Grover. Cambia il numero di soluzioni e leggi la stima: quanti qubit servono perché sia quasi sempre giusta?
:::

Ogni livello ha il suo gruppo di colonne, alto quanto il suo peso. Aggiungere qubit stringe i gruppi e lascia i pesi come sono.

## Il formalismo {#formalismo}

Scriviamo lo stato di partenza come somma di stati propri, $\ket\psi=\sum_ka_k\ket{u_k}$, con $U\ket{u_k}=e^{2\pi i\varphi_k}\ket{u_k}$. La stima di fase agisce su ogni termine:

$$\ket{0\cdots0}\ket\psi\;\to\;\sum_ka_k\ket{\widetilde\varphi_k}\ket{u_k},$$

dove $\ket{\widetilde\varphi_k}$ è il registro concentrato attorno a $2^t\varphi_k$.

::: legge Proiezione su un livello
Se le fasi sono abbastanza distanti da non confondersi, la lettura cade nel gruppo di $\varphi_k$ con probabilità $|a_k|^2$, e il bersaglio resta in $\ket{u_k}$.
:::

**Energie.** Un sistema con energie $E_k$, lasciato evolvere per un tempo $\tau$, moltiplica ogni livello per $e^{-iE_k\tau/\hbar}$. Prendendo quell'evoluzione come porta $U$, la fase è $\varphi_k=-\tfrac{E_k\tau}{2\pi\hbar}$, a meno di giri interi. Se si sa che le energie stanno in un intervallo largo $W$, si sceglie $\tau<\tfrac{2\pi\hbar}W$, così che due energie diverse non finiscano sulla stessa fase.

Per avere l'energia con errore $\Delta E$ il sistema deve evolvere in tutto per un tempo dell'ordine di $\tfrac{2\pi\hbar}{\Delta E}$, comunque si organizzi il circuito.

**Conteggi.** Il passo $G$ della ricerca di Grover è una [rotazione di $2\theta$](unit:algoritmo-di-grover-2), con $\sin^2\theta=\tfrac MN$. I suoi autovalori sono $e^{\pm2i\theta}$, cioè fasi $\pm\tfrac\theta\pi$. Una stima di fase con $U=G$ le legge.

::: lettura Dalla fase al numero di soluzioni
{"w":460,"h":196,"items":[{"t":"circle","p":[92,104,66],"c":"body"},{"t":"poly","pts":[[158.0,104.0],[157.6,110.9],[156.6,117.7],[154.8,124.4],[152.3,130.8],[149.2,137.0],[145.4,142.8],[141.0,148.2],[136.2,153.0],[130.8,157.4],[125.0,161.2],[118.8,164.3],[112.4,166.8],[105.7,168.6],[98.9,169.6],[92.0,170.0],[85.1,169.6],[78.3,168.6],[71.6,166.8],[65.2,164.3],[59.0,161.2],[53.2,157.4],[47.8,153.0],[43.0,148.2],[38.6,142.8],[34.8,137.0],[31.7,130.8],[29.2,124.4],[27.4,117.7],[26.4,110.9],[26.0,104.0],[26.4,97.1],[27.4,90.3],[29.2,83.6],[31.7,77.2],[34.8,71.0],[38.6,65.2],[43.0,59.8],[47.8,55.0],[53.2,50.6],[59.0,46.8],[65.2,43.7],[71.6,41.2],[78.3,39.4],[85.1,38.4],[92.0,38.0],[98.9,38.4],[105.7,39.4],[112.4,41.2],[118.8,43.7],[125.0,46.8],[130.8,50.6],[136.2,55.0],[141.0,59.8],[145.4,65.2],[149.2,71.0],[152.3,77.2],[154.8,83.6],[156.6,90.3],[157.6,97.1],[158.0,104.0]],"c":"muted","w":1.4},{"t":"arrow","p":[92,104,137.2,55.9],"c":"force","w":3,"parte":"p"},{"t":"text","p":[149.18010899129345,53.888070590186835],"s":"+2θ","size":15,"c":"force","i":true,"a":"start","parte":"p"},{"t":"arrow","p":[92,104,137.2,152.1],"c":"accent","w":3,"parte":"m"},{"t":"text","p":[149.18010899129345,166.11192940981317],"s":"−2θ","size":15,"c":"accent","i":true,"a":"start","parte":"m"},{"t":"line","p":[222,164,446.4,164],"c":"muted","w":1.4},{"t":"rect","p":[240.1,161.7,5,2.3],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[247.0,44.6,5,119.4],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[253.9,159.7,5,4.3],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[405.1,159.7,5,4.3],"c":"accent","r":1.5,"parte":"m"},{"t":"rect","p":[412.0,44.6,5,119.4],"c":"accent","r":1.5,"parte":"m"},{"t":"rect","p":[418.9,161.7,5,2.3],"c":"accent","r":1.5,"parte":"m"},{"t":"text","p":[222,184],"s":"0","size":13.5,"c":"muted"},{"t":"text","p":[442,184],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[332.0,184],"s":"fase letta","size":14,"c":"muted"},{"t":"text","p":[332.0,26],"s":"da qui il numero di soluzioni","size":14.5,"c":"force2","parte":"n"}]}
---
$$\varphi=\parte{p}{+\frac\theta\pi}\ \text{oppure}\ \parte{m}{-\frac\theta\pi}\qquad\Longrightarrow\qquad\parte{n}{M=N\sin^2(\pi\varphi)}$$

[p] $+\tfrac\theta\pi$ : la rotazione in un verso
[m] $-\tfrac\theta\pi$ : la stessa nell'altro verso: esce metà delle volte
[n] $N\sin^2(\pi\varphi)$ : uguale per i due segni, quindi il verso è indifferente
:::

Lo stato uniforme da cui parte la ricerca contiene i due stati propri con pesi uguali, ed è già la preparazione giusta.

::: legge Conteggio quantistico
Con $t$ controlli si usa la scatola $2^t-1$ volte. Con probabilità almeno $\tfrac8{\pi^2}$ il numero stimato dista da quello vero al più $\dfrac{2\pi\sqrt{M(N-M)}}{2^t}+\dfrac{\pi^2N}{2^{2t}}$.
:::

Il conteggio dice anche se una soluzione **esiste**, e quanti passi fare per cercarla. Lo stesso metodo stima la probabilità con cui un circuito qualunque riesce: al posto delle $H$ si mette quel circuito, come nell'[amplificazione](unit:algoritmo-di-grover-4). L'errore scende come l'inverso del numero di usi, invece che come l'inverso della radice.

::: approfondimento Sovrapposizione iniziale nelle molecole
La stima di fase legge l'energia più bassa soltanto se lo stato di partenza la contiene con un peso decente. Per molte molecole un calcolo ordinario approssimato fornisce uno stato con peso vicino a uno. Per sistemi grandi, in cui gli elettroni si influenzano a vicenda in modo forte, quel peso può scendere rapidamente, e trovare una buona partenza è un problema a parte. In generale il calcolo dell'energia minima di un sistema qualunque è considerato difficile anche per le macchine quantistiche: la speranza riguarda i sistemi che la natura stessa porta in fretta al loro stato più basso.
:::

## Le dimostrazioni {#dimostrazione}

**La lettura sceglie.** Il circuito è lineare, e su $\ket{0\cdots0}\ket{u_k}$ dà $\ket{\widetilde\varphi_k}\ket{u_k}$. Sulla somma dà quindi la somma. La probabilità di leggere $y$ è la lunghezza al quadrato di $\sum_ka_k\,c_k(y)\ket{u_k}$, dove $c_k(y)$ è l'ampiezza della lettura $y$ per la fase $\varphi_k$. Gli stati propri con autovalori diversi sono perpendicolari, e i termini si sommano senza interferire: $P(y)=\sum_k|a_k|^2|c_k(y)|^2$. Se per quel $y$ un solo $c_k$ è grande, il bersaglio resta in $\ket{u_k}$, a meno di correzioni piccole. $\square$

**L'errore del conteggio.** Sia $\widetilde\theta=\theta+\eta$ l'angolo letto, con $|\eta|\le\tfrac\pi{2^t}$. Allora

$$\sin^2\widetilde\theta-\sin^2\theta=\sin(2\theta+\eta)\sin\eta.$$

Il modulo è al più $\bigl(\sin2\theta+|\eta|\bigr)|\eta|$. Moltiplicando per $N$, e ricordando che $N\sin2\theta=2N\sin\theta\cos\theta=2\sqrt{M(N-M)}$, si ha la formula della legge. $\square$

## Esempi svolti {#esempi}

::: esempio Energie di due spin accoppiati
Due aghi vicini tendono ad allinearsi, e un campo trasversale li disturba: l'energia è $E=-Z_1Z_0-\tfrac12(X_1+X_0)$, in unità opportune con $\hbar=1$. I livelli esatti sono $\pm1$ e $\pm\sqrt2$. Con $\tau=\tfrac\pi2$ e sei controlli, che cosa si legge per il livello più basso?

**La fase.** $\varphi=-\tfrac{E\tau}{2\pi}=-\tfrac E4$: per $E=-\sqrt2$ è $0{,}3536$.

**La lettura.** $64\cdot0{,}3536\approx22{,}6$: esce soprattutto $23$, che corrisponde a $E=-4\cdot\tfrac{23}{64}\approx-1{,}44$.

**La precisione.** Un posto vale $\tfrac4{64}=0{,}0625$. Ogni controllo in più dimezza questo passo e raddoppia il tempo di evoluzione.
:::

::: esempio Conteggio quantistico di cinque soluzioni
$N=64$, $t=7$, e si legge $y=12$. Quante soluzioni si stimano? Con quanti usi della scatola?

**L'angolo.** $\varphi=\tfrac{12}{128}$, quindi $\pi\varphi\approx16{,}9°$.

**La stima.** $64\sin^216{,}9°\approx5{,}4$: cinque.

**Il costo.** $127$ usi, più delle $64$ prove che bastano a contare tutto a mano. Il vantaggio arriva con $N$ grande: per un conteggio con errore relativo fissato bastano dell'ordine di $\sqrt{\tfrac NM}$ usi.
:::

::: esempio Misure di fase a durate crescenti
Un atomo gira di fase $\nu T$ giri in un tempo $T$, e si vuole sapere di quanto la frequenza $\nu$ del laboratorio è sbagliata, sapendo che lo scarto è sotto mezzo hertz. Interrogandolo per $T=1$ secondo l'errore sulla fase è $0{,}05$ giri. E con durate $1,2,4,8$ secondi?

**Una durata.** $\Delta\nu=0{,}05$ hertz, senza equivoci perché la fase resta sotto mezzo giro.

**Quattro durate.** Con $8$ secondi l'errore è $\tfrac{0{,}05}8\approx0{,}006$ hertz. Gli otto valori possibili si distinguono grazie alle durate brevi.

**La lettura.** È la stima di fase a un controllo solo, con il tempo al posto delle potenze della porta.
:::

```qiskit I livelli di due aghi magnetici
from math import pi, sqrt
import numpy as np
from qiskit import QuantumCircuit
from qiskit.circuit.library import QFTGate, UnitaryGate
from qiskit.quantum_info import SparsePauliOp, Statevector

H = SparsePauliOp(["ZZ", "XI", "IX"], [-1, -0.5, -0.5]).to_matrix()
livelli, stati = np.linalg.eigh(H)
tempo, t = pi / 2, 6

def evolvi(quanto):
    return stati @ np.diag(np.exp(-1j * livelli * quanto)) @ stati.conj().T

qc = QuantumCircuit(t + 2)                          # 0 e 1: gli aghi; da 2 in su: i controlli
qc.h(range(t + 2))
for k in range(t):
    qc.append(UnitaryGate(evolvi(tempo * 2**k)).control(1), [2 + k, 0, 1])
qc.append(QFTGate(t).inverse(), range(2, t + 2))
p = Statevector(qc).probabilities(range(2, t + 2))

print("livelli esatti:", " ".join(f"{e:+.4f}" for e in livelli))
print("pesi nello stato |++>:", " ".join(f"{abs(sum(stati[:, k]) / 2) ** 2:.4f}" for k in range(4)))
for y in np.argsort(-p)[:4]:
    f = y / 2**t
    print(f"lettura {y:2}  probabilità {p[y]:.3f}  energia {-4 * (f - 1 if f > 0.5 else f):+.4f}")

N, M = 64, 5
for t in (5, 7, 9):
    errore = 2 * pi * sqrt(M * (N - M)) / 2**t + pi**2 * N / 4**t
    print(f"contare con {t} controlli: {2**t - 1:3} usi, errore al più {errore:.2f}")
>>> uscita
livelli esatti: -1.4142 -1.0000 +1.0000 +1.4142
pesi nello stato |++>: 0.8536 0.0000 0.0000 0.1464
lettura 23  probabilità 0.528  energia -1.4375
lettura 22  probabilità 0.186  energia -1.3750
lettura 41  probabilità 0.091  energia +1.4375
lettura 24  probabilità 0.039  energia -1.5000
contare con 5 controlli:  31 usi, errore al più 3.99
contare con 7 controlli: 127 usi, errore al più 0.88
contare con 9 controlli: 511 usi, errore al più 0.21
```

Con gli aghi preparati in $\ket{++}$ compaiono due livelli soltanto, i due che quello stato contiene. Le letture si addensano attorno a $-\sqrt2$ l'$85\%$ delle volte e attorno a $+\sqrt2$ nelle altre.

## Gli errori tipici {#errori}

::: errore Media delle energie attesa da una lettura
Ogni lettura dà **un** livello. La media delle letture è l'energia media dello stato, e nessun singolo risultato è obbligato a somigliarle.
:::

::: errore Tempo di evoluzione troppo lungo
Se $\tau$ supera $\tfrac{2\pi\hbar}W$ due energie lontane possono avere la stessa fase. Il risultato è preciso e sbagliato, senza nessun segnale di allarme.
:::

::: errore Conteggio confuso con ricerca
Il conteggio dice quante sono le soluzioni e ne lascia ignota l'identità. Dopo aver contato si sa quanti passi fare, e la ricerca va eseguita a parte.
:::

## Esercizi {#esercizi}

::: esercizio Energia dalla lettura [base]
Nel sistema dei due aghi, con $\tau=\tfrac\pi2$ e $t=6$, escono le letture $16$ e $48$. Quali energie indicano?
>>> soluzione
**Sedici.** $\varphi=\tfrac14$, $E=-4\varphi=-1$.
---
**Quarantotto.** $\varphi=\tfrac34$, cioè $-\tfrac14$ sul cerchio: $E=+1$. La scelta fra $\tfrac34$ e $-\tfrac14$ si fa sapendo che le energie sono al più $2$ in modulo.
:::

::: esercizio Numero di soluzioni dalla lettura [base]
$N=1024$ e $t=8$. Che cosa si stima leggendo $y=8$? E leggendo $y=0$? E $y=248$?
>>> soluzione
**Otto.** $1024\sin^2\tfrac{8\pi}{256}=1024\sin^25{,}625°\approx9{,}8$: circa dieci.
---
**Zero.** Nessuna soluzione, oppure così poche da sfuggire. Con otto controlli la prima lettura diversa da zero vale $0{,}15$ soluzioni.
---
**Duecentoquarantotto.** $256-8$: è l'altro verso di rotazione, e la stima è la stessa di $8$.
:::

::: esercizio Livello di peso ridotto [medio]
Lo stato di partenza contiene il livello più basso con peso $0{,}1$. Quante preparazioni servono per averlo letto almeno una volta con probabilità del $99\%$? Come si riconosce, fra le letture, quella giusta?
>>> soluzione
**Quante.** $0{,}9^n<0{,}01$: $n>\tfrac{\ln0{,}01}{\ln0{,}9}\approx43{,}7$, quindi $44$.
---
**Quale.** Quella con l'energia più bassa, purché si ripeta: una lettura isolata può venire dalle code di un altro livello. Due letture vicine fra loro sono molto più convincenti.
---
**Il prezzo.** Il lavoro cresce come l'inverso del peso. Con l'amplificazione dell'ampiezza come l'inverso della sua radice.
:::

::: esercizio Scelta del tempo di evoluzione [medio]
Le energie di una molecola stanno in un intervallo largo $20$ hartree, l'unità atomica dell'energia. La chimica chiede un errore di $0{,}0016$ hartree. Quante cifre binarie servono? Quante volte agisce la porta con il tempo più lungo permesso?
>>> soluzione
**Le cifre.** Una fase copre $20$ hartree in un giro: serve $\tfrac{20}{2^m}<0{,}0016$, cioè $2^m>12\,500$, e $m=14$.
---
**Le porte.** Con tre controlli in più per la sicurezza $t=17$: $131\,071$ applicazioni. Ciascuna simula l'evoluzione di tutti gli elettroni, e contiene moltissime porte.
:::

::: esercizio Autostati dell'iterazione di Grover [avanzato]
Nella base $\ket B,\ket C$ il passo di Grover è $G=\begin{pmatrix}\cos2\theta&\sin2\theta\\-\sin2\theta&\cos2\theta\end{pmatrix}$. Trova gli stati propri, e dimostra che lo stato uniforme li contiene con lo stesso peso.
>>> soluzione
**Gli stati propri.** Proviamo $\ket{g_\pm}=\tfrac1{\sqrt2}(\ket B\pm i\ket C)$. La prima componente di $G\ket{g_\pm}$ è $\tfrac1{\sqrt2}(\cos2\theta\pm i\sin2\theta)$, la seconda $\tfrac1{\sqrt2}(-\sin2\theta\pm i\cos2\theta)=\tfrac{\pm i}{\sqrt2}(\cos2\theta\pm i\sin2\theta)$: autovalori $e^{\pm2i\theta}$.
---
**Lo stato uniforme.** $\ket u=\sin\theta\ket B+\cos\theta\ket C$. Il prodotto interno con $\ket{g_\pm}$ è $\tfrac1{\sqrt2}(\sin\theta\mp i\cos\theta)$.
---
**I pesi.** Il modulo al quadrato è $\tfrac12(\sin^2\theta+\cos^2\theta)=\tfrac12$ per entrambi. $\square$
:::

## Hai capito? {#domande}

::: domanda Ripetizione della stima sullo stesso registro
Hai fatto una stima di fase e letto un'energia. Perché può essere utile ripeterla subito sullo stesso bersaglio?
(x) Per confermare o affinare il valore, perché il bersaglio è rimasto nello stato proprio. | La seconda lettura cade vicino alla prima.
( ) Per leggere gli altri livelli. | Il bersaglio ne contiene ormai uno solo.
( ) Per riportare il bersaglio allo stato iniziale. | La sovrapposizione di partenza è perduta.
:::

::: domanda Simmetria delle letture nel conteggio
Nel conteggio escono due gruppi di letture, simmetrici. Bisogna sapere quale dei due si è letto?
(x) No, perché il numero di soluzioni dipende da $\sin^2$. | $\theta$ e $-\theta$ danno lo stesso $M$.
( ) Sì, e serve una seconda prova con $S^\dagger$. | Quella serve quando il verso conta.
( ) Sì, altrimenti si scambiano soluzioni e casi sbagliati. | Lo scambio corrisponderebbe a $\theta\to90°-\theta$.
:::

::: domanda Costo della precisione su un'energia
Vuoi dimezzare l'errore su un'energia. Che cosa deve raddoppiare?
( ) Il numero di preparazioni. | Serve a trovare il livello giusto, e a proteggersi dalle code.
( ) Il numero di qubit di controllo. | Ne basta uno in più.
(x) Il tempo totale di evoluzione dentro una singola esecuzione. | L'errore è circa $\tfrac{2\pi\hbar}{\text{tempo}}$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Su una somma di stati propri la stima di fase ne sceglie uno, con probabilità uguale al peso, e ne dice la fase.
- Con $U=e^{-iE\tau/\hbar}$ si leggono energie; il tempo $\tau$ va scelto perché non facciano un giro intero.
- Con il passo di Grover si contano le soluzioni: $M=N\sin^2\pi\varphi$.
- Serve una buona partenza: il livello cercato deve avere un peso decente.
:::

**Prima di questa lezione**: [Precisione della stima](unit:stima-di-fase-3); [Interpretazione geometrica](unit:algoritmo-di-grover-2).

**Dopo questa lezione**: [Fattorizzazione e ricerca del periodo](unit:algoritmo-di-shor-1); [Hamiltoniana e livelli di energia](unit:simulazione-quantistica-1); [Principio variazionale e VQE](unit:metodi-variazionali-vqe-e-qaoa-1).

**Per approfondire**: D. S. Abrams, S. Lloyd, «Quantum algorithm providing exponential speed increase for finding eigenvalues and eigenvectors», 1999; G. Brassard, P. Høyer, A. Tapp, «Quantum counting», 1998; A. Aspuru-Guzik, A. D. Dutoi, P. J. Love, M. Head-Gordon, «Simulated quantum computation of molecular energies», 2005.
