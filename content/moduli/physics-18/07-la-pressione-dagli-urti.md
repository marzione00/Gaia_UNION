---
id: m07
titolo: La pressione dagli urti
sottotitolo: Dimostrazione della relazione fra la pressione di un gas e il moto delle sue molecole, ricavata con una scatola cubica e un conto di quantità di moto, e applicata al gas che si accumula sotto il ghiaccio stagionale e scava i canali ramificati dei Ragni di Fenter
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:ragni
concetti: teoria cinetica della pressione; velocità quadratica media; equazione del gas ideale; distribuzione di Maxwell-Boltzmann
fonti: Libro della galassia, capitolo «Gas ideali», paragrafo «Teoria cinetica dei gas»; H. H. Kieffer, P. R. Christensen e T. N. Titus, «CO2 jets formed by sublimation beneath translucent slab ice in Mars' seasonal south polar ice cap», Nature 442 (2006)
c-nd: pPa/(1.381e-23*T)/1e24
c-vq: sqrt(3*8.314*T/0.044)
c-vm: sqrt(8*8.314*T/(pi*0.044))
c-pk: (1/3)*pPa/(1.381e-23*T)*(0.044/6.022e23)*3*8.314*T/0.044
c-fl: 0.25*pPa/(1.381e-23*T)*sqrt(8*8.314*T/(pi*0.044))/1e25
c-ps: 1600*0.5*g/1000
c-pt: (pPa+1600*0.5*g)/1000
c-fr: (pPa+1600*0.5*g)/pPa
---
## I ragni {#ragni}

A una giornata di rover dalla colonia, verso il polo, il suolo scuro è inciso da migliaia di canali sottili che si diramano da un centro, come le zampe di un ragno. I coloni li chiamano Ragni di Fenter. Si formano in primavera, quando sul suolo c'è ancora uno strato di ghiaccio d'anidride carbonica deposto durante l'inverno, spesso qualche decina di centimetri e trasparente come un vetro.

La debole luce della stella attraversa il ghiaccio e scalda il suolo scuro sotto di esso. Il ghiaccio sublima dal basso, e il gas che si forma resta intrappolato fra il suolo e la lastra. La pressione sale finché il gas trova una crepa e ne esce con un getto, trascinando la polvere; correndo verso la crepa, il gas scava nel suolo i canali ramificati. È il meccanismo che Hugh Kieffer, Philip Christensen e Timothy Titus proposero nel 2006 per spiegare strutture simili, osservate ogni primavera nella calotta polare sud di Marte.

Mateo Iturriaga ne approfitta per una domanda a Oluwaseun Adeyemi: da dove viene la pressione che solleva il gas e lo spinge fuori? La risposta richiede di dimostrare la relazione fondamentale della teoria cinetica.

## Le ipotesi {#ipotesi}

Consideriamo $N$ molecole uguali, ognuna di massa $m$, chiuse in una scatola cubica di lato $L$ e volume $V = L^3$. Facciamo quattro ipotesi.

Le molecole sono molto piccole rispetto alla distanza fra loro, e il loro volume proprio è trascurabile. Si muovono in linea retta fra un urto e l'altro, e fra loro non si esercitano forze se non durante gli urti. Gli urti con le pareti sono elastici: la componente della velocità perpendicolare alla parete cambia segno, le altre restano uguali. Il numero di molecole è così grande che si possono fare medie.

## Una molecola, una parete {#una}

Seguiamo una molecola con velocità di componenti $(v_x, v_y, v_z)$ e guardiamo la parete destra, perpendicolare all'asse $x$. Quando la molecola la urta, la sua componente $v_x$ diventa $-v_x$, e la quantità di moto lungo $x$ cambia di

$$\Delta p_x = -2mv_x.$$

Per il terzo principio, la parete riceve una quantità di moto $+2mv_x$.

Dopo l'urto la molecola attraversa la scatola, rimbalza sulla parete sinistra e torna. Il tragitto di andata e ritorno lungo $x$ è lungo $2L$, e lo percorre a velocità $v_x$: la molecola urta la parete destra una volta ogni intervallo $\Delta t = 2L/v_x$. Le componenti $v_y$ e $v_z$ la fanno rimbalzare anche sulle altre pareti, ma non cambiano il tempo di andata e ritorno lungo $x$.

La forza media che la molecola esercita sulla parete è la quantità di moto ceduta per unità di tempo:

$$F_1 = \frac{2mv_x}{2L/v_x} = \frac{mv_x^2}{L}.$$

## Tutte le molecole {#tutte}

Sommando su tutte le molecole, la forza totale sulla parete vale

$$F = \frac{m}{L}\sum_{i=1}^{N} v_{x,i}^2 = \frac{Nm}{L}\,\langle v_x^2 \rangle,$$

dove $\langle v_x^2 \rangle$ è la media dei quadrati delle componenti $x$. La pressione è la forza divisa per l'area della parete, $L^2$:

$$p = \frac{F}{L^2} = \frac{Nm}{L^3}\,\langle v_x^2 \rangle = \frac{N}{V}\,m\,\langle v_x^2 \rangle.$$

Resta da collegare $\langle v_x^2 \rangle$ alla velocità totale. Per ogni molecola $v^2 = v_x^2 + v_y^2 + v_z^2$, e quindi anche le medie si sommano. In un gas all'equilibrio nessuna direzione è privilegiata, e le tre medie sono uguali: $\langle v_x^2 \rangle = \langle v_y^2 \rangle = \langle v_z^2 \rangle = \tfrac{1}{3}\langle v^2 \rangle$. Si ottiene

$$p = \frac{1}{3}\,\frac{N}{V}\,m\,\langle v^2 \rangle.$$

È la relazione cercata.

## Gli urti fra molecole {#urti}

Oluwaseun obietta che le molecole, nel loro tragitto da una parete all'altra, si urtano di continuo: nell'aria del pianeta, lo ha visto, il cammino libero medio è di un micrometro. Il conto non vale allora soltanto per un gas impossibile?

L'obiezione è giusta, e la risposta è che gli urti fra molecole cambiano chi porta la quantità di moto, lasciando invariata la quantità di moto totale. Se una molecola ne urta un'altra, la componente $x$ della quantità di moto si ridistribuisce fra le due, e la somma resta la stessa. In media, il flusso di quantità di moto verso la parete è lo stesso che si avrebbe senza urti, purché il gas sia all'equilibrio. Gli urti, anzi, sono ciò che mantiene la distribuzione delle velocità uguale in tutte le direzioni, l'ipotesi usata nel passaggio finale.

## La temperatura {#temperatura}

Scrivendo la relazione come $pV = \tfrac{2}{3}N\,\langle \tfrac{1}{2}mv^2 \rangle$ e confrontandola con l'equazione del gas ideale, $pV = Nk_BT$, si ottiene

$$\left\langle \tfrac{1}{2}mv^2 \right\rangle = \tfrac{3}{2}\,k_BT.$$

La temperatura assoluta misura l'energia cinetica media di traslazione delle molecole. Il risultato vale per recipienti di qualunque forma, e la dimostrazione si estende a essi con un po' di lavoro in più.

## La verifica con i numeri {#numeri}

Mateo propone di verificare la relazione con l'aria del pianeta. A {{pBar|3}} bar e {{T|0}} K, la densità di molecole è $N/V = p/(k_BT) \approx {{nd|2}} \times 10^{24}$ per metro cubo. La massa di una molecola d'anidride carbonica è $0{,}044/N_A \approx 7{,}3 \times 10^{-26}$ kg, e la sua velocità quadratica media è circa {{vq|0}} m/s. Il prodotto $\tfrac{1}{3}(N/V)m\langle v^2 \rangle$ vale circa {{pk|0}} pascal: la pressione dell'aria del pianeta, come deve essere.

Un'altra grandezza che la teoria cinetica permette di calcolare è il numero di urti contro una parete per unità di superficie e di tempo. Un conto simile a quello della scatola, fatto con la distribuzione di Maxwell e Boltzmann, dà $\Phi = \tfrac{1}{4}(N/V)\bar{v}$, dove $\bar{v}$ è la velocità media. Nell'aria esterna, con $\bar{v} \approx {{vm|0}}$ m/s, ogni metro quadrato della tuta di Oluwaseun riceve circa {{fl|1}} × 10²⁵ urti al secondo.

## Sotto la lastra {#lastra}

Torniamo ai ragni. Perché il gas sotto la lastra possa sollevarla o spaccarla, la sua pressione deve superare quella dell'aria esterna più il peso della lastra per unità di superficie. Una lastra di ghiaccio d'anidride carbonica spessa mezzo metro, con una densità di circa 1600 kg/m³, preme sul suolo con $\rho g h \approx {{ps|1}}$ kPa. Il gas sotto la lastra deve arrivare a circa {{pt|1}} kPa, {{fr|1}} volte la pressione dell'aria esterna.

Dal punto di vista della teoria cinetica, la pressione cresce perché il ghiaccio che sublima aggiunge molecole in uno spazio sottile e chiuso: la densità di molecole $N/V$ aumenta, e con essa il numero di urti contro la faccia inferiore della lastra. Quando la lastra cede in un punto, il gas esce con un getto, e le molecole corrono verso la crepa da tutto il volume sottostante, trascinando con sé i granelli di polvere che incidono il suolo.

## Riassunto {#riassunto}

In una scatola cubica, una molecola che rimbalza in modo elastico cede alla parete una quantità di moto $2mv_x$ ogni intervallo $2L/v_x$, ed esercita una forza media $mv_x^2/L$. Sommando su tutte le molecole e usando l'uguaglianza delle tre direzioni si ottiene $p = \tfrac{1}{3}(N/V)m\langle v^2 \rangle$. Gli urti fra molecole ridistribuiscono la quantità di moto senza cambiarne il totale, e lasciano valido il risultato. Il confronto con l'equazione del gas ideale mostra che l'energia cinetica media di traslazione vale $\tfrac{3}{2}k_BT$. Con i numeri dell'aria del pianeta la relazione restituisce la pressione misurata, e spiega come il gas che si accumula sotto il ghiaccio stagionale arrivi a spaccarlo.

## Domande di controllo {#controllo}

::: esercizio Il ruolo della massa [base]
Due gas alla stessa temperatura e con la stessa densità di molecole hanno la stessa pressione, anche se uno ha molecole più pesanti. Come si spiega con la relazione cinetica?
>>> soluzione
Alla stessa temperatura le molecole hanno la stessa energia cinetica media, $\tfrac{1}{2}m\langle v^2 \rangle$. Il prodotto $m\langle v^2 \rangle$ è quindi lo stesso, e con esso la pressione: le molecole pesanti sono più lente nella misura giusta.
:::

::: esercizio La scatola dimezzata [medio]
Se il lato della scatola si dimezza, con le stesse molecole alla stessa temperatura, di quanto cresce la pressione? Spiega il risultato contando gli urti.
>>> soluzione
Il volume diventa un ottavo, e la pressione cresce di otto volte. Ogni molecola urta la parete con frequenza doppia, perché il tragitto è dimezzato, e l'area della parete è un quarto: la forza per unità di superficie cresce di $2 \times 4 = 8$ volte.
:::

::: esercizio Urti anelastici [avanzato]
Se le pareti assorbissero una parte dell'energia delle molecole a ogni urto, che cosa accadrebbe alla pressione e alla temperatura del gas, se le pareti restassero fredde?
>>> soluzione
Le molecole rimbalzerebbero più lente, e il gas si raffredderebbe a poco a poco cedendo energia alle pareti; con la temperatura calerebbe anche la pressione. È ciò che accade quando un gas caldo è chiuso in un recipiente freddo: gli urti con le pareti sono il meccanismo dello scambio di calore.
:::
