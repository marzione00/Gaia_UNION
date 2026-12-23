---
id: m07
titolo: L'area sotto la velocità
sottotitolo: Perché l'area sotto il grafico velocità-tempo è lo spostamento, dimostrato prima per i gradini e poi per ogni moto, con un teorema medievale lungo la strada del monolite
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: grafico velocità-tempo e area; spostamento e distanza percorsa sulla retta; limite e derivata; velocità istantanea; moto rettilineo uniforme
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafi «Come si è imparato a misurare il moto» e «Successioni, somme e idea di limite»; N. Oresme, Tractatus de configurationibus qualitatum et motuum (circa 1350); M. Clagett, The Science of Mechanics in the Middle Ages (1959)
---
## L'enunciato {#enunciato}

La strada che sale sul monolite a est della colonia è una rampa scavata nella roccia, abbastanza diritta da poter essere trattata come una retta. Un rover sale per la rampa, poi rallenta, si ferma e fa retromarcia fino a una piazzola. Il suo tachimetro registra la velocità istante per istante; il suo contachilometri, invece, si è guastato. Si può ricavare dalla sola registrazione della velocità di quanto il rover si è spostato?

La risposta è sì, ed è il contenuto di un teorema. Sia $v(t)$ la velocità di un oggetto che si muove su una retta, fra gli istanti $t_1$ e $t_2$. Lo spostamento $x(t_2) - x(t_1)$ è uguale all'area compresa fra il grafico di $v(t)$ e l'asse dei tempi, contata positiva dove la velocità è positiva e negativa dove la velocità è negativa. Questo modulo lo dimostra in tre passi, dal caso più semplice al caso generale.

## Primo passo: la velocità costante {#costante}

Se la velocità vale $v$ in tutto l'intervallo, il moto è uniforme e la legge oraria è $x(t) = x(t_1) + v\,(t - t_1)$. Lo spostamento vale $v\,(t_2 - t_1)$. Il grafico velocità-tempo è un segmento orizzontale all'altezza $v$, e la regione sotto di esso è un rettangolo di base $t_2 - t_1$ e altezza $v$. La sua area vale proprio $v\,(t_2 - t_1)$. Se $v$ è negativa il rettangolo sta sotto l'asse, e l'area con segno è negativa come lo spostamento. Il teorema vale.

## Secondo passo: la velocità a gradini {#gradini}

Supponiamo ora che l'intervallo sia diviso in sotto-intervalli consecutivi, e che in ciascuno la velocità sia costante, con valori $v_1, v_2, \dots, v_n$ e durate $\Delta t_1, \Delta t_2, \dots, \Delta t_n$. Lo spostamento totale è la somma degli spostamenti nei singoli sotto-intervalli, perché la posizione finale di ciascuno è la posizione iniziale del successivo, e le posizioni intermedie si cancellano nella somma:

$$ x(t_2) - x(t_1) = \sum_{k=1}^{n} v_k\,\Delta t_k . $$

Per il primo passo, ogni termine della somma è l'area di un rettangolo; l'area totale sotto un grafico a gradini è la somma delle aree dei rettangoli. Il teorema vale anche in questo caso.

## Terzo passo: una velocità qualunque {#generale}

Resta il caso di una velocità che cambia con continuità. L'idea è racchiudere il moto vero fra due moti a gradini, uno più lento e uno più veloce, e mostrare che i due si avvicinano quanto si vuole.

Si divide l'intervallo in $n$ sotto-intervalli uguali di durata $\Delta t$. In ciascuno la velocità del rover varia fra un valore minimo $m_k$ e un valore massimo $M_k$. Lo spostamento nel sotto-intervallo $k$ vale almeno $m_k\,\Delta t$, perché il rover non è mai andato più piano di $m_k$, e al più $M_k\,\Delta t$, perché non è mai andato più veloce di $M_k$. Sommando su tutti i sotto-intervalli,

$$ \sum_k m_k\,\Delta t \;\le\; x(t_2) - x(t_1) \;\le\; \sum_k M_k\,\Delta t . $$

La somma di sinistra è l'area di un grafico a gradini che sta tutto sotto il grafico vero; quella di destra l'area di un grafico a gradini che sta tutto sopra. L'area sotto il grafico vero sta anch'essa fra le due somme.

Quando il numero di sotto-intervalli cresce, i gradini si stringono. Per una velocità che cambia con continuità, in un sotto-intervallo molto breve la velocità massima e la minima diventano vicinissime, e la differenza fra le due somme, $\sum_k (M_k - m_k)\,\Delta t$, tende a zero. Lo spostamento e l'area sotto il grafico sono due numeri fissi, entrambi compresi fra due somme che si avvicinano fino a coincidere: devono quindi essere uguali. Il valore comune è ciò che in analisi si chiama integrale della velocità fra $t_1$ e $t_2$,

$$ x(t_2) - x(t_1) = \int_{t_1}^{t_2} v(t)\,dt , $$

e il teorema è dimostrato. Il terzo capitolo del pianeta aveva mostrato che la velocità è la derivata della posizione; questo modulo mostra che la posizione si ritrova dalla velocità sommando aree. Le due operazioni, derivare e integrare, sono una l'inversa dell'altra: è il teorema fondamentale del calcolo, qui nella sua forma più concreta.

## Il rover sulla rampa {#rampa}

Il tachimetro del rover registra tre fasi. Per 30 secondi il rover sale a 4 m/s. Poi rallenta in modo uniforme fino a fermarsi in 10 secondi. Infine fa retromarcia a 2 m/s per 15 secondi. Il grafico velocità-tempo è un rettangolo, poi un triangolo, poi un rettangolo sotto l'asse.

Le aree valgono $4 \times 30 = 120$ m, $\tfrac12 \times 10 \times 4 = 20$ m e $-2 \times 15 = -30$ m. Lo spostamento totale è la somma con segno, $120 + 20 - 30 = 110$ m: la piazzola sta 110 metri più su del punto di partenza. La distanza percorsa, invece, è la somma delle aree prese tutte positive, $120 + 20 + 30 = 170$ m, ed è quella che il contachilometri guasto avrebbe dovuto segnare.

## Due grafici, due operazioni {#dualita}

Il teorema rende simmetrico il rapporto fra i due grafici del moto. Dal grafico posizione-tempo si ottiene quello della velocità leggendo, istante per istante, la pendenza della tangente: è l'operazione di derivazione. Dal grafico velocità-tempo si ottiene quello della posizione sommando le aree a partire da un istante iniziale: è l'operazione di integrazione. Per ricostruire la posizione serve però un'informazione in più, la posizione all'istante iniziale, perché l'area dà soltanto lo spostamento. Due rover con la stessa registrazione di velocità, partiti da punti diversi della rampa, hanno grafici posizione-tempo paralleli, spostati in verticale l'uno rispetto all'altro.

La simmetria ha anche un lato pratico, legato al rumore delle misure. Derivare amplifica il rumore, come mostra il capitolo sul filmato della medusa; integrare lo attenua, perché nella somma delle aree gli errori casuali di segno opposto tendono a compensarsi. Per questo un contachilometri che integra la velocità dà una distanza più stabile della lettura di un tachimetro che deriva la posizione. Gli errori sistematici, però, si accumulano nell'integrale: un tachimetro che legge sempre il due per cento in più produce, integrato su un viaggio, una distanza sbagliata del due per cento, qualunque sia la sua lunghezza.

## Un teorema del Trecento {#oresme}

La seconda fase del rover, un rallentamento uniforme, contiene un risultato molto più antico del calcolo integrale. Negli anni Trenta del Trecento un gruppo di studiosi del Merton College di Oxford, fra cui William Heytesbury e Richard Swineshead, enunciò quella che oggi si chiama regola di Merton: un corpo che cambia velocità in modo uniforme, da un valore iniziale a uno finale, percorre in un dato tempo la stessa distanza di un corpo che si muove per lo stesso tempo alla velocità media fra le due. Pochi anni dopo, intorno al 1350, il francese Nicole Oresme ne diede una dimostrazione geometrica. Oresme rappresentava l'intensità di una qualità, per esempio la velocità, con segmenti verticali disposti lungo una retta che rappresentava il tempo. Il moto uniformemente variato diventava un triangolo o un trapezio, e la regola di Merton l'uguaglianza fra l'area del trapezio e quella del rettangolo con la stessa base e l'altezza media.

Oresme e i calcolatori di Merton ragionavano su qualità e intensità in un quadro filosofico molto diverso da quello di Galileo, e il libro della galassia invita a non leggere i loro risultati come anticipazioni dirette della meccanica moderna. Resta il fatto che il diagramma di Oresme è un antenato riconoscibile del grafico velocità-tempo, e che l'uguaglianza fra l'area e lo spostamento vi compare quasi tre secoli prima di Galileo e più di tre prima del calcolo integrale.

## Domande di controllo {#controllo}

::: esercizio Il trapezio di Oresme [medio]
Un rover rallenta in modo uniforme da 8 m/s a 2 m/s in 12 s. Calcola lo spostamento con l'area del trapezio, e verifica che è uguale a quello di un moto uniforme alla velocità media.
>>> soluzione
L'area del trapezio vale $(8 + 2)/2 \times 12 = 60$ m. La velocità media fra 8 e 2 m/s vale 5 m/s, e $5 \times 12 = 60$ m: è la regola di Merton.
:::

::: esercizio Somme inferiori e superiori [avanzato]
Per la velocità $v = 2t$ fra 0 e 4 s, calcola le somme inferiore e superiore con quattro sotto-intervalli di 1 s, e confrontale con lo spostamento vero.
>>> soluzione
I minimi sui quattro intervalli sono 0, 2, 4, 6 m/s, e la somma inferiore vale 12 m; i massimi sono 2, 4, 6, 8 m/s, e la somma superiore vale 20 m. Lo spostamento vero è l'area del triangolo, $\tfrac12 \times 4 \times 8 = 16$ m, compreso fra le due somme.
:::
