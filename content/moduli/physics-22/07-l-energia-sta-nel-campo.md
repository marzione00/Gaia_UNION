---
id: m07
titolo: L'energia sta nel campo
sottotitolo: Dimostrazione, all'ombra dei camini di roccia di Sanor, che il lavoro del campo di una carica puntiforme dipende soltanto dagli estremi, che il campo è il gradiente del potenziale, che il potenziale obbedisce alle equazioni di Poisson e di Laplace e che l'energia di una sfera carica si ritrova tutta nel campo che la circonda
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:camini
concetti: lavoro del campo e forza conservativa; potenziale di cariche puntiformi; campo come gradiente del potenziale; energia del condensatore; densità di energia del campo elettrico; superfici equipotenziali
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafi «Potenziale, conduttori, capacità e dielettrici», «Dal potenziale al campo» ed «Energia immagazzinata in un condensatore»
---
## Sotto i camini {#camini}

I camini di Sanor sono colonne di tufo alte come case, ciascuna coperta da un masso di basalto più duro che l'ha protetta dall'erosione. Nell'ombra di uno di essi Nkechi Eze ed Elisa Lombardi aspettano che il rover finisca di raffreddare le batterie. Elisa ha accettato molte formule sulla fiducia: il potenziale $kQ/r$, il campo come gradiente, la densità d'energia $\frac12\varepsilon_0E^2$. Nkechi le propone di dimostrarle una dopo l'altra, partendo da una sola legge, quella di Coulomb.

## Il lavoro dipende dagli estremi {#lavoro}

Una carica $Q$ sta ferma nell'origine, e una carica di prova $q$ si sposta dal punto A al punto B lungo un percorso qualsiasi. La forza vale

$$\vec F = \frac{kqQ}{r^2}\,\hat r,$$

e il lavoro elementare lungo un piccolo spostamento $\mathrm{d}\vec l$ è $\vec F \cdot \mathrm{d}\vec l$. Poiché la forza è radiale, conta soltanto la componente radiale dello spostamento: $\hat r \cdot \mathrm{d}\vec l = \mathrm{d}r$, la variazione della distanza dall'origine. Quindi

$$W_{A \to B} = \int_A^B \frac{kqQ}{r^2}\,\mathrm{d}r = kqQ\left(\frac{1}{r_A} - \frac{1}{r_B}\right).$$

Il risultato dipende soltanto dalle distanze $r_A$ e $r_B$, e il percorso è sparito dal conto. Lungo un percorso chiuso $r_B = r_A$ e il lavoro è nullo.

Un campo prodotto da molte cariche ferme è la somma dei campi delle singole cariche, e il lavoro totale è la somma dei lavori; ciascun lavoro dipende soltanto dagli estremi, e così la loro somma. La proprietà vale per qualunque distribuzione statica. In forma locale si scrive $\nabla \times \vec E = \vec 0$: il campo elettrostatico è irrotazionale.

## Il potenziale di una carica {#potenziale}

L'energia potenziale si definisce a meno di una costante con $\Delta U = -W$. Ponendo $U = 0$ quando la carica di prova è infinitamente lontana, cioè $r_B \to \infty$ nel risultato precedente, l'energia potenziale a distanza $r$ vale

$$U(r) = \frac{kqQ}{r}, \qquad V(r) = \frac{U}{q} = \frac{kQ}{r}.$$

Per un insieme di cariche puntiformi il potenziale è la somma dei potenziali delle singole cariche, una somma di numeri senza direzione, più semplice della somma di vettori richiesta dal campo.

L'energia di un sistema di cariche si ottiene portandole una alla volta dall'infinito. La prima arriva gratis; la seconda richiede il lavoro $kq_1q_2/r_{12}$; la terza deve vincere il potenziale delle prime due. In tutto

$$U = \sum_{i<j} \frac{k\,q_i q_j}{r_{ij}},$$

una somma estesa a tutte le coppie, ciascuna contata una volta.

## Il campo come gradiente {#gradiente}

Se il potenziale cambia di $\mathrm{d}V$ per uno spostamento $\mathrm{d}\vec l$, il campo ha compiuto su una carica unitaria il lavoro $\vec E \cdot \mathrm{d}\vec l = -\mathrm{d}V$. D'altra parte, per una funzione di tre variabili, $\mathrm{d}V = \nabla V \cdot \mathrm{d}\vec l$. Le due espressioni valgono per ogni spostamento, e quindi

$$\vec E = -\nabla V.$$

La verifica per la carica puntiforme è un buon esercizio di derivate. Con $r = \sqrt{x^2+y^2+z^2}$ si ha $\partial r/\partial x = x/r$, e

$$-\frac{\partial}{\partial x}\left(\frac{kQ}{r}\right) = \frac{kQ}{r^2}\,\frac{x}{r},$$

con espressioni analoghe per $y$ e $z$. Il vettore che si ottiene ha modulo $kQ/r^2$ e direzione radiale: è il campo di Coulomb. Uno spostamento lungo una superficie equipotenziale ha $\mathrm{d}V = 0$, quindi $\vec E \cdot \mathrm{d}\vec l = 0$: il campo è perpendicolare alla superficie, come anticipato.

## Le equazioni di Poisson e di Laplace {#poisson}

La legge di Gauss in forma locale lega la divergenza del campo alla densità di carica, $\nabla \cdot \vec E = \rho/\varepsilon_0$. Sostituendo $\vec E = -\nabla V$:

$$\nabla^2 V = \frac{\partial^2 V}{\partial x^2} + \frac{\partial^2 V}{\partial y^2} + \frac{\partial^2 V}{\partial z^2} = -\frac{\rho}{\varepsilon_0}.$$

È l'equazione di Poisson. Dove non ci sono cariche diventa l'equazione di Laplace, $\nabla^2 V = 0$, che ha una conseguenza notevole. Le funzioni che la soddisfano hanno in ogni punto un valore uguale alla media dei valori su qualunque piccola sfera centrata in quel punto. Un punto di massimo o di minimo avrebbe un valore maggiore, o minore, di tutti i suoi vicini, e questo contraddice la proprietà della media: in una regione vuota di cariche il potenziale ha massimi e minimi soltanto sul bordo. Ne segue che una carica non può restare in equilibrio stabile sotto la sola azione di forze elettrostatiche, perché servirebbe un minimo della sua energia potenziale in un punto dello spazio vuoto. È il teorema di Earnshaw, dimostrato nel 1842.

## L'energia di una sfera carica {#sfera}

Resta da mostrare che l'energia di un sistema carico si può davvero attribuire al campo. Per il condensatore piano il risultato $u = \frac12\varepsilon_0E^2$ era immediato; conviene controllarlo su un caso diverso, una sfera conduttrice di raggio $R$ con carica $Q$.

Dal lato delle cariche, l'energia è quella di un condensatore con capacità $C = R/k = 4\pi\varepsilon_0R$:

$$U = \frac{Q^2}{2C} = \frac{Q^2}{8\pi\varepsilon_0 R}.$$

Dal lato del campo, all'esterno della sfera il campo vale $E = Q/(4\pi\varepsilon_0 r^2)$, mentre all'interno è nullo. Un guscio sferico di raggio $r$ e spessore $\mathrm{d}r$ ha volume $4\pi r^2\,\mathrm{d}r$ e contiene l'energia

$$\mathrm{d}U = \frac12\varepsilon_0\left(\frac{Q}{4\pi\varepsilon_0 r^2}\right)^2 4\pi r^2\,\mathrm{d}r = \frac{Q^2}{8\pi\varepsilon_0}\,\frac{\mathrm{d}r}{r^2}.$$

Sommando i gusci da $R$ all'infinito:

$$U = \frac{Q^2}{8\pi\varepsilon_0}\int_R^\infty \frac{\mathrm{d}r}{r^2} = \frac{Q^2}{8\pi\varepsilon_0 R}.$$

I due conti danno lo stesso risultato. L'energia del condensatore sferico è distribuita nello spazio intorno alla sfera, con metà di essa racchiusa fra $R$ e $2R$.

## Il cavo coassiale {#coassiale}

Lo stesso metodo, dal campo al potenziale e dal potenziale alla capacità, funziona per un cavo coassiale: un filo di raggio $a$ al centro di una guaina conduttrice di raggio $b$, separati da un isolante. Con una carica $\lambda$ per unità di lunghezza sul filo, la legge di Gauss applicata a un cilindro di raggio $r$ dà il campo fra i due conduttori,

$$E(r) = \frac{\lambda}{2\pi\varepsilon_r\varepsilon_0 r}.$$

La differenza di potenziale si ottiene integrando il campo da $a$ a $b$:

$$V = \int_a^b \frac{\lambda}{2\pi\varepsilon_r\varepsilon_0 r}\,\mathrm{d}r = \frac{\lambda}{2\pi\varepsilon_r\varepsilon_0}\ln\frac{b}{a},$$

e la capacità per unità di lunghezza è il rapporto fra carica e tensione:

$$\frac{C}{L} = \frac{2\pi\varepsilon_r\varepsilon_0}{\ln(b/a)}.$$

Con un isolante di polietilene, $\varepsilon_r \approx 2{,}3$, e un rapporto fra i raggi di 3,5, il risultato è circa cento picofarad per metro, il valore stampato sulle bobine dei cavi d'antenna della colonia. La capacità dipende dal rapporto dei raggi attraverso un logaritmo: per dimezzarla bisogna elevare al quadrato quel rapporto.

::: esercizio Il cavo più spesso [medio]
Quanto vale la capacità per metro di un cavo coassiale con lo stesso isolante e un rapporto fra i raggi di 12?
>>> soluzione
$\ln 12 \approx 2{,}48$, circa il doppio di $\ln 3{,}5 \approx 1{,}25$: la capacità scende a circa 51 pF/m.
:::

## Una divergenza istruttiva {#divergenza}

Il risultato contiene un avvertimento. Se il raggio della sfera tende a zero, l'energia cresce senza limite: una carica davvero puntiforme avrebbe un'energia infinita nel proprio campo. Per l'elettrone, che per quanto si sa è puntiforme, il problema resta aperto nella fisica classica e trova una sistemazione soltanto in teorie più profonde. Uguagliando l'energia a riposo $m_ec^2$ all'espressione $ke^2/R$, che a meno di un fattore numerico è l'energia elettrostatica appena calcolata, si ottiene il cosiddetto raggio classico dell'elettrone, circa $2{,}8 \times 10^{-15}$ m, la scala sotto la quale l'elettrostatica classica perde senso.

## Riassunto {#riassunto}

Dalla legge di Coulomb segue che il lavoro su una carica di prova dipende soltanto dalle distanze iniziale e finale, e per sovrapposizione vale per ogni distribuzione statica. Il potenziale di una carica puntiforme è $kQ/r$, e l'energia di un sistema di cariche è la somma su tutte le coppie. Il campo è il gradiente del potenziale cambiato di segno, perpendicolare alle superfici equipotenziali. La legge di Gauss porta all'equazione di Poisson, e dove non ci sono cariche a quella di Laplace, che vieta massimi e minimi del potenziale nello spazio vuoto. L'energia di una sfera carica coincide con l'integrale della densità $\frac12\varepsilon_0E^2$ sul campo esterno.

## Domande di controllo {#controllo}

::: esercizio Tre cariche in triangolo [medio]
Tre cariche di $+1$ µC stanno ai vertici di un triangolo equilatero di lato 10 cm. Quanto lavoro è servito per portarle lì dall'infinito?
>>> soluzione
Tre coppie, ciascuna con $kq^2/r = 8{,}99 \times 10^9 \cdot 10^{-12}/0{,}10 \approx 0{,}090$ J: in tutto circa 0,27 J.
:::

::: esercizio Il potenziale lungo un asse [medio]
Il potenziale in una regione vale $V(x) = 200 - 50x^2$ volt, con $x$ in metri. Quanto vale il campo in $x = 2$ m?
>>> soluzione
$E_x = -\mathrm{d}V/\mathrm{d}x = 100x$ V/m, cioè 200 V/m nel verso positivo dell'asse.
:::

::: esercizio Metà dell'energia [avanzato]
Dimostrare che metà dell'energia del campo di una sfera carica di raggio $R$ sta fra $R$ e $2R$.
>>> soluzione
L'integrale di $\mathrm{d}r/r^2$ da $R$ a $2R$ vale $1/R - 1/(2R) = 1/(2R)$, metà dell'integrale da $R$ all'infinito, che vale $1/R$.
:::
