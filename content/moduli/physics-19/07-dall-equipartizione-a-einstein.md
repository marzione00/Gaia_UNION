---
id: m07
titolo: Dall'equipartizione a Einstein
sottotitolo: Dimostrazione, nella grotta dei cristalli, della legge di Dulong e Petit a partire dall'equipartizione, e poi della formula di Einstein per l'energia media di un oscillatore quantistico, ricavata dal fattore di Boltzmann con una serie geometrica e usata per spiegare perché il diamante ha un calore specifico così basso
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:cristalli
concetti: legge di Dulong-Petit; modello di Einstein; fattore di Boltzmann; microstati e molteplicità; capacità molari a volume e a pressione costanti
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafi «Solido armonico classico e legge di Dulong–Petit» e «Oscillatore quantistico e modello di Einstein»; A. Einstein, «Die Plancksche Theorie der Strahlung und die Theorie der spezifischen Wärme», Annalen der Physik 22 (1907)
c-x: 1320/T
c-fd: (1320/T)^2*exp(1320/T)/(exp(1320/T)-1)^2*100
c-cd: 3*8.314*(1320/T)^2*exp(1320/T)/(exp(1320/T)-1)^2
c-cdk: 3*8.314*(1320/T)^2*exp(1320/T)/(exp(1320/T)-1)^2/0.012
c-fc: (240/T)^2*exp(240/T)/(exp(240/T)-1)^2*100
c-f3: (1320/300)^2*exp(1320/300)/(exp(1320/300)-1)^2*3*8.314
---
## La grotta {#grotta}

I Cristalli di Alza riempiono una grotta nel basalto, scoperta dai minatori durante uno scavo: prismi trasparenti lunghi fino a un metro, cresciuti in migliaia d'anni dall'acqua calda che circolava nella roccia. Itzel Ramírez vi porta Lukas Steiner per raccogliere un frammento, e Lukas, che ha appena misurato il calore specifico del travertino, chiede come si possa prevedere il calore specifico di un cristallo senza misurarlo.

Itzel risponde che la fisica ha due risposte, una classica e una quantistica, e che la seconda è nata proprio dal fallimento della prima. Le ricava una dopo l'altra su un taccuino, appoggiata a un prisma.

## Il cristallo come insieme di molle {#molle}

In un cristallo ogni atomo vibra intorno alla sua posizione nel reticolo, trattenuto dalle forze degli atomi vicini. Per piccoli spostamenti, le forze di richiamo sono proporzionali agli spostamenti, e ogni atomo si comporta come un oscillatore armonico in tre dimensioni. La sua energia, lungo ogni direzione, è la somma di un'energia cinetica e di un'energia potenziale elastica:

$$E = \sum_{i=x,y,z} \left( \frac{p_i^2}{2m} + \frac{1}{2}\kappa\,x_i^2 \right).$$

L'energia contiene sei termini quadratici: tre nelle componenti della quantità di moto, tre negli spostamenti.

## Il risultato classico {#classico}

Il teorema di equipartizione assegna a ogni termine quadratico un'energia media di $\tfrac{1}{2}k_BT$. Ogni atomo ha quindi un'energia media di $6 \times \tfrac{1}{2}k_BT = 3k_BT$, e un cristallo di $N$ atomi ha un'energia interna

$$U = 3Nk_BT.$$

La capacità termica è la derivata dell'energia rispetto alla temperatura: $C = 3Nk_B$. Per una mole di atomi, con $Nk_B = R$, la capacità molare vale

$$C_m = 3R \approx 24{,}9\ \text{J/(mol·K)},$$

indipendente dalla sostanza e dalla temperatura. È la [legge di Dulong e Petit](unit:physics-19#s-6-5), che i due fisici francesi avevano trovato nel 1819 misurando molti elementi solidi. Per i solidi il volume cambia pochissimo con la temperatura, e la distinzione fra capacità a volume e a pressione costanti è piccola.

## Il problema del diamante {#diamante}

La legge funziona bene per il rame, il ferro, l'argento e molti altri elementi a temperatura ambiente. Fallisce invece per il diamante, il boro, il silicio, e per tutti i solidi a temperature molto basse. Il diamante, a temperatura ambiente, ha una capacità molare di circa 6 J/(mol·K), un quarto di quella prevista; scaldandolo, la sua capacità cresce e si avvicina lentamente a $3R$. L'equipartizione non ha spazio per una capacità che dipende dalla temperatura, e nell'Ottocento il comportamento del diamante restò un enigma.

## L'oscillatore quantistico {#quantistico}

Nel 1907 Albert Einstein propose di trattare ogni atomo come un oscillatore quantistico, sulla scia dell'idea con cui Max Planck aveva spiegato la radiazione del corpo nero. Un oscillatore di frequenza $\nu$ può avere soltanto le energie $E_n = n\varepsilon$, con $n = 0, 1, 2, \dots$ e un quanto $\varepsilon = h\nu$. Trascuriamo l'energia del livello più basso, che è costante e non contribuisce alla capacità termica.

In equilibrio a temperatura $T$, la probabilità che l'oscillatore si trovi nel livello $n$ è proporzionale al fattore di Boltzmann, $e^{-n\varepsilon/(k_BT)}$. Poniamo $y = e^{-\varepsilon/(k_BT)}$, un numero compreso fra zero e uno. La somma delle probabilità, prima della normalizzazione, è una serie geometrica:

$$Z = \sum_{n=0}^{\infty} y^n = \frac{1}{1-y}.$$

L'energia media è la somma delle energie pesate con le probabilità:

$$\langle E \rangle = \frac{1}{Z}\sum_{n=0}^{\infty} n\varepsilon\,y^n = \varepsilon\,(1-y)\sum_{n=0}^{\infty} n\,y^n.$$

La somma $\sum n\,y^n$ vale $y/(1-y)^2$, come si verifica derivando la serie geometrica rispetto a $y$ e moltiplicando per $y$. Si ottiene

$$\langle E \rangle = \varepsilon\,\frac{y}{1-y} = \frac{\varepsilon}{e^{\varepsilon/(k_BT)} - 1}.$$

## I due limiti {#limiti}

La formula contiene entrambi i regimi. Se il quanto è piccolo rispetto all'energia termica, $\varepsilon \ll k_BT$, l'esponenziale vale circa $1 + \varepsilon/(k_BT)$, e l'energia media diventa $k_BT$: il risultato classico per un oscillatore in una dimensione, con i suoi due termini quadratici. Se il quanto è grande, $\varepsilon \gg k_BT$, l'energia media diventa circa $\varepsilon\,e^{-\varepsilon/(k_BT)}$, un numero piccolissimo: quasi sempre l'oscillatore sta nel livello più basso, e gli urti termici non bastano a eccitarlo.

Ogni atomo ha tre oscillatori, uno per direzione. Derivando l'energia di una mole rispetto alla temperatura si ottiene la capacità molare del [modello di Einstein](unit:physics-19#s-6-5):

$$C_m = 3R\,\frac{x^2\,e^x}{(e^x - 1)^2}, \qquad x = \frac{\theta_E}{T},$$

dove $\theta_E = \varepsilon/k_B$ è la temperatura di Einstein del solido. Per $T \gg \theta_E$ la frazione tende a uno, e si ritrova Dulong e Petit; per $T \ll \theta_E$ la capacità cala in modo esponenziale verso zero.

## Il diamante spiegato {#numeri}

Il diamante è fatto di atomi leggeri legati da forze molto intense, e i suoi atomi vibrano a frequenze altissime. Einstein, confrontando la sua formula con le misure del fisico tedesco Heinrich Friedrich Weber, scelse per il diamante una temperatura caratteristica di circa 1320 K. Con quel valore, a 300 K la formula dà una capacità molare di circa {{f3|1}} J/(mol·K), in ottimo accordo con le misure.

Alla temperatura della grotta, {{T|0}} K, il rapporto $x$ vale circa {{x|2}}, e la formula dà il {{fd|0}} per cento di $3R$, circa {{cd|1}} J/(mol·K), cioè {{cdk|0}} J/(kg·K). Per il rame, con una temperatura caratteristica intorno ai 240 K, la stessa formula dà il {{fc|0}} per cento di $3R$: alla temperatura del pianeta il rame segue quasi perfettamente Dulong e Petit, mentre il diamante resta lontanissimo. I prismi della grotta, fatti di atomi di silicio e d'ossigeno, si collocano in una situazione intermedia.

## Un passo nella storia dei quanti {#storia}

L'articolo di Einstein del 1907 ebbe un'importanza che va oltre il diamante. Fino ad allora l'idea dei quanti, introdotta da Planck nel 1900, riguardava soltanto la radiazione, e molti fisici la consideravano un artificio matematico. Einstein mostrò che la stessa idea spiegava una proprietà della materia ordinaria, misurabile con un calorimetro: era la prima volta che la quantizzazione usciva dal corpo nero.

Per alcuni anni il lavoro passò quasi inosservato. Fu Walther Nernst, a Berlino, a dargli peso: il suo laboratorio misurò i calori specifici di molti solidi a temperature sempre più basse, con l'aria liquida e poi con l'idrogeno liquido, e trovò che tutti calavano verso zero al freddo, come Einstein aveva previsto. Nell'autunno del 1911, al primo congresso Solvay di Bruxelles, dedicato alla radiazione e ai quanti, Einstein tenne la relazione conclusiva proprio sul problema dei calori specifici.

Le misure di Nernst rivelarono anche il limite del modello: al freddo estremo il calore specifico calava più lentamente di quanto previsto. Il modello di Debye, l'anno dopo, avrebbe corretto quel difetto. La storia del calore specifico dei solidi è così una delle strade per cui la fisica quantistica entrò nella fisica della materia.

## Riassunto {#riassunto}

Un atomo in un cristallo si comporta come un oscillatore armonico in tre dimensioni, con sei termini quadratici nell'energia. L'equipartizione gli assegna un'energia media $3k_BT$, e la capacità molare di un solido risulta $3R$: la legge di Dulong e Petit. Il diamante e i solidi a bassa temperatura la violano. Einstein trattò gli oscillatori come quantistici, con energie a gradini; con il fattore di Boltzmann e una serie geometrica si ottiene un'energia media $\varepsilon/(e^{\varepsilon/k_BT} - 1)$, che tende a $k_BT$ ad alta temperatura e a zero a bassa. La capacità del modello di Einstein spiega il basso calore specifico del diamante, mentre metalli come il rame, con frequenze più basse, seguono Dulong e Petit già a temperatura ambiente.

## Domande di controllo {#controllo}

::: esercizio Dulong e Petit per l'argento [base]
Con una massa molare di 108 g/mol, quale calore specifico prevede la legge di Dulong e Petit per l'argento?
>>> soluzione
$3R/0{,}108 \approx 231$ J/(kg·K), vicino al valore misurato di circa 235.
:::

::: esercizio La somma della serie [medio]
Verifica che $\sum_{n=0}^{\infty} n\,y^n = y/(1-y)^2$ derivando la serie geometrica.
>>> soluzione
Derivando $\sum y^n = 1/(1-y)$ rispetto a $y$ si ottiene $\sum n\,y^{n-1} = 1/(1-y)^2$; moltiplicando per $y$ si ha il risultato.
:::

::: esercizio Il diamante caldo [avanzato]
A quale temperatura il diamante raggiunge circa il 90 per cento del valore di Dulong e Petit, secondo il modello di Einstein con $\theta_E = 1320$ K? Usa il fatto che la frazione vale circa 0,90 per $x \approx 1{,}1$.
>>> soluzione
$T = \theta_E/x \approx 1320/1{,}1 \approx 1200$ K, quasi mille gradi Celsius.
:::
