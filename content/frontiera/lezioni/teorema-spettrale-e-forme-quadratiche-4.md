---
unit: teorema-spettrale-e-forme-quadratiche-4
titolo: Modi normali, inerzia, covarianza
sottotitolo: Gli stessi assi principali in tre mondi diversi
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Riduzione di due variabili a una
Quattro studenti hanno preso in matematica e in fisica i voti $(9,9)$, $(3,3)$, $(7,5)$, $(5,7)$. Si vuole descrivere ciascuno con un numero solo, perdendo il meno possibile delle differenze fra loro. Si può scegliere il voto di matematica, quello di fisica, la media, la differenza. Quale combinazione conserva di più?
:::

La domanda è identica, nella sostanza, a due altre che sembrano lontane: con quale movimento vibra più lentamente una catena di masse e molle, e attorno a quale asse un oggetto si lascia girare con meno sforzo. In tutti e tre i casi c'è una matrice simmetrica, e la risposta è uno dei suoi assi. Cambia soltanto che cosa misurano gli autovalori: una varianza, una frequenza al quadrato, un momento d'inerzia.

## L'idea in parole {#idea}

::: idea Un sistema di cose legate diventa un insieme di cose separate
Due masse unite da una molla si influenzano a vicenda, e seguirle una per una è complicato. Esistono però movimenti d'insieme che si ripetono uguali a se stessi: le due masse avanti e indietro insieme, oppure una verso l'altra. Ogni movimento possibile è una sovrapposizione di questi, e ciascuno va per conto suo. Trovare gli assi principali significa trovare le combinazioni che non si disturbano.
:::

In un'orchestra si può ascoltare ogni strumento separatamente, benché all'orecchio arrivi una sola onda. I modi di vibrare sono gli strumenti, il movimento osservato è la musica.

L'analogia ha due limiti.

- Gli strumenti si riconoscono dal timbro. I modi si riconoscono dalla forma del movimento, e per trovarli bisogna calcolare gli autovettori.
- Gli strumenti restano separati anche quando suonano forte. I modi si separano finché le molle seguono la legge lineare; con oscillazioni ampie cominciano a scambiarsi energia.

## L'esperimento guidato {#esperimento}

::: previsione Modi simmetrico e antisimmetrico
Due masse uguali stanno in fila fra due pareti, collegate da tre molle uguali. In quale movimento oscillano più lentamente?
(x) Quando si muovono insieme, nello stesso verso.
( ) Quando si muovono in versi opposti.
( ) La frequenza è la stessa, perché molle e masse sono uguali.
( ) Dipende da quanto le si sposta all'inizio.
>>> esito
Muovendosi insieme la molla centrale resta della stessa lunghezza, e a richiamare le masse ci sono soltanto le due esterne. In opposizione la molla centrale si deforma il doppio e aggiunge forza: l'oscillazione è più rapida. L'energia elastica è $\tfrac k2(2x^2-2xy+2y^2)$, con matrice $\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$ e autovalori $1$ e $3$.
:::

::: laboratorio trasformazioni
{"vista":"forma","matrice":[[2,-1],[-1,2]]}
---
Le linee di livello sono energie uguali, con $x$ e $y$ gli spostamenti delle due masse. Lungo quale asse la valle è più dolce? Riduci il termine misto verso zero, cioè indebolisci la molla centrale, e osserva i due autovalori avvicinarsi.
:::

La valle è dolce lungo $(1,1)$, il movimento concorde, e ripida lungo $(1,-1)$. Una molla centrale debolissima lascia quasi uguali le due frequenze, e allora accade un fenomeno curioso: se si sposta una massa sola, l'oscillazione passa lentamente all'altra e poi ritorna. È il **battimento**, e nasce dalla sovrapposizione di due modi con frequenze vicine. Due pendoli appesi allo stesso filo lo mostrano bene.

## Il formalismo {#formalismo}

**Nuvole di dati.** Siano $\vect{x}_1,\dots,\vect{x}_N$ dei dati con $n$ componenti e $\bar{\vect{x}}$ la loro media.

::: definizione Matrice di covarianza
La **matrice di covarianza** è $C=\dfrac1N\sum_{i=1}^{N}(\vect{x}_i-\bar{\vect{x}})(\vect{x}_i-\bar{\vect{x}})^{\mathsf T}$. Sulla diagonale ci sono le varianze delle singole variabili, fuori le covarianze.
:::

::: legge Componenti principali
La varianza dei dati lungo una direzione $\vect{u}$ di lunghezza uno è $\vect{u}^{\mathsf T}C\vect{u}$. È massima lungo l'autovettore di $C$ con l'autovalore più grande, $\lambda_1$, che si chiama **prima componente principale**. La somma degli autovalori è la varianza totale, e $\tfrac{\lambda_1}{\lambda_1+\dots+\lambda_n}$ è la quota spiegata dalla prima.
:::

::: lettura Quanto si allarga la nuvola in ogni direzione
{"w":430,"h":250,"items":[{"t":"line","p":[53.0,216.5,375.0,55.5],"c":"force","w":1.6,"dash":true,"parte":"m"},{"t":"line","p":[248.9,205.8,179.1,66.2],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[160.3,122.6,176.4,154.8],"c":"force3","w":1.8,"parte":"p"},{"t":"line","p":[220.7,95.8,235.5,125.3],"c":"force3","w":1.8,"parte":"p"},{"t":"line","p":[301.2,62.2,313.3,86.4],"c":"force3","w":1.8,"parte":"p"},{"t":"line","p":[137.5,204.4,125.5,180.3],"c":"force3","w":1.8,"parte":"p"},{"t":"circle","p":[95.9,181.6,4.6],"c":"force2"},{"t":"circle","p":[137.5,204.4,4.6],"c":"force2"},{"t":"circle","p":[130.8,150.8,4.6],"c":"force2"},{"t":"circle","p":[163.0,168.2,4.6],"c":"force2"},{"t":"circle","p":[160.3,122.6,4.6],"c":"force2"},{"t":"circle","p":[204.6,177.6,4.6],"c":"force2"},{"t":"circle","p":[199.2,126.6,4.6],"c":"force2"},{"t":"circle","p":[227.4,149.4,4.6],"c":"force2"},{"t":"circle","p":[220.7,95.8,4.6],"c":"force2"},{"t":"circle","p":[252.9,126.6,4.6],"c":"force2"},{"t":"circle","p":[281.1,142.7,4.6],"c":"force2"},{"t":"circle","p":[266.3,86.4,4.6],"c":"force2"},{"t":"circle","p":[303.9,107.8,4.6],"c":"force2"},{"t":"circle","p":[301.2,62.2,4.6],"c":"force2"},{"t":"circle","p":[333.4,86.4,4.6],"c":"force2"},{"t":"circle","p":[176.4,154.8,3.4],"c":"force3","parte":"p"},{"t":"circle","p":[235.5,125.3,3.4],"c":"force3","parte":"p"},{"t":"circle","p":[313.3,86.4,3.4],"c":"force3","parte":"p"},{"t":"circle","p":[125.5,180.3,3.4],"c":"force3","parte":"p"},{"t":"arrow","p":[214.0,136.0,286.4,99.8],"c":"force","w":3.4,"parte":"m"},{"t":"arrow","p":[214.0,136.0,200.6,109.2],"c":"ax","w":2.6},{"t":"text","p":[353.0,85.5],"s":"q₁","size":18,"i":true,"c":"force","parte":"m"},{"t":"text","p":[163.1,74.2],"s":"q₂","size":18,"i":true,"c":"ax"},{"t":"text","p":[318,232],"s":"varianza massima lungo q₁","size":14,"c":"force","parte":"m"}]}
---
$$\parte{v}{\operatorname{var}_{\vect{u}}}=\frac1N\sum_{i}\parte{p}{\bigl(\vect{u}\cdot(\vect{x}_i-\bar{\vect{x}})\bigr)}^2=\vect{u}^{\mathsf T}C\,\vect{u},\qquad \max_{\vect{u}}=\parte{m}{\lambda_1}$$

[p] $\vect{u}\cdot(\vect{x}_i-\bar{\vect{x}})$ : la coordinata del dato $i$ lungo la direzione $\vect{u}$, misurata dalla media
[v] $\operatorname{var}_{\vect{u}}$ : la dispersione delle ombre dei dati su quella direzione
[m] $\lambda_1$ : la dispersione massima, raggiunta lungo la prima componente principale
:::

**Vibrazioni.** Per masse uguali $m$ vicino all'equilibrio le equazioni del moto sono $m\,\ddot{\vect{x}}=-K\vect{x}$, con $K$ simmetrica.

::: legge Modi normali
Se $K$ è definita positiva con autovettori $\vect{q}_i$ e autovalori $\lambda_i$, ogni moto è una somma $\sum_i a_i\cos(\omega_it+\varphi_i)\,\vect{q}_i$, con $\omega_i=\sqrt{\lambda_i/m}$.
:::

**Inerzia.** Un corpo rigido oppone alla rotazione una resistenza diversa per ogni asse, $\vect{u}^{\mathsf T}J\vect{u}$, dove $J$ è la matrice d'inerzia. Gli autovettori sono gli assi attorno a cui il corpo può girare senza sobbalzi: per questo si equilibrano le ruote, aggiungendo piccoli pesi finché l'asse del mozzo coincide con uno di essi.

| Mondo | Matrice simmetrica | Autovettori | Autovalori |
|---|---|---|---|
| dati | covarianza $C$ | componenti principali | varianze lungo di esse |
| vibrazioni | rigidità $K$ | modi normali | $m\omega^2$ |
| corpi rigidi | inerzia $J$ | assi principali | momenti d'inerzia |
| punti stazionari | hessiana $H$ | direzioni di massima e minima curvatura | curvature |

::: approfondimento Teorema della racchetta
Lanciando in aria una racchetta da tennis e facendola ruotare attorno al manico, gira regolare. Lo stesso accade ruotandola come una ruota, attorno all'asse perpendicolare al piatto. Ruotandola attorno al terzo asse, quello che attraversa il piatto di lato, compie sempre anche un mezzo giro inaspettato. I tre assi principali hanno momenti d'inerzia diversi, e un calcolo sulle piccole perturbazioni mostra che attorno al più grande e al più piccolo il moto è stabile, attorno a quello intermedio no. È di nuovo la differenza fra una valle e una sella, questa volta nello spazio delle rotazioni.
:::

## Le dimostrazioni {#dimostrazione}

**La varianza lungo una direzione.** Sia $\vect{d}_i=\vect{x}_i-\bar{\vect{x}}$. La coordinata del dato $i$ lungo $\vect{u}$ è $\vect{u}\cdot\vect{d}_i=\vect{u}^{\mathsf T}\vect{d}_i$, e la media di queste coordinate è zero, perché $\sum\vect{d}_i=\vect{0}$. La varianza è quindi

$$\frac1N\sum_i(\vect{u}^{\mathsf T}\vect{d}_i)(\vect{d}_i^{\mathsf T}\vect{u})=\vect{u}^{\mathsf T}\Bigl(\frac1N\sum_i\vect{d}_i\vect{d}_i^{\mathsf T}\Bigr)\vect{u}=\vect{u}^{\mathsf T}C\vect{u}.$$

Il massimo sulla sfera $\lVert\vect{u}\rVert=1$ è l'autovalore più grande, per il teorema degli assi principali. La somma degli autovalori è la traccia di $C$, cioè la somma delle varianze delle variabili. $\square$

**La stessa retta è anche la più vicina ai dati.** Per ogni dato, Pitagora dice $\lVert\vect{d}_i\rVert^2=(\vect{u}\cdot\vect{d}_i)^2+\delta_i^2$, con $\delta_i$ distanza dalla retta di direzione $\vect{u}$ per la media. Sommando, il primo membro è fisso: rendere massima la varianza lungo la retta equivale a rendere minima la somma dei quadrati delle distanze da essa. $\square$

**I modi normali.** Scriviamo $\vect{x}(t)=\sum_iy_i(t)\,\vect{q}_i$. Allora $m\sum\ddot y_i\vect{q}_i=-\sum\lambda_iy_i\vect{q}_i$, e per l'indipendenza degli autovettori $m\ddot y_i=-\lambda_iy_i$ per ogni $i$. Sono equazioni separate, ciascuna di un oscillatore armonico con $\omega_i^2=\lambda_i/m$. $\square$

## Esempi svolti {#esempi}

::: esempio Prima componente principale di quattro dati
Trovare la combinazione che conserva più differenze.

**La covarianza.** La media è $(6,6)$, gli scostamenti $(3,3)$, $(-3,-3)$, $(1,-1)$, $(-1,1)$. Le somme sono $20$ per entrambe le variabili e $9+9-1-1=16$ per il prodotto: $C=\begin{pmatrix}5&4\\4&5\end{pmatrix}$.

**Gli assi.** $\lambda_1=9$ lungo $\tfrac1{\sqrt2}(1,1)$, $\lambda_2=1$ lungo $\tfrac1{\sqrt2}(1,-1)$.

**La lettura.** La prima componente è proporzionale alla somma dei voti e conserva $\tfrac9{10}$ della varianza totale. Tenere soltanto il voto di matematica ne conserverebbe metà. La seconda componente, la differenza, racconta la preferenza per una materia, e qui pesa un decimo.
:::

::: esempio Frequenze proprie di due masse accoppiate
Le masse sono di $1$ kg e le molle hanno costante $100$ N/m. Trovare le frequenze e il moto se la prima massa parte da $2$ cm e la seconda da $0$, entrambe ferme.

**Le frequenze.** $K=100\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$, autovalori $100$ e $300$: $\omega_1=10$ e $\omega_2\approx 17{,}3$ radianti al secondo.

**La partenza nei modi.** $(2,0)=1\,(1,1)+1\,(1,-1)$: i due modi partono con la stessa ampiezza.

**Il moto, in centimetri.** $x(t)=\cos10t+\cos17{,}3t$ e $y(t)=\cos10t-\cos17{,}3t$. Ogni massa compie un movimento dall'aspetto irregolare, somma di due oscillazioni perfettamente regolari.
:::

::: esempio Assi principali di inerzia
Quattro masse di $1$ kg sono saldate a una croce leggera nei punti $(1,2)$, $(2,1)$, $(-1,-2)$, $(-2,-1)$, in metri. Attorno a quale retta del piano la rotazione costa meno?

**La resistenza.** Attorno alla direzione $\vect{u}$ il momento d'inerzia è la somma dei quadrati delle distanze: $\sum\left(\lVert\vect{x}_i\rVert^2-(\vect{u}\cdot\vect{x}_i)^2\right)=20-\vect{u}^{\mathsf T}S\vect{u}$, con $S=\begin{pmatrix}10&8\\8&10\end{pmatrix}$.

**Gli autovalori.** $18$ lungo $(1,1)$ e $2$ lungo $(1,-1)$.

**La risposta.** Il momento è $20-18=2$ kg m² attorno a $(1,1)$ e $18$ attorno a $(1,-1)$. L'asse facile è quello vicino a cui le masse sono raccolte, la stessa retta che per una nuvola di dati sarebbe la prima componente principale.
:::

```python Quante dimensioni hanno davvero questi voti
voti = [(8, 9, 5), (6, 6, 7), (9, 9, 6), (5, 4, 8),      # matematica, fisica, disegno
        (7, 8, 9), (4, 5, 5), (6, 5, 4), (8, 7, 9)]
N, n = len(voti), 3
media = [sum(v[j] for v in voti) / N for j in range(n)]
D = [[v[j] - media[j] for j in range(n)] for v in voti]
C = [[sum(d[i] * d[j] for d in D) / N for j in range(n)] for i in range(n)]

def asse(C, passi=500):
    v = [1.0, 0.5, 0.25]
    for _ in range(passi):                       # applicare C spinge verso l'autovettore maggiore
        w = [sum(C[i][j] * v[j] for j in range(n)) for i in range(n)]
        l = sum(x * x for x in w) ** 0.5
        v = [x / l for x in w]
    return l, v

totale = sum(C[i][i] for i in range(n))
for k in range(1, n + 1):
    l, v = asse(C)
    print(k, f"varianza {l:.3f}  {100 * l / totale:4.1f}%  ", [round(x, 2) for x in v])
    C = [[C[i][j] - l * v[i] * v[j] for j in range(n)] for i in range(n)]     # si toglie ciò che è già spiegato
>>> uscita
1 varianza 5.481  61.2%   [0.64, 0.73, 0.22]
2 varianza 3.142  35.1%   [-0.08, -0.21, 0.97]
3 varianza 0.331   3.7%   [0.76, -0.64, -0.07]
```

Il primo asse riunisce matematica e fisica, con pesi quasi uguali, e conta per sei decimi. Il secondo è quasi soltanto il disegno, che varia per proprio conto. Il terzo, la differenza fra matematica e fisica, vale meno di quattro centesimi: tre voti per studente, e in pratica due informazioni.

## Gli errori tipici {#errori}

::: errore Dati non centrati
Se i dati sono lontani dall'origine e si calcola $\tfrac1N\sum\vect{x}_i\vect{x}_i^{\mathsf T}$, il primo asse punta verso la media e racconta dove sta la nuvola, tacendo sulla sua forma.
:::

::: errore Unità di misura non omogenee
Con l'altezza in millimetri e la massa in chilogrammi la varianza dell'altezza domina, e la prima componente è quasi l'altezza stessa. Quando le grandezze hanno unità diverse si divide ciascuna per la propria deviazione standard, e si lavora con le correlazioni.
:::

::: errore Componente principale e retta di regressione
La regressione rende minimi gli scarti verticali, la componente principale le distanze perpendicolari. Per i quattro studenti la prima ha pendenza $\tfrac45$, la seconda $1$. La regressione prevede una variabile dall'altra, la componente principale riassume entrambe.
:::

## Esercizi {#esercizi}

::: esercizio Varianza lungo una direzione [base]
Con $C=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ calcola la varianza lungo $(1,0)$ e lungo $\left(\tfrac35,\tfrac45\right)$.
>>> soluzione
**La prima.** $5$, l'elemento in alto a sinistra.
---
**La seconda.** $5\cdot\tfrac9{25}+2\cdot4\cdot\tfrac{12}{25}+5\cdot\tfrac{16}{25}=\tfrac{45+96+80}{25}=\tfrac{221}{25}=8{,}84$.
---
**Il confronto.** È vicina al massimo, $9$: la direzione $\left(\tfrac35,\tfrac45\right)$ dista solo $8°$ dalla diagonale.
:::

::: esercizio Frequenze proprie dalla matrice di rigidezza [base]
Due masse di $2$ kg hanno $K=\begin{pmatrix}50&-18\\-18&50\end{pmatrix}$ N/m. Trova le due pulsazioni.
>>> soluzione
**Gli autovalori.** Con elementi uguali sulla diagonale: $50-18=32$ lungo $(1,1)$ e $50+18=68$ lungo $(1,-1)$.
---
**Le pulsazioni.** $\sqrt{32/2}=4$ e $\sqrt{68/2}=\sqrt{34}\approx 5{,}83$ radianti al secondo.
:::

::: esercizio Direzione e quota della varianza [medio]
Una covarianza è $C=\begin{pmatrix}6&2\\2&3\end{pmatrix}$. Trova le componenti principali e la quota di varianza della prima.
>>> soluzione
**Gli autovalori.** $\lambda^2-9\lambda+14=0$: $7$ e $2$.
---
**Le direzioni.** Per $7$: $-x+2y=0$, cioè $(2,1)$. Per $2$: $(1,-2)$.
---
**La quota.** $\tfrac79\approx 78\%$.
:::

::: esercizio Correlazione nulla fra componenti [medio]
Mostra che le coordinate dei dati lungo due componenti principali diverse hanno covarianza nulla.
>>> soluzione
**Le coordinate.** $y_i=\vect{q}_1\cdot\vect{d}_i$ e $z_i=\vect{q}_2\cdot\vect{d}_i$, entrambe con media zero.
---
**La covarianza.** $\tfrac1N\sum y_iz_i=\vect{q}_1^{\mathsf T}C\vect{q}_2=\lambda_2\,\vect{q}_1\cdot\vect{q}_2=0$.
---
**Il senso.** Il cambiamento di base ha tolto i legami lineari fra le variabili. Altri legami, curvi, possono restare.
:::

::: esercizio Modi normali di tre masse [avanzato]
Tre masse uguali fra due pareti, con quattro molle uguali, hanno $K=k\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$. Verifica che $(1,\sqrt2,1)$, $(1,0,-1)$, $(1,-\sqrt2,1)$ sono i modi e ordina le frequenze.
>>> soluzione
**Il primo.** $K(1,\sqrt2,1)=k(2-\sqrt2,\;2\sqrt2-2,\;2-\sqrt2)=k(2-\sqrt2)(1,\sqrt2,1)$.
---
**Il secondo.** $K(1,0,-1)=k(2,0,-2)$: autovalore $2k$. La massa centrale resta ferma.
---
**Il terzo.** Autovalore $k(2+\sqrt2)$: masse vicine si muovono in versi opposti.
---
**L'ordine.** Le frequenze crescono come $\sqrt{0{,}59}$, $\sqrt2$, $\sqrt{3{,}41}$. Più volte il movimento cambia verso lungo la fila, più è rapido: è lo stesso ordine delle armoniche di una corda di chitarra.
:::

## Hai capito? {#domande}

::: domanda Covarianza quasi isotropa
I due autovalori della covarianza sono quasi uguali. Che cosa si può dire della prima componente principale?
( ) Riassume molto bene i dati. | Spiega circa metà della varianza, quanto una direzione qualsiasi.
(x) La sua direzione è poco affidabile. | La nuvola è quasi rotonda, e pochi dati in più possono girare l'asse di molto.
( ) Coincide con l'asse $x$. | Nessuna direzione è favorita, nemmeno quella.
:::

::: domanda Evoluzione lungo un solo modo
Un sistema con $K$ simmetrica viene fatto partire esattamente lungo un autovettore, da fermo. Che cosa si osserva?
( ) Tutti i modi si accendono un po' alla volta. | Le equazioni dei modi sono separate: quelli spenti restano spenti.
(x) Tutte le masse oscillano con la stessa frequenza, e i rapporti fra gli spostamenti restano fissi. | $\vect{x}(t)=\cos(\omega t)\,\vect{q}$: cambia l'ampiezza comune, la forma no.
( ) Ogni massa oscilla con una frequenza propria. | Le masse sono legate; frequenze proprie le hanno i modi.
:::

::: domanda Quota di varianza spiegata
Gli autovalori di una covarianza $4\times 4$ sono $12,\,6,\,1{,}5,\,0{,}5$. Quanta varianza conservano le prime due componenti?
( ) Metà, perché sono due su quattro. | Contano gli autovalori, e i primi due sono i più grandi.
(x) Il $90\%$. | $\tfrac{12+6}{20}=0{,}9$.
( ) Il $60\%$. | È la quota della prima da sola, $\tfrac{12}{20}$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Covarianza, rigidità, inerzia, hessiana: matrici simmetriche, ognuna con i suoi assi principali.
- La prima componente principale è la direzione in cui i dati variano di più, e la retta più vicina a loro.
- I modi normali oscillano ciascuno per conto proprio, con $\omega_i=\sqrt{\lambda_i/m}$.
- Prima di cercare le componenti si toglie la media e si guardano le unità.
- Autovalori quasi uguali: assi poco affidabili.
:::

**Prima di questa lezione**: [Assi principali, inerzia, criterio di Sylvester](unit:teorema-spettrale-e-forme-quadratiche-3).

**Dopo questa lezione**: [Valori e vettori singolari](unit:decomposizione-ai-valori-singolari-1), che porta le stesse idee a matrici di ogni forma.

**Per approfondire**: K. Pearson, «On Lines and Planes of Closest Fit», *Philosophical Magazine*, 1901; H. Goldstein, *Classical Mechanics*, i capitoli su oscillazioni e corpo rigido.
