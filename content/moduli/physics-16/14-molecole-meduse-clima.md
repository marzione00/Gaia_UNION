---
id: m14
titolo: Molle invisibili, meduse e clima
sottotitolo: Lo stesso oscillatore nella chimica dei legami, nel nuoto degli animali e nell'effetto serra del pianeta
tipo: ponte
livello: approfondisci
minuti: 35
luogo: raro:stromatoliti, raro:sorgente
concetti: oscillazioni molecolari; frequenza propria e risonanza; legge di Hooke e costante elastica; periodo e frequenza; energia cinetica e potenziale elastica
fonti: Libro della galassia, capitoli «Oscillazioni armoniche» e «Legami e molecole»; M. E. DeMont, J. M. Gosline, Mechanics of jet propulsion in the hydromedusan jellyfish Polyorchis penicillatus III, Journal of Experimental Biology 134 (1988) 347-361; NIST Chemistry WebBook, spettro infrarosso di HCl e di CO2
c-nuHCl: 2886*2.998e10
c-mu: 35/36*1.6605e-27
c-kHCl: mu*(2*pi*nuHCl)^2
c-PHCl: 1/nuHCl
c-lamCO2: 1e4/667
c-wien: 2898/T
c-gh: greenhouse
c-co2p: 100*co2
---
## Una domanda alle stromatoliti {#domanda}

Le stromatoliti della zona sono cuscini di roccia stratificata costruiti, strato dopo strato, da comunità di microrganismi che vivono nell'acqua bassa e catturano la luce della stella. Sono fra le forme di vita più semplici del pianeta, e anche fra le più antiche. Proprio qui, davanti a un ecosistema che esiste da tempi geologici, Sabri Oduya porta i suoi studenti per una lezione che attraversa tre discipline. La domanda di partenza è questa: l'oscillatore armonico, studiato con boe, molle e pendoli, ha qualcosa a che fare con la chimica delle molecole, con la vita e con il clima del pianeta? La risposta è sì, in tutti e tre i casi, e il modulo la sviluppa un passo alla volta.

## Primo ponte: il legame chimico come molla {#legame}

Due atomi uniti da un legame stanno a una distanza di equilibrio precisa. Se si avvicinano troppo, le nuvole elettroniche e i nuclei si respingono; se si allontanano, il legame li richiama. Attorno alla distanza di equilibrio la forza è, in prima approssimazione, proporzionale allo scostamento: il legame si comporta come una molla, e la molecola biatomica come due masse unite da una molla. La differenza principale con una molla da laboratorio è che entrambi gli atomi si muovono; il calcolo mostra che la frequenza è quella di un'unica massa, la massa ridotta $\mu = m_1 m_2/(m_1 + m_2)$, attaccata alla stessa molla:

$$f = \frac{1}{2\pi}\sqrt{\frac{k}{\mu}} .$$

Le frequenze di vibrazione si misurano con la spettroscopia infrarossa, perché una molecola assorbe la radiazione infrarossa che ha la stessa frequenza delle sue vibrazioni: è una risonanza. Il cloruro di idrogeno assorbe con forza la radiazione con numero d'onda di circa 2886 cm⁻¹, cioè con frequenza di circa ${{nuHCl}}\un{Hz}$. Con la massa ridotta dell'idrogeno e del cloro 35 si ricava una costante elastica del legame

$$k = \mu\,(2\pi f)^2 \approx {{kHCl|0}}\un{N/m},$$

un valore simile a quello di una molla da laboratorio, applicato a masse di circa $10^{-27}$ kg. Il periodo di una vibrazione è di circa ${{PHCl}}\un{s}$, una dozzina di femtosecondi, cioè di milionesimi di miliardesimo di secondo.

Il modello armonico del legame ha gli stessi limiti di quello del pendolo. Se la vibrazione diventa ampia, la forza smette di essere proporzionale allo scostamento, e quando l'energia è abbastanza alta il legame si rompe: è la dissociazione della molecola, l'analogo del pendolo che smette di oscillare e comincia a girare. La meccanica quantistica aggiunge un fatto senza analogo nelle boe: le energie di vibrazione di una molecola possono assumere solo valori discreti, equidistanti nel modello armonico.

## Secondo ponte: il clima del pianeta {#clima}

L'anidride carbonica, una molecola lineare con un atomo di carbonio fra due di ossigeno, ha un modo di vibrazione in cui la molecola si piega, come una V che si apre e si chiude. Quel modo ha numero d'onda di circa 667 cm⁻¹, corrispondente a una lunghezza d'onda di circa {{lamCO2|1}} micrometri.

La superficie di un pianeta riscaldata dalla sua stella emette radiazione infrarossa, con il massimo di emissione a una lunghezza d'onda data dalla legge di Wien, circa $2898/T$ micrometri con la temperatura in kelvin. Per la superficie di {{pianeta}}, a circa {{T|0}} K, il massimo cade a {{wien|1}} micrometri: la radiazione emessa dal pianeta comprende proprio la regione in cui la vibrazione di piegamento dell'anidride carbonica risuona. Le molecole assorbono quella radiazione e la riemettono in tutte le direzioni, anche verso il basso, rallentando la perdita di calore del pianeta. È l'effetto serra, descritto qui attraverso un oscillatore.

La scheda fisica di {{pianeta}} riporta un'atmosfera in cui l'anidride carbonica è circa il {{co2p|0}}% della pressione, e un effetto serra che alza la temperatura della superficie di circa {{gh|0}} kelvin rispetto a un pianeta senza atmosfera. La pagina «Atmosfera» della scheda del pianeta mostra il calcolo completo; questo ponte ne spiega il meccanismo microscopico. Le molecole di ossigeno e di azoto, formate da due atomi uguali, vibrano senza cambiare la distribuzione delle cariche e assorbono pochissimo l'infrarosso; per questo i gas serra sono le molecole con tre o più atomi, come anidride carbonica, acqua e metano.

## Terzo ponte: la medusa che nuota in risonanza {#medusa}

Nella laguna vivono meduse galleggianti, come le *Meducotia* del pianeta, che si muovono contraendo la campana e spingendo fuori l'acqua. Sulla Terra la propulsione delle meduse è stata studiata in dettaglio. In una serie di articoli del 1988 Malcolm DeMont e John Gosline studiarono la medusa *Polyorchis penicillatus* e mostrarono che la sua campana si comporta come un oscillatore smorzato. I muscoli contraggono la campana; il ritorno alla forma di riposo avviene senza muscoli, grazie all'energia elastica immagazzinata nelle fibre della mesoglea, la gelatina che costituisce il corpo. La campana ha quindi una sua frequenza propria, come una molla con una massa.

Gli autori trovarono che, nel nuoto più rapido, la medusa contrae i muscoli con una frequenza vicina alla frequenza propria della campana. Forzando l'oscillatore in risonanza, secondo le loro stime, l'ampiezza del movimento cresce di circa il 40% e il costo energetico di ogni ciclo diminuisce di un quarto o più rispetto a contrazioni isolate. L'animale sfrutta la risonanza come un bambino che spinge l'altalena al momento giusto: con poca forza ripetuta al ritmo giusto ottiene un'ampiezza grande.

Le meduse del pianeta non sono state ancora misurate. La previsione che ne viene, però, è verificabile: se anche le *Meducotia* nuotano in risonanza, la frequenza delle loro pulsazioni dovrebbe cambiare con le dimensioni della campana secondo le leggi degli oscillatori, perché una campana più grande ha una massa d'acqua trascinata maggiore e una frequenza propria più bassa. È un esperimento che gli studenti della colonia possono progettare con un cronometro e un righello, osservando le meduse dal bordo della passerella.

## Che cosa tiene insieme i tre ponti {#unita}

Una molecola di cloruro di idrogeno, l'atmosfera di un pianeta e una medusa sembrano non avere nulla in comune. Il filo che li collega è una struttura matematica: una grandezza con una posizione di equilibrio, una forza di richiamo proporzionale allo scostamento, un'inerzia. Da questa struttura discendono, in ciascun sistema, una frequenza propria e la possibilità di risonanza. Nella chimica la risonanza è l'assorbimento della radiazione alla frequenza di vibrazione; nel clima è l'assorbimento dell'infrarosso da parte dei gas serra; nella biologia è il nuoto efficiente.

Riconoscere la stessa struttura in campi diversi è uno dei modi più fecondi di fare scienza. Permette di portare in un campo i risultati ottenuti in un altro, e di fare previsioni dove non si sono ancora fatte misure, come per le meduse di {{pianeta}}. Permette anche di vedere i limiti: il legame si rompe, l'atmosfera ha molti modi di vibrazione che interagiscono, la campana della medusa è un oscillatore non lineare. In ogni caso il modello armonico è il primo passo, quello che indica che cosa misurare.

## Domande di controllo {#controllo}

::: esercizio L'idrogeno pesante [medio]
Se nel cloruro di idrogeno si sostituisce l'idrogeno con il deuterio, che ha massa doppia, la costante elastica del legame resta la stessa. La frequenza di vibrazione cresce o diminuisce, e di quanto circa?
>>> soluzione
Diminuisce. La massa ridotta passa da circa 0,97 a circa 1,89 unità di massa atomica, quasi il doppio, e la frequenza, proporzionale a $1/\sqrt{\mu}$, si riduce di un fattore vicino a 1,4: da circa 2886 cm⁻¹ a circa 2090 cm⁻¹, come si misura. La spettroscopia distingue così le molecole che contengono isotopi diversi.
:::

::: esercizio Perché l'azoto no [base]
Perché l'azoto, il gas più abbondante dell'atmosfera terrestre, contribuisce pochissimo all'effetto serra?
>>> soluzione
Una molecola di azoto è formata da due atomi uguali, e la sua vibrazione lascia invariata la distribuzione delle cariche: la molecola non interagisce con la radiazione infrarossa alla sua frequenza di vibrazione. Le molecole con tre o più atomi, come l'anidride carbonica, hanno modi di vibrazione che cambiano la distribuzione delle cariche e assorbono l'infrarosso.
:::
