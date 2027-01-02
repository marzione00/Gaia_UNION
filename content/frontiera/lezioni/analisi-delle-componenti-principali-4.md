---
unit: analisi-delle-componenti-principali-4
titolo: Riduzione non lineare della dimensione
sottotitolo: Distendere ciò che è arrotolato, e che cosa una mappa può inventare
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Varietà non lineari
Arrotola una striscia di carta con sopra una fila di punti. Chi guarda il rotolo di taglio vede una spirale. L'ordine lungo la striscia è un numero solo per punto, eppure nessuna ombra lo mostra: due punti su giri vicini cadono uno accanto all'altro, anche se sulla carta sono lontani.
:::

Le componenti principali cercano assi dritti. Se i dati stanno su una superficie curva dentro uno spazio grande, servono metodi che seguano la superficie. Restituiscono mappe bellissime, e vanno lette con prudenza.

## L'idea in parole {#idea}

::: idea La distanza di una formica
Una formica cammina sulla striscia arrotolata. Per lei due punti su giri vicini sono lontanissimi: deve percorrere tutto il giro. Se le chiedi le distanze, e costruisci una mappa che le rispetti, la striscia si distende da sola.
:::

La formica conosce soltanto i passi corti, da un punto al vicino. Sommandoli si ottiene la strada lunga.

L'analogia ha due limiti.

- Se i punti sono radi, la formica salta da un giro all'altro senza accorgersene, e la mappa si rompe.
- Una striscia si distende, una sfera no: per certe superfici una mappa piana fedele non esiste.

## L'esperimento guidato {#esperimento}

::: previsione Scelta del numero di vicini
Ogni punto viene unito ai suoi vicini più prossimi. Con due vicini la rete è in pezzi staccati. Con quattro l'ordine lungo la striscia si ritrova perfettamente. Che cosa succede con dieci?
( ) Migliora ancora.
( ) Resta perfetto.
(x) Peggiora molto: compaiono scorciatoie fra un giro e l'altro.
( ) La rete torna in pezzi.
>>> esito
Fra tre e sei vicini l'accordo con l'ordine vero è $1$. Con sette scende a $0{,}71$, con dieci a $0{,}53$. L'ombra più lunga si ferma a $0{,}61$. Basta un filo sbagliato per accorciare tutte le strade.
:::

::: laboratorio componenti
{"vista":"striscia"}
---
Aumenta il numero dei vicini un passo alla volta e cerca il filo che rovina la mappa.
:::

## Il formalismo {#formalismo}

**Dalle distanze alle posizioni.** Spesso si conoscono soltanto le distanze: fra città, fra profili genetici, fra opinioni. Si possono ricostruire le posizioni, a meno di spostare, girare o riflettere tutto.

::: legge Distanze e prodotti scalari
Sia $d_{ij}$ la distanza fra i punti $i$ e $j$, e i punti siano centrati. Allora

$$b_{ij}=x_i\cdot x_j=-\tfrac12\Big(d_{ij}^2-\overline{d_{i\cdot}^2}-\overline{d_{\cdot j}^2}+\overline{d_{\cdot\cdot}^2}\Big),$$

dove le barre sono medie di riga, di colonna e di tutta la tabella. Gli autovettori di $B$, moltiplicati per la radice degli autovalori, danno le posizioni.
:::

Questo procedimento si chiama **scalatura multidimensionale**. Con le distanze ordinarie ridà le componenti principali. Con altre distanze fa cose nuove.

**Distendere.** Il metodo **Isomap** ha tre passi: unire ogni punto ai suoi $m$ vicini; prendere come distanza la strada più corta sulla rete; applicare la scalatura a quelle distanze.

**Tenere soltanto i vicini.** Con dati molto complessi rispettare tutte le distanze su un foglio è impossibile. Il metodo **t-SNE** chiede meno: che i vicini restino vicini.

::: lettura Vicinanze da rispettare
{"w":420,"h":202,"items":[{"t":"line","p":[44,170,391.8,170],"c":"muted","w":1.4},{"t":"line","p":[44,170,44,25.3],"c":"muted","w":1.4},{"t":"poly","pts":[[44.0,36.0],[49.7,36.4],[55.3,37.6],[61.0,39.5],[66.7,42.2],[72.4,45.5],[78.0,49.5],[83.7,54.0],[89.4,59.0],[95.1,64.4],[100.7,70.1],[106.4,76.1],[112.1,82.2],[117.8,88.5],[123.4,94.7],[129.1,100.8],[134.8,106.9],[140.4,112.7],[146.1,118.3],[151.8,123.6],[157.5,128.6],[163.1,133.3],[168.8,137.7],[174.5,141.7],[180.2,145.3],[185.8,148.7],[191.5,151.6],[197.2,154.3],[202.9,156.6],[208.5,158.7],[214.2,160.5],[219.9,162.0],[225.5,163.4],[231.2,164.5],[236.9,165.5],[242.6,166.3],[248.2,167.0],[253.9,167.6],[259.6,168.1],[265.3,168.5],[270.9,168.8],[276.6,169.0],[282.3,169.2],[288.0,169.4],[293.6,169.5],[299.3,169.7],[305.0,169.7],[310.6,169.8],[316.3,169.8],[322.0,169.9],[327.7,169.9],[333.3,169.9],[339.0,170.0],[344.7,170.0],[350.4,170.0],[356.0,170.0],[361.7,170.0],[367.4,170.0],[373.1,170.0],[378.7,170.0],[384.4,170.0]],"c":"force","w":3.4,"parte":"p"},{"t":"poly","pts":[[44.0,36.0],[49.7,36.8],[55.3,39.1],[61.0,42.7],[66.7,47.5],[72.4,53.2],[78.0,59.4],[83.7,66.0],[89.4,72.6],[95.1,79.2],[100.7,85.6],[106.4,91.7],[112.1,97.4],[117.8,102.8],[123.4,107.7],[129.1,112.3],[134.8,116.5],[140.4,120.3],[146.1,123.9],[151.8,127.1],[157.5,130.0],[163.1,132.7],[168.8,135.1],[174.5,137.4],[180.2,139.4],[185.8,141.3],[191.5,143.1],[197.2,144.6],[202.9,146.1],[208.5,147.5],[214.2,148.7],[219.9,149.8],[225.5,150.9],[231.2,151.9],[236.9,152.8],[242.6,153.7],[248.2,154.5],[253.9,155.2],[259.6,155.9],[265.3,156.5],[270.9,157.1],[276.6,157.7],[282.3,158.2],[288.0,158.7],[293.6,159.2],[299.3,159.6],[305.0,160.0],[310.6,160.4],[316.3,160.8],[322.0,161.1],[327.7,161.5],[333.3,161.8],[339.0,162.1],[344.7,162.3],[350.4,162.6],[356.0,162.9],[361.7,163.1],[367.4,163.3],[373.1,163.5],[378.7,163.8],[384.4,164.0]],"c":"force2","w":3.4,"parte":"q"},{"t":"arrow","p":[176.8,143.2,192.0,143.2],"c":"accent","w":2.6,"parte":"c"},{"t":"arrow","p":[93.4,62.8,81.0,62.8],"c":"accent","w":2.6,"head":6,"parte":"c"},{"t":"text","p":[119.5,73.5],"s":"nei dati","size":15.5,"c":"force","a":"start","parte":"p"},{"t":"text","p":[280.8,147.2],"s":"sulla mappa","size":15.5,"c":"force2","a":"start","parte":"q"},{"t":"text","p":[199.4,113.7],"s":"i lontani vanno più in là","size":14.5,"c":"accent","a":"start","parte":"c"},{"t":"text","p":[212,194],"s":"distanza","size":14,"c":"muted"}]}
---
La stessa vicinanza cade a distanze diverse sulle due curve: chi è vicino nei dati finisce un poco più vicino sulla mappa, chi è lontano si allontana ancora.

$$\parte{p}{p_{j|i}\propto e^{-\frac{\lVert x_i-x_j\rVert^2}{2\sigma_i^2}}},\qquad \parte{q}{q_{ij}\propto\frac1{1+\lVert y_i-y_j\rVert^2}},\qquad \parte{c}{\min_y\ \sum_{i,j}p_{ij}\ln\frac{p_{ij}}{q_{ij}}}$$

[p] vicinanza nei dati : una campana intorno a ogni punto; $\sigma_i$ si adatta perché ognuno abbia circa lo stesso numero di vicini
[q] vicinanza sulla mappa : cala più piano, per lasciare spazio ai punti lontani; $p_{ij}$ è la media delle due direzioni
[c] sorpresa in eccesso : penalizza molto chi separa due vicini, poco chi avvicina due lontani
:::

**UMAP** è un parente più veloce, con una giustificazione diversa e avvertenze simili.

| sulla mappa di t-SNE | si può leggere? |
|---|---|
| due punti attaccati | sì: sono vicini anche nei dati |
| la distanza fra due isole | quasi mai |
| la grandezza di un'isola | no: ogni punto ha la sua scala |
| il numero di isole | da verificare con altri valori dei parametri |

::: approfondimento Isomap e LLE
Nel dicembre del $2000$ la rivista *Science* pubblicò nello stesso numero due modi di distendere una superficie: Isomap, di Joshua Tenenbaum, Vin de Silva e John Langford, e un metodo di Sam Roweis e Lawrence Saul che chiede a ogni punto di restare la stessa mescolanza dei suoi vicini. Nel $2008$ Laurens van der Maaten e Geoffrey Hinton presentarono t-SNE, le cui mappe a isole colorate sono oggi ovunque, soprattutto in biologia. Sono così convincenti che molti articoli hanno dovuto elencare le letture sbagliate. Con i parametri scelti male, isole nette spuntano anche da una nuvola sola.
:::

## Le dimostrazioni {#dimostrazione}

**Dalle distanze ai prodotti.** Con punti centrati, $d_{ij}^2=\lVert x_i\rVert^2+\lVert x_j\rVert^2-2x_i\cdot x_j$. Sia $s=\tfrac1n\sum_i\lVert x_i\rVert^2$. Facendo la media su $j$, e usando $\sum_jx_j=0$,

$$\overline{d_{i\cdot}^2}=\lVert x_i\rVert^2+s,\qquad \overline{d_{\cdot j}^2}=\lVert x_j\rVert^2+s,\qquad \overline{d_{\cdot\cdot}^2}=2s.$$

Quindi $d_{ij}^2-\overline{d_{i\cdot}^2}-\overline{d_{\cdot j}^2}+\overline{d_{\cdot\cdot}^2}=-2x_i\cdot x_j$. $\square$

**Le posizioni.** $B=XX^{\mathsf T}$ è simmetrica con autovalori $\ge0$: $B=\sum_k\mu_ka_ka_k^{\mathsf T}$. Le coordinate $\sqrt{\mu_k}\,a_{ik}$ hanno gli stessi prodotti scalari, dunque le stesse distanze. Sono i punteggi delle componenti principali, perché $XX^{\mathsf T}$ e $X^{\mathsf T}X$ hanno gli stessi autovalori non nulli. $\square$

**Perché il foglio non basta.** In $p$ dimensioni si possono mettere $p+1$ punti tutti alla stessa distanza. Sul piano al massimo tre: un quarto punto alla stessa distanza dai primi tre dovrebbe stare nel centro del loro triangolo, che dista meno del lato. Una mappa piana di dieci punti equidistanti deve per forza mentire su qualche distanza. $\square$

## Esempi svolti {#esempi}

::: esempio Posizioni dalle distanze
Le distanze fra tre paesi sono $2$, $3$ e $5$. Ricostruisci le posizioni con il metodo.

**I quadrati.** Righe $(0,4,25)$, $(4,0,9)$, $(25,9,0)$: medie $\tfrac{29}3$, $\tfrac{13}3$, $\tfrac{34}3$, media generale $\tfrac{76}9$.

**La diagonale di $B$.** $b_{11}=\tfrac{29}3-\tfrac{38}9=\tfrac{49}9$, $b_{22}=\tfrac19$, $b_{33}=\tfrac{64}9$: posizioni lunghe $\tfrac73$, $\tfrac13$, $\tfrac83$.

**I segni.** $-\tfrac73$, $-\tfrac13$, $\tfrac83$ danno le distanze giuste: è la strada con i paesi in $0$, $2$, $5$, centrata in $\tfrac73$.
:::

::: esempio Distanza euclidea e distanza geodetica
Cento punti su una semicirconferenza di raggio $1$. Quanto distano gli estremi in linea retta e lungo la rete dei vicini? Che cosa restituisce Isomap?

**Le distanze.** In linea retta $2$. Lungo la rete circa $\pi\approx 3{,}14$: la somma di $99$ corde cortissime.

**La mappa.** Un segmento lungo $3{,}14$, con i punti nell'ordine giusto: l'arco raddrizzato.

**La lettura.** L'ombra più lunga avrebbe dato un segmento lungo $2$, con i punti fitti agli estremi.
:::

::: esempio Grandezza delle isole in t-SNE
Una mappa t-SNE mostra due isole della stessa grandezza. Nei dati la prima ha deviazione $1$, la seconda $10$. C'è un errore?

**Il motivo.** La larghezza $\sigma_i$ si adatta a ogni punto perché abbia, per esempio, trenta vicini. Un gruppo fitto e uno rado finiscono con vicinanze uguali, quindi con isole uguali.

**La lettura.** La grandezza di un'isola non dice quanto il gruppo sia vario. Per saperlo si torna ai dati.
:::

```python Distendere una spirale
from math import cos, hypot, pi, sin, sqrt

n = 80
P = []
for i in range(n):
    a = 3 * pi * sqrt(0.06 + 0.94 * i / (n - 1))
    r = 0.5 + a / (2 * pi)
    P.append((r * cos(a), r * sin(a)))

def primo_asse(D):
    Q = [[d * d for d in r] for r in D]
    m = [sum(r) / n for r in Q]
    t = sum(m) / n
    B = [[(m[i] + m[j] - Q[i][j] - t) / 2 for j in range(n)] for i in range(n)]
    v = [i - n / 2 + (i % 3) for i in range(n)]
    for _ in range(300):
        w = [sum(a * b for a, b in zip(r, v)) for r in B]
        l = sqrt(sum(c * c for c in w))
        v = [c / l for c in w]
    return v

def accordo(v):
    ordine = sorted(range(n), key=lambda i: v[i])
    posto = {i: k for k, i in enumerate(ordine)}
    return abs(1 - 6 * sum((posto[i] - i) ** 2 for i in range(n)) / (n * (n * n - 1)))

dritte = [[hypot(p[0] - q[0], p[1] - q[1]) for q in P] for p in P]
print("ombra ", f"{accordo(primo_asse(dritte)):.3f}")
for m in (1, 2, 4, 6, 8, 12):
    D = [[0 if i == j else 1e9 for j in range(n)] for i in range(n)]
    for i in range(n):
        for j in sorted(range(n), key=lambda j: dritte[i][j])[1:m + 1]:
            D[i][j] = D[j][i] = dritte[i][j]
    for k in range(n):
        for i in range(n):
            for j in range(n):
                D[i][j] = min(D[i][j], D[i][k] + D[k][j])
    if max(max(r) for r in D) >= 1e9:
        print(m, "rete in pezzi")
    else:
        print(m, f"{accordo(primo_asse(D)):.3f} {max(max(r) for r in D):.2f}")
>>> uscita
ombra  0.606
1 1.000 10.26
2 1.000 10.26
4 1.000 10.23
6 0.731 6.45
8 0.646 6.14
12 0.472 5.04
```

L'ultima colonna è la strada più lunga sulla rete. Quando compaiono le scorciatoie crolla, e l'ordine si perde.

## Gli errori tipici {#errori}

::: errore Distanze fra isole interpretate
In una mappa t-SNE due isole vicine possono essere gruppi lontanissimi. Il metodo si occupa dei vicini, e sistema le isole dove c'è posto.
:::

::: errore Raggruppamento eseguito sulla mappa
La mappa ha già deformato le densità. I gruppi si cercano nei dati, o nelle prime componenti, e la mappa serve a mostrarli.
:::

::: errore Singola mappa presentata
Il risultato dipende dal punto di partenza e dal numero di vicini. Se una forma sparisce cambiando questi numeri, era della mappa.
:::

## Esercizi {#esercizi}

::: esercizio Scalamento multidimensionale di due punti [base]
Due punti distano $d$. Costruisci la tabella $B$ e ritrova le posizioni.
>>> soluzione
**La tabella.** Ogni media di riga è $\tfrac{d^2}2$, come la media generale: $b_{11}=b_{22}=\tfrac{d^2}4$, $b_{12}=-\tfrac{d^2}4$.
---
**Le posizioni.** $-\tfrac d2$ e $\tfrac d2$.
:::

::: esercizio Distanze geodetiche su un grafo [base]
Cinque punti sono uniti così: $A$–$B$ lungo $1$, $B$–$C$ lungo $2$, $C$–$D$ lungo $1$, $D$–$E$ lungo $2$. Trova la distanza fra $A$ ed $E$. Quanto diventa se si aggiunge un filo $A$–$D$ lungo $1{,}5$? Che cosa succede alla mappa?
>>> soluzione
**Senza il filo.** $1+2+1+2=6$.
---
**Con il filo.** $1{,}5+2=3{,}5$. La catena si chiude in un anello con una coda: su una retta l'ordine si perde.
:::

::: esercizio Perplessità [medio]
In t-SNE si fissa la *perplessità*, $2^H$, dove $H$ è l'entropia in bit delle $p_{j|i}$. Quanto vale se il punto $i$ guarda $k$ vicini allo stesso modo? E se dà $\tfrac12$ a uno e $\tfrac18$ a quattro altri?
>>> soluzione
**Alla pari.** $H=\log_2k$, perplessità $k$: è un numero efficace di vicini.
---
**Disuguali.** $H=\tfrac12\cdot1+4\cdot\tfrac18\cdot3=2$: perplessità $4$, meno dei cinque guardati.
:::

::: esercizio Asimmetria della divergenza di Kullback-Leibler [medio]
Nella somma $\sum p\ln\tfrac pq$ confronta due errori: due vicini, $p=0{,}1$, messi lontani, $q=0{,}001$; due lontani, $p=0{,}001$, messi vicini, $q=0{,}1$. Che cosa ne segue per le mappe?
>>> soluzione
**Il primo.** $0{,}1\ln100\approx 0{,}46$. **Il secondo.** $0{,}001\ln0{,}01\approx-0{,}005$.
---
**La conseguenza.** Separare i vicini costa cento volte di più. Il metodo cura la struttura locale, e su quella globale promette poco.
:::

::: esercizio Distanze non euclidee su un anello [avanzato]
Quattro punti su un anello hanno distanze lungo l'anello $1$ fra vicini e $2$ fra opposti. Costruisci $B$ e trova i suoi autovalori. Che cosa significa quello negativo?
>>> soluzione
**La tabella.** I quadrati di ogni riga sono $0,1,4,1$, con media $\tfrac32$: $b=\tfrac12\big(\tfrac32-d^2\big)$, cioè $\tfrac34$ sulla diagonale, $\tfrac14$ fra vicini, $-\tfrac54$ fra opposti.
---
**Gli autovalori.** Su $(1,1,1,1)$: $\tfrac34+\tfrac12-\tfrac54=0$. Su $(1,0,-1,0)$ e $(0,1,0,-1)$: $\tfrac34+\tfrac54=2$. Su $(1,-1,1,-1)$: $\tfrac34-\tfrac12-\tfrac54=-1$.
---
**Il segno meno.** Una somma di quadrati negativa: nessuno spazio ordinario, di qualunque dimensione, contiene quattro punti con quelle distanze. La mappa migliore, con i due autovalori positivi, è un quadrato di diagonale $2$ e lato $\sqrt2$: i vicini sono finiti troppo lontani.
:::

## Hai capito? {#domande}

::: domanda Primo metodo per dati nuovi
Hai cento misure per ognuno di diecimila casi e vuoi farti un'idea. Qual è il primo disegno?
(x) Le prime due o tre componenti principali. | Sono rette, si ripetono uguali, e le distanze si leggono. Le mappe curve vengono dopo.
( ) Una mappa t-SNE. | Mostra isole, e senza altro per controllarle non si sa quali siano vere.
( ) Cento istogrammi. | Utili per trovare errori nei dati, e muti sui legami fra le misure.
:::

::: domanda Proiezione di un caso nuovo
Hai una mappa t-SNE di mille casi. Arriva il caso mille e uno. Dove va?
(x) Il metodo tace: ha trovato mille posizioni, senza una regola per le altre. | Si rifà la mappa, che può cambiare, oppure si usa un metodo che impara una funzione.
( ) Al centro della mappa. | Nessuna ragione lo mette lì.
( ) Nel posto dato dagli stessi pesi. | Pesi ne hanno le componenti principali. Qui ogni punto è stato spostato per conto suo.
:::

::: domanda Strutture apparenti in dati casuali
Prendi mille punti di una sola campana in cinquanta dimensioni e fai una mappa t-SNE con due vicini efficaci. Che cosa vedi, probabilmente?
( ) Una nuvola tonda. | Succede con un numero di vicini ragionevole, qualche decina.
( ) Una linea. | Nulla spinge i punti lungo una linea.
(x) Tanti grumi piccoli, privi di significato. | Ogni punto tiene stretti i suoi due vicini, e la mappa si sbriciola.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Dalle distanze si ricostruiscono le posizioni; con quelle ordinarie si ritrovano le componenti principali.
- Usando la strada lungo i vicini si distende una superficie arrotolata, se i vicini sono scelti bene.
- t-SNE e UMAP tengono vicini i vicini; distanze fra isole e grandezze vanno ignorate.
- Una forma che sparisce cambiando i parametri apparteneva alla mappa.
:::

**Prima di questa lezione**: [Scelta del numero di componenti](unit:analisi-delle-componenti-principali-3); [Visite, alberi di copertura, colorazioni](unit:grafi-e-alberi-3).

**Dopo questa lezione**: [Struttura di una rete bayesiana](unit:reti-bayesiane-1).

**Per approfondire**: J. B. Tenenbaum, V. de Silva, J. C. Langford, «A Global Geometric Framework for Nonlinear Dimensionality Reduction», *Science*, 2000; L. van der Maaten, G. Hinton, «Visualizing Data Using t-SNE», *Journal of Machine Learning Research*, 2008.
