---
id: m17
titolo: Le parole dei circuiti
sottotitolo: Trenta termini delle correnti e dei circuiti, dalla corrente elettrica alla profondità di pelle, ciascuno con il significato che ha in questi moduli e, dove serve, con l'equivoco in cui si cade più spesso fra un campo di pannelli e una linea interrata
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: corrente elettrica e densità di corrente; velocità di deriva; equazione di continuità; legge di Ohm e resistenza; resistività e sua dipendenza dalla temperatura; resistori in serie e in parallelo; partitore di tensione; leggi di Kirchhoff; forza elettromotrice e resistenza interna; potenza ed effetto Joule; transitori RC; transitori RL; circuito RLC, impedenza e risonanza; modello di Drude; gas di Fermi di Sommerfeld; frequenza di plasma e profondità di pelle
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», dal paragrafo «Corrente e conservazione locale della carica» al paragrafo «Potenza ed effetto Joule», e glossario
---
## Come sono ordinate le voci {#ordine}

Le voci seguono il percorso dei moduli del pianeta: la corrente, la resistenza, i circuiti, i transitori, i modelli microscopici. Aigerim Nurlanova le ha raccolte per chi entra a lavorare nel nodo di comando di {{colonia}}, dove una corrente scambiata per una tensione può lasciare al buio un quartiere.

## La corrente {#corrente}

**Corrente elettrica.** La carica che attraversa una sezione per unità di tempo, $I = \Delta Q/\Delta t$. Per convenzione ha il verso del moto delle cariche positive.

**Ampere.** L'unità di corrente, un coulomb al secondo.

**Densità di corrente.** Il vettore $\vec J$ che indica la corrente per unità di superficie e il verso in cui scorre; vale $nq\vec v_d$.

**Velocità di deriva.** La velocità media con cui i portatori di carica avanzano sotto l'azione del campo, sovrapposta al loro moto disordinato. *Equivoco comune:* pensare che la lampada si accenda quando arrivano gli elettroni partiti dall'interruttore; la deriva è di frazioni di millimetro al secondo, e a propagarsi rapidamente è il campo.

**Equazione di continuità.** La forma locale della conservazione della carica, $\partial\rho/\partial t + \nabla \cdot \vec J = 0$: la carica in un volume cambia soltanto per la corrente che ne attraversa il bordo.

## La resistenza {#resistenza}

**Resistenza.** Il rapporto $R = V/I$ fra la tensione ai capi di un componente e la corrente che lo attraversa.

**Ohm.** L'unità di resistenza, un volt per ampere.

**Legge di Ohm.** La proporzionalità fra tensione e corrente, con $R$ costante, valida per i conduttori ohmici a temperatura costante. *Equivoco comune:* considerarla una legge universale; lampadine, diodi e scariche nei gas se ne allontanano molto.

**Resistività.** La proprietà del materiale che fissa la resistenza di un conduttore insieme alla sua forma, $R = \rho L/A$; per il rame vale circa $1{,}7 \times 10^{-8}$ Ω·m a 20 gradi.

**Coefficiente di temperatura.** La variazione relativa della resistività per grado, circa 0,004 per grado per il rame e l'alluminio. Positivo nei metalli, negativo nei semiconduttori.

**Conducibilità.** L'inverso della resistività, $\sigma = 1/\rho$, che lega la densità di corrente al campo: $\vec J = \sigma\vec E$.

## I circuiti {#circuiti}

**Collegamento in serie.** Componenti attraversati dalla stessa corrente, uno dopo l'altro; le tensioni e le resistenze si sommano.

**Collegamento in parallelo.** Componenti collegati agli stessi due nodi, con la stessa tensione; le correnti e gli inversi delle resistenze si sommano.

**Partitore di tensione.** Due resistori in serie che dividono una tensione in proporzione alle loro resistenze. Serve a ridurre una tensione alta a un valore che un sensore può misurare.

**Nodo.** Un punto del circuito in cui si incontrano tre o più conduttori. In un nodo la carica non si accumula, e le correnti entranti uguagliano quelle uscenti.

**Maglia.** Un percorso chiuso all'interno di un circuito. Percorrendola per intero si torna al potenziale di partenza, e la somma delle tensioni incontrate è zero.

**Leggi di Kirchhoff.** La legge dei nodi, che esprime la conservazione della carica, e la legge delle maglie, che esprime il carattere conservativo del campo elettrostatico.

**Forza elettromotrice.** L'energia che un generatore fornisce a ogni unità di carica che lo attraversa, misurata in volt. *Equivoco comune:* prenderla per una forza; è una tensione, e il nome viene dalla fisica dell'Ottocento.

**Resistenza interna.** La resistenza propria di un generatore, che fa calare la tensione ai morsetti quando eroga corrente, $V = \mathcal{E} - rI$.

**Potenza elettrica.** L'energia ceduta per unità di tempo a un componente, $P = VI$. *Equivoco comune:* dire che gli apparecchi consumano corrente; la corrente resta la stessa lungo un circuito in serie, e quello che si consuma è l'energia.

**Effetto Joule.** La trasformazione in calore dell'energia ceduta dalle cariche a un resistore, con potenza $RI^2 = V^2/R$.

## I transitori {#transitori}

**Costante di tempo.** Il tempo caratteristico di un transitorio, $RC$ per un circuito con un condensatore e $L/R$ per uno con una bobina; dopo una costante di tempo la grandezza ha compiuto circa il 63% della sua variazione.

**Induttanza.** La grandezza $L$ per cui una bobina si oppone alle variazioni della corrente con una tensione $L\,\mathrm{d}i/\mathrm{d}t$; si misura in henry.

**Impedenza.** L'opposizione complessiva di un circuito a una corrente alternata, che comprende la resistenza e le reattanze della bobina e del condensatore e dipende dalla frequenza. Si misura in ohm, come la resistenza.

**Risonanza.** La condizione di un circuito RLC alimentato alla frequenza $1/\sqrt{LC}$, in cui le reattanze si annullano e la corrente è massima.

## I modelli microscopici {#modelli}

**Modello di Drude.** La descrizione degli elettroni di conduzione come un gas di particelle libere accelerate dal campo e fermate dagli urti; dà $\sigma = ne^2\tau/m$.

**Tempo fra gli urti.** Il tempo medio $\tau$ fra due urti di un elettrone di conduzione, circa $2{,}5 \times 10^{-14}$ s nel rame a temperatura ambiente.

**Gas di Fermi.** Il modello di Sommerfeld, in cui gli elettroni obbediscono al principio di esclusione e riempiono gli stati fino all'energia di Fermi; quelli che conducono si muovono alla velocità di Fermi, circa $1{,}6 \times 10^6$ m/s nel rame.

**Frequenza di plasma.** La frequenza $\sqrt{ne^2/\varepsilon_0 m}$ sotto la quale un metallo riflette le onde elettromagnetiche; per il rame cade nell'ultravioletto.

**Profondità di pelle.** Lo spessore entro cui una corrente alternata si concentra alla superficie di un conduttore, $\sqrt{2/\mu_0\sigma\omega}$; circa 9 mm nel rame a 50 Hz.

## Per verificare le voci {#verifica}

::: esercizio Corrente e potenza [base]
Un riscaldatore da 120 W è alimentato a 24 V. Quale corrente assorbe e quale resistenza ha?
>>> soluzione
$I = 120/24 = 5$ A; $R = 24/5 = 4{,}8$ Ω.
:::

::: esercizio La costante di tempo [base]
Quale costante di tempo ha un circuito con una bobina da 0,30 H e una resistenza da 60 Ω?
>>> soluzione
$\tau = L/R = 0{,}30/60 = 5{,}0$ ms.
:::
