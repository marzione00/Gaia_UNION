---
unit: metodi-variazionali-vqe-e-qaoa-3
titolo: QAOA e taglio massimo
sottotitolo: Dividere una rete in due gruppi con il maggior numero di legami spezzati, usando fasi e mescolamenti alternati
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Taglio massimo di un grafo
Otto antenne si disturbano a coppie quando trasmettono sulla stessa frequenza, e le frequenze sono due. Come si assegnano perché le coppie disturbate siano il meno possibile? Le antenne sono i nodi di un [grafo](unit:grafi-e-alberi-1), i disturbi gli archi. Ogni assegnazione divide i nodi in due gruppi e **taglia** gli archi fra un gruppo e l'altro: si vuole tagliarne il più possibile.
:::

Le divisioni di $n$ nodi sono $2^n$, e trovare la migliore è un problema [NP-completo](unit:p-np-e-np-completezza-3) nella sua versione con soglia. Nel $2014$ Edward Farhi, Jeffrey Goldstone e Sam Gutmann proposero un circuito che prepara tutte le divisioni insieme e poi favorisce quelle con molti tagli: il **QAOA**, algoritmo quantistico di ottimizzazione approssimata.

## L'idea in parole {#idea}

::: idea Orologi e scambi fra vicini
Ogni divisione possiede un orologio con una sola lancetta, e all'inizio tutte segnano la stessa ora. A ogni turno accadono due cose. Prima ciascun orologio avanza di un tratto **proporzionale ai tagli** della sua divisione. Poi ogni divisione mescola la propria lancetta con quelle delle vicine, cioè delle divisioni che differiscono per un nodo solo. Dove le lancette arrivano d'accordo si sommano, dove arrivano contrarie si cancellano. Se le durate dei due momenti sono scelte bene, l'accordo si forma sulle divisioni migliori.
:::

Le lancette sono le ampiezze, l'avanzamento è una fase, il mescolamento è un giro di ogni qubit.

L'analogia ha due limiti.

- Gli orologi si potrebbero guardare tutti. Una misura mostra una divisione sola, e le lancette si deducono da molte ripetizioni.
- L'accordo perfetto sulla migliore non è garantito. Con pochi turni si ottiene una preferenza, e quanto sia forte dipende dal grafo.

## L'esperimento guidato {#esperimento}

Il laboratorio disegna un grafo e, accanto, la probabilità di ogni numero di archi tagliati. Le colonne grigie descrivono la scelta a caso, quelle colorate il circuito.

::: previsione QAOA a uno strato su un anello
Sei nodi in cerchio, sei archi. Alternando i gruppi si tagliano tutti. A caso se ne tagliano in media tre. Quanti ne taglia in media il circuito con un solo strato e gli angoli migliori?
( ) Tre: uno strato solo non basta a imparare qualcosa.
(x) Quattro e mezzo.
( ) Cinque.
( ) Sei: il problema è facile.
>>> esito
Quattro e mezzo, i tre quarti. Ogni arco viene giudicato guardando soltanto i nodi accanto, e da così vicino nessuno sa se il cerchio si chiude in modo regolare. Con due strati la media sale a cinque, con tre arriva a sei: lo sguardo si allarga di un nodo per strato, finché abbraccia tutto l'anello.
:::

::: laboratorio variazioni
{"vista":"taglio","grafo":"anello","strati":1,"gamma":0.3,"beta":0.2,"scelte":[{"nome":"anello di sei","grafo":"anello"},{"nome":"anello di cinque","grafo":"dispari"},{"nome":"quadrato con tetto","grafo":"casa"},{"nome":"cubo","grafo":"cubo"}]}
---
Cerca a mano gli angoli migliori, poi chiedili al laboratorio. Aggiungi strati uno alla volta. Ripeti con l'anello dispari e con il cubo: su quale grafo un solo strato rende meno?
:::

Sull'anello il migliore angolo del taglio è $\gamma=45°$, quello del mescolamento $\beta=22{,}5°$, con sei nodi come con sei milioni. È un fatto utile: gli angoli si possono cercare su un grafo piccolo e riusare su uno grande dello stesso tipo.

## Il formalismo {#formalismo}

Un nodo è un qubit, e il suo valore dice in quale gruppo sta. Un arco fra $a$ e $b$ è tagliato quando $x_a\neq x_b$, cioè quando $Z_aZ_b$ vale $-1$.

::: definizione Operatore di costo e operatore di mescolamento
Il numero degli archi tagliati è la grandezza $C=\sum_{(a,b)}\tfrac{1-Z_aZ_b}2$, l'**operatore di costo**. L'**operatore di mescolamento** è $B=\sum_qX_q$: sposta ogni divisione verso quelle che differiscono per un nodo.
:::

::: lettura Strati alternati di fase e mescolamento
{"w":436,"h":192,"items":[{"t":"line","p":[22,40,424,40],"c":"muted","w":1.8},{"t":"rect","p":[34.0,24,32,32],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[50,46],"s":"H","size":17,"c":"ax","i":true},{"t":"line","p":[22,88,424,88],"c":"muted","w":1.8},{"t":"rect","p":[34.0,72,32,32],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[50,94],"s":"H","size":17,"c":"ax","i":true},{"t":"line","p":[22,136,424,136],"c":"muted","w":1.8},{"t":"rect","p":[34.0,120,32,32],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[50,142],"s":"H","size":17,"c":"ax","i":true},{"t":"rect","p":[92,22,76,132],"c":"force","r":6,"vuoto":true,"parte":"t"},{"t":"text","p":[130,94],"s":"γ₁","size":21,"c":"force","i":true,"parte":"t"},{"t":"rect","p":[181.0,24,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[200,46],"s":"β₁","size":17,"c":"ax","i":true,"parte":"g"},{"t":"rect","p":[181.0,72,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[200,94],"s":"β₁","size":17,"c":"ax","i":true,"parte":"g"},{"t":"rect","p":[181.0,120,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[200,142],"s":"β₁","size":17,"c":"ax","i":true,"parte":"g"},{"t":"rect","p":[252,22,76,132],"c":"force","r":6,"vuoto":true,"parte":"t"},{"t":"text","p":[290,94],"s":"γ₂","size":21,"c":"force","i":true,"parte":"t"},{"t":"rect","p":[341.0,24,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[360,46],"s":"β₂","size":17,"c":"ax","i":true,"parte":"g"},{"t":"rect","p":[341.0,72,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[360,94],"s":"β₂","size":17,"c":"ax","i":true,"parte":"g"},{"t":"rect","p":[341.0,120,38,32],"c":"accent","r":6,"vuoto":true,"parte":"g"},{"t":"text","p":[360,142],"s":"β₂","size":17,"c":"ax","i":true,"parte":"g"},{"t":"text","p":[130,180],"s":"fase secondo il taglio","size":14.5,"c":"force","parte":"t"},{"t":"text","p":[330,180],"s":"giro di ogni qubit","size":14.5,"c":"accent","parte":"g"}]}
---
$$\ket{\gamma,\beta}=\parte{g}{e^{-i\beta_pB}}\,\parte{t}{e^{-i\gamma_pC}}\cdots\parte{g}{e^{-i\beta_1B}}\,\parte{t}{e^{-i\gamma_1C}}\,\ket{+\cdots+}$$

[t] $e^{-i\gamma C}$ : ogni divisione riceve la fase $e^{-i\gamma\cdot\text{tagli}}$: le probabilità restano ferme
[g] $e^{-i\beta B}$ : un giro $R_x(2\beta)$ su ogni qubit: le fasi diventano differenze di probabilità
:::

Per ogni arco la fase è una porta a due qubit, $R_{zz}(-\gamma)$, cioè due CNOT con un giro in mezzo, come nella [lezione sui circuiti](unit:simulazione-quantistica-3). Un grafo con $m$ archi e $p$ strati costa $2mp$ CNOT e ha $2p$ parametri soltanto.

::: metodo QAOA, ottimizzazione quantistica approssimata
1. Si traduce il problema in un costo $C$ fatto di $Z$ e di prodotti di $Z$.
2. Si sceglie il numero degli strati $p$ e si cercano gli angoli che rendono massima $\bra{\gamma,\beta}C\ket{\gamma,\beta}$.
3. Con quegli angoli si esegue il circuito molte volte e si contano i tagli di ogni lettura.
4. Si tiene la lettura migliore: contare i tagli di una divisione è immediato.
:::

::: legge Taglio medio con un solo strato
In un grafo senza triangoli, dove ogni nodo ha $d$ vicini, un arco è tagliato con probabilità

$$\frac12+\frac12\,\sin4\beta\,\sin\gamma\,\cos^{d-1}\gamma.$$

Il massimo è $\tfrac34$ per $d=2$ e $\tfrac12+\tfrac1{3\sqrt3}\approx0{,}692$ per $d=3$.
:::

**Più strati.** Con $p$ strati il destino di un arco dipende soltanto dai nodi a distanza al più $p$. Sugli anelli la frazione tagliata arriva a $\tfrac{2p+1}{2p+2}$, finché l'anello ha almeno $2p+2$ nodi. Per $p$ infinito il metodo raggiunge sempre il massimo, e quanto debba essere grande $p$ in pratica resta da scoprire caso per caso.

**Il confronto con i metodi ordinari.** Scegliere a caso taglia la metà degli archi. L'algoritmo di Michel Goemans e David Williamson, del $1995$, garantisce in tempo polinomiale almeno lo $0{,}878$ del massimo, su qualunque grafo. Sui grafi con tre vicini per nodo un solo strato di QAOA garantisce lo $0{,}692$. Il vantaggio, se c'è, va cercato con più strati e su problemi scelti, e si misura con esperimenti: una dimostrazione generale manca.

::: approfondimento Sequenze a bassa autocorrelazione
Il caso più studiato finora è una fila di $n$ segni $\pm1$ che somigli il meno possibile a sé stessa quando la si fa scorrere: serve ai radar, ed è difficilissima da trovare. Nel $2024$ un gruppo guidato da Ruslan Shaydulin ha misurato, con simulazioni fino a $40$ qubit, che il QAOA con angoli fissi trova la soluzione in un tempo che cresce come $1{,}46^n$. Unito alla [ricerca di Grover](unit:algoritmo-di-grover-3) scende a $1{,}21^n$, contro $1{,}34^n$ del miglior metodo ordinario noto. Sono crescite ricavate da casi piccoli e prolungate: indicano una promessa, e richiedono macchine con la correzione degli errori.
:::

## Le dimostrazioni {#dimostrazione}

**Il mescolamento visto da un arco.** Serve $\langle Z_aZ_b\rangle$ alla fine. Da $e^{i\beta X}Ze^{-i\beta X}=\cos2\beta\,Z+\sin2\beta\,Y$, con $c=\cos2\beta$ e $s=\sin2\beta$,

$$Z_aZ_b\;\to\;c^2Z_aZ_b+cs\,(Z_aY_b+Y_aZ_b)+s^2Y_aY_b.$$

**La fase vista da un arco.** Le fasi sono $e^{i\gamma Z_uZ_v/2}$, una per arco, a meno di un fattore comune. Quelle che non toccano il qubit $b$ si scambiano con $Z_aY_b$ e spariscono. Ogni arco $(b,v)$ trasforma invece $Y_b$ in $Y_b(\cos\gamma+i\sin\gamma\,Z_bZ_v)$. Sullo stato $\ket{+\cdots+}$ contano soltanto le stringhe di $X$. In $Z_aY_b\prod_v(\cos\gamma+i\sin\gamma\,Z_bZ_v)$ ne nasce una sola: si prende il seno dall'arco $(b,a)$, che cancella $Z_a$, e il coseno dagli altri $d-1$. Poiché $iY_bZ_b=-X_b$, il risultato è $-\sin\gamma\cos^{d-1}\gamma$. Lo stesso vale per $Y_aZ_b$.

**Gli altri due termini.** $Z_aZ_b$ si scambia con le fasi e su $\ket{+\cdots+}$ vale zero. $Y_aY_b$ darebbe una stringa di $X$ soltanto con un vicino in comune fra $a$ e $b$, cioè con un triangolo. Resta $\langle Z_aZ_b\rangle=-2cs\,\sin\gamma\cos^{d-1}\gamma=-\sin4\beta\,\sin\gamma\cos^{d-1}\gamma$, e la probabilità del taglio è $\tfrac{1-\langle Z_aZ_b\rangle}2$. $\square$

## Esempi svolti {#esempi}

::: esempio Taglio massimo di un grafo con un triangolo
Cinque nodi e sei archi: $01$, $12$, $23$, $30$ formano un quadrato, $24$ e $34$ un tetto. Quanti archi taglia la divisione $x_4x_3x_2x_1x_0=00101$? È la migliore?

**Il conto.** Nel gruppo $1$ stanno i nodi $0$ e $2$. Sono tagliati $01$, $12$, $23$, $30$ e $24$: cinque archi. Resta intero $34$.

**Il massimo.** I nodi $2$, $3$, $4$ formano un triangolo: con due gruppi, due di loro stanno insieme. Almeno un arco resta intero, e cinque è il massimo.
:::

::: esempio Angoli migliori per tre vicini
Ricava il massimo di $\tfrac12+\tfrac12\sin4\beta\sin\gamma\cos^2\gamma$.

**Il mescolamento.** $\sin4\beta=1$ con $\beta=22{,}5°$.

**La fase.** La derivata di $\sin\gamma\cos^2\gamma$ è $\cos\gamma\,(\cos^2\gamma-2\sin^2\gamma)$: si annulla per $\tan\gamma=\tfrac1{\sqrt2}$, cioè $\gamma\approx35{,}3°$. Lì $\sin\gamma=\tfrac1{\sqrt3}$, $\cos^2\gamma=\tfrac23$, e il valore è $\tfrac12+\tfrac1{3\sqrt3}\approx0{,}692$.

**Sul cubo.** Dodici archi: in media ne taglia $8{,}31$, mentre la divisione a scacchi li taglia tutti.
:::

::: esempio Dalla media alla migliore lettura
Sull'anello di sei nodi uno strato dà il taglio massimo nel $28{,}5\%$ delle letture. Quante letture servono per vederlo almeno una volta con probabilità del $99\%$? E scegliendo a caso?

**Con il circuito.** $0{,}715^k\le0{,}01$ dà $k\ge13{,}7$: quattordici.

**A caso.** Le divisioni ottime sono due su $64$: $\left(\tfrac{62}{64}\right)^k\le0{,}01$ dà $146$. La media dice poco: conta quanto spesso compare la lettura migliore.
:::

```qiskit QAOA a uno strato su due grafi
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

anello = [(k, (k + 1) % 6) for k in range(6)]
cubo = [(a, a ^ (1 << b)) for a in range(8) for b in range(3) if a < a ^ (1 << b)]

def tagli(n, archi):
    x = np.arange(2**n)
    return sum(((x >> a) ^ (x >> b)) & 1 for a, b in archi)

def qaoa(n, archi, gamma, beta):
    qc = QuantumCircuit(n)
    qc.h(range(n))
    for g, b in zip(gamma, beta):
        for u, v in archi:
            qc.rzz(-g, u, v)          # una fase e^(-iγ) se l'arco è tagliato
        qc.rx(2 * b, range(n))
    return Statevector(qc).probabilities()

griglia = np.radians(np.arange(2.5, 90, 2.5))
for nome, n, archi in (("anello", 6, anello), ("cubo", 8, cubo)):
    T = tagli(n, archi)
    media, g, b = max((qaoa(n, archi, [g], [b]) @ T, g, b) for g in griglia for b in griglia[:17])
    p = qaoa(n, archi, [g], [b])
    print(f"{nome}: a caso {T.mean():.1f}, QAOA {media:.3f} su {T.max()}, "
          f"γ = {np.degrees(g):.1f}°, β = {np.degrees(b):.1f}°, massimo nel {100 * p[T == T.max()].sum():.1f}%")
>>> uscita
anello: a caso 3.0, QAOA 4.500 su 6, γ = 45.0°, β = 22.5°, massimo nel 28.5%
cubo: a caso 6.0, QAOA 8.309 su 12, γ = 35.0°, β = 22.5°, massimo nel 18.6%
```

La ricerca sulla griglia ritrova gli angoli della formula. Sul cubo il massimo a caso esce in due letture su $256$, con uno strato in quasi una su cinque.

## Gli errori tipici {#errori}

::: errore Fase scambiata per selezione
$e^{-i\gamma C}$ da solo moltiplica ogni ampiezza per un numero di modulo $1$, e lascia ferme tutte le probabilità. La preferenza nasce soltanto dopo il mescolamento.
:::

::: errore Media confusa con il risultato
Il risultato del QAOA è la **migliore** divisione letta. Una media di $8{,}31$ su dodici è compatibile con letture che tagliano dodici archi una volta su cinque.
:::

::: errore Confronto con il solo caso
Battere la scelta a caso è facile. Un confronto onesto usa l'algoritmo di Goemans e Williamson, o una buona ricerca locale, con lo stesso tempo a disposizione.
:::

## Esercizi {#esercizi}

::: esercizio Porte per il cubo [base]
Il cubo ha otto nodi e dodici archi. Quanti CNOT, quanti giri $R_z$ e quanti giri $R_x$ usa il QAOA con tre strati? Quanti parametri si regolano?
>>> soluzione
**Le porte.** Per strato $24$ CNOT, $12$ giri $R_z$, $8$ giri $R_x$. In tre strati $72$, $36$ e $24$.
---
**I parametri.** Sei: tre $\gamma$ e tre $\beta$. Aggiungendo nodi restano sei.
:::

::: esercizio Costo di una coppia di nodi [base]
Un grafo ha due nodi e un arco. Con $d=1$ la formula dà $\tfrac12+\tfrac12\sin4\beta\sin\gamma$. Per quali angoli il taglio è sicuro? Quale stato si ottiene?
>>> soluzione
**Gli angoli.** $\gamma=90°$ e $\beta=22{,}5°$: la probabilità è $1$.
---
**Lo stato.** Le letture possibili sono $01$ e $10$. Scambiando i due valori il problema resta uguale, e così lo stato: è $\tfrac{\ket{01}+\ket{10}}{\sqrt2}$, a meno di una fase globale.
:::

::: esercizio Strati e guasti [medio]
Sul cubo il taglio massimo esce nel $18{,}6\%$ dei casi con uno strato e nell'$87{,}2\%$ con tre. Ogni CNOT sbaglia una volta su duecento, e un'esecuzione guasta vale quanto una a caso. Quale numero di strati rende di più?
>>> soluzione
**Esecuzioni intatte.** $0{,}995^{24}\approx0{,}887$ e $0{,}995^{72}\approx0{,}697$.
---
**Il rendimento.** A caso si vince $\tfrac2{256}=0{,}8\%$. Uno strato: $0{,}887\cdot0{,}186+0{,}113\cdot0{,}008\approx16{,}6\%$. Tre strati: $0{,}697\cdot0{,}872+0{,}303\cdot0{,}008\approx61\%$.
---
**La conclusione.** Qui conviene andare in profondità. Con un errore dieci volte peggiore i tre strati terminano intatti nel $2{,}5\%$ dei casi, e vince lo strato solo.
:::

::: esercizio Taglio massimo pesato [medio]
Gli archi hanno pesi $w_{ab}$ e si vuole tagliare il peso più grande. Come cambiano $C$ e il circuito? Con pesi $1$ e $\sqrt2$, la probabilità è ancora periodica in $\gamma$?
>>> soluzione
**Costo e circuito.** $C=\sum w_{ab}\tfrac{1-Z_aZ_b}2$, e ogni arco riceve $R_{zz}(-w_{ab}\gamma)$. Il numero delle porte è lo stesso.
---
**La periodicità.** Con pesi interi le fasi tornano dopo un giro. Con $1$ e $\sqrt2$ i due periodi sono incommensurabili e la probabilità smette di ripetersi. La ricerca di $\gamma$ va fatta su un intervallo più ampio.
:::

::: esercizio Limite dovuto alla distanza [avanzato]
Con $p$ strati la probabilità di tagliare un arco dipende soltanto dai nodi a distanza al più $p$. Mostra che su un anello con un numero **pari** e grande di nodi la frazione tagliata non supera $\tfrac{2p+2}{2p+3}$.
>>> soluzione
**Lo stesso paesaggio.** Intorno a un arco si vedono $2p+2$ nodi in fila. In ogni anello con almeno $2p+2$ nodi quella fila è la stessa, quindi la probabilità $q$ del taglio è la stessa per ogni arco e per ogni anello di quel tipo.
---
**Un anello dispari.** Con $2p+3$ nodi, numero dispari, almeno un arco resta intero: il taglio medio $q(2p+3)$ è al più $2p+2$. Quindi $q\le\tfrac{2p+2}{2p+3}$, anche sugli anelli pari. Per $p=1$ dà $0{,}8$, e il valore raggiunto è $0{,}75$. $\square$
:::

## Hai capito? {#domande}

::: domanda Effetto della sola fase
Si prepara $\ket{+\cdots+}$, si applica $e^{-i\gamma C}$ e si misura subito. Che cosa si osserva?
( ) Esce sempre la divisione migliore, se $\gamma$ è scelto bene. | Nessun $\gamma$ cambia i moduli delle ampiezze.
(x) Tutte le divisioni escono con la stessa probabilità. | Una fase cambia la direzione delle ampiezze e lascia i moduli.
( ) Le divisioni con molti tagli escono più spesso. | Occorre prima il mescolamento, che trasforma le fasi in probabilità.
:::

::: domanda Garanzie note
Un articolo riporta che il QAOA con un solo strato, sui grafi con tre vicini per nodo, garantisce lo $0{,}692$ del massimo. Come si confronta con i metodi ordinari?
( ) È il risultato migliore dimostrato finora. | Goemans e Williamson garantiscono di più, dal 1995.
(x) Un algoritmo ordinario garantisce lo $0{,}878$ in tempo polinomiale. | Un vantaggio va cercato con più strati e su problemi particolari.
( ) Il confronto è impossibile: uno è quantistico e gli altri no. | Tutti producono una divisione, e i tagli si contano.
:::

::: domanda Trasferimento degli angoli
Gli angoli migliori per un anello di $10$ nodi, con due strati, si usano su un anello di $1000$ nodi. Che cosa succede?
( ) Vanno divisi per cento. | L'angolo riguarda ogni singolo arco, e il loro numero è irrilevante.
( ) Rendono cento volte meno. | La frazione per arco resta la stessa: cresce il numero degli archi.
(x) Rendono la stessa frazione di archi tagliati. | Ogni arco vede soltanto i nodi vicini, e quelli sono uguali.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il costo è una somma di $\tfrac{1-Z_aZ_b}2$: un arco tagliato vale uno.
- Uno strato dà una fase secondo i tagli e poi mescola le divisioni vicine.
- Con uno strato e senza triangoli: $\tfrac12+\tfrac12\sin4\beta\sin\gamma\cos^{d-1}\gamma$.
- Con $p$ strati un arco vede a distanza $p$; il confronto va fatto con i migliori metodi ordinari.
:::

**Prima di questa lezione**: [Ansatz e regola dello spostamento](unit:metodi-variazionali-vqe-e-qaoa-2); [Circuiti per l'evoluzione temporale](unit:simulazione-quantistica-3); [Grafi e cammini euleriani](unit:grafi-e-alberi-1).

**Dopo questa lezione**: [Mitigazione del rumore e limiti](unit:metodi-variazionali-vqe-e-qaoa-4).

**Per approfondire**: E. Farhi, J. Goldstone, S. Gutmann, «A quantum approximate optimization algorithm», arXiv:1411.4028, 2014; M. X. Goemans, D. P. Williamson, «Improved approximation algorithms for maximum cut and satisfiability problems using semidefinite programming», *Journal of the ACM*, 1995; R. Shaydulin e altri, «Evidence of scaling advantage for the quantum approximate optimization algorithm on a classically intractable problem», *Science Advances*, 2024.
