---
id: m11
titolo: L'aria attraversata dalla sonda Elver
sottotitolo: Dialogo davanti ai dati di una sonda scesa con i soli retrorazzi, sulla pressione che diminuisce con la quota; la distribuzione canonica applicata alle molecole dell'aria, la quota di scala ricavata con le dimensioni e con l'equilibrio idrostatico, la massa dell'atmosfera, i gas che non si separano e i limiti di un'atmosfera immaginata in equilibrio
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: distribuzione canonica e funzione di partizione; microstati, molteplicità ed entropia; dimensioni e omogeneità delle leggi; cinetica del primo ordine e tempo di dimezzamento
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «Le dimensioni di una legge», «Dal conteggio degli stati all'equilibrio» e «La distribuzione esponenziale delle energie»; la composizione dell'aria oltre l'anidride carbonica è un'ipotesi della stima
---
## La scena {#scena}

La sonda Elver era stata lanciata dalla colonia {{colonia}} per studiare l'atmosfera, e ventidue anni fa ha perso il contatto con la base. L'aria del pianeta è troppo rada per un paracadute, e la sonda è scesa frenata soltanto dai retrorazzi; il suo registratore ha continuato a funzionare, annotando pressione e temperatura dalla quota di trenta chilometri fino al suolo, dove ha misurato {{pBar|2}} bar e {{Tc|0}} gradi. Gregorio Cavazzuti ha recuperato i dati e li mostra ad Arcangelo Iacobelli e a Bonifacio Brugnoli, seduti accanto al relitto della sonda.

## Il dialogo {#dialogo}

**Arcangelo.** La pressione scende in fretta salendo. A dieci chilometri il registratore segna circa nove millesimi di bar, poco meno di un quinto del valore al suolo; a venti chilometri meno di due millesimi. Sembra che ogni dieci chilometri la pressione si divida per lo stesso numero.

**Gregorio.** È così, almeno nella parte bassa. Una grandezza che si divide per lo stesso fattore a intervalli uguali è un esponenziale, come il colorante delle serre che perdeva la stessa frazione ogni ora. Qui la variabile è la quota invece del tempo.

**Arcangelo.** Ma perché proprio un esponenziale?

**Gregorio.** Pensa a una singola molecola d'aria. Il suo stato comprende la posizione, e quindi la quota $z$, a cui corrisponde un'energia potenziale $mgz$. Se l'aria è in equilibrio alla temperatura $T$, la distribuzione canonica dice che la probabilità di trovare la molecola in uno stato di energia $E$ è proporzionale a $e^{-E/(k_BT)}$. Per la quota significa che la densità delle molecole diminuisce come $e^{-mgz/(k_BT)}$.

**Bonifacio.** E la pressione segue la densità, se la temperatura è la stessa a tutte le quote.

**Gregorio.** Esatto. La pressione si scrive $p(z)=p_0e^{-z/H}$, con $H=k_BT/(mg)$. Moltiplicando numeratore e denominatore per il numero di Avogadro, $H=RT/(Mg)$, dove $M$ è la massa molare dell'aria.

**Arcangelo.** Si poteva arrivare a $H$ anche con le dimensioni, come il pendolo del nodo di comando. Le grandezze sono l'energia termica $k_BT$, la massa della molecola e la gravità, e l'unica lunghezza che si può costruire con queste tre è $k_BT/(mg)$.

**Gregorio.** Giusto, a meno di un fattore numerico, che la distribuzione canonica fissa uguale a uno. Facciamo il conto. L'aria è per tre quarti anidride carbonica; se il resto è soprattutto azoto, la massa molare media è circa 0,040 chilogrammi per mole. Con 232 kelvin e una gravità di 8,21 metri al secondo quadrato, $H\approx5{,}9$ chilometri.

**Bonifacio.** Sulla Terra quanto vale?

**Gregorio.** Con l'aria terrestre e una temperatura di 15 gradi, circa 8,4 chilometri. Qui la quota di scala è più piccola: l'aria è più pesante e più fredda, e la gravità poco diversa.

**Arcangelo.** C'è un altro modo di ottenere la stessa formula? Non mi fido di un risultato trovato una volta sola.

**Bonifacio.** C'è quello degli ingegneri. Prendi uno strato d'aria sottile, di spessore $dz$. La pressione sotto deve reggere il peso dello strato più la pressione sopra: $dp=-\rho g\,dz$. Per un gas ideale la densità è $\rho=pM/(RT)$. Sostituendo hai $dp/dz=-p\,Mg/(RT)$, che è proprio l'equazione del decadimento esponenziale, con la quota al posto del tempo.

**Gregorio.** Due strade indipendenti, una che conta gli stati delle molecole e una che bilancia le forze su uno strato, arrivano alla stessa quota di scala. È un buon segno che il modello sia coerente.

**Arcangelo.** Allora posso controllare i dati. A dieci chilometri il modello dà $0{,}050\cdot e^{-10/5{,}9}\approx0{,}0092$ bar, vicino al valore registrato. A trenta chilometri dà circa tre decimillesimi di bar, ma il registratore segna un valore più basso.

**Gregorio.** Perché la temperatura non è la stessa a tutte le quote. La sonda ha misurato un'aria sempre più fredda salendo: a venti chilometri oltre settanta gradi sotto zero. Dove l'aria è più fredda la quota di scala è più piccola, e la pressione cala più in fretta. L'esponenziale con una sola $H$ è un'approssimazione per un'atmosfera di temperatura uniforme; per i dati veri si integra lo strato sottile quota per quota, con la temperatura misurata.

**Bonifacio.** Una cosa mi colpisce. La pressione al suolo è il peso della colonna d'aria sopra un metro quadrato. Con 5000 pascal e la nostra gravità sono circa 610 chilogrammi di aria per metro quadrato.

**Gregorio.** Sulla Terra sono più di diecimila. È uno dei motivi per cui la sonda è scesa con i retrorazzi. C'è poca aria da spingere, e un paracadute avrebbe frenato troppo poco.

**Arcangelo.** Se ogni molecola segue la distribuzione canonica con la propria massa, le molecole più pesanti dovrebbero restare più in basso. L'anidride carbonica e l'azoto dovrebbero avere quote di scala diverse.

**Gregorio.** Nel modello sì: circa 5,3 chilometri per l'anidride carbonica e 8,4 per l'azoto. Salendo, l'aria dovrebbe diventare sempre più ricca di azoto. Ma la sonda ha misurato la stessa composizione da trenta chilometri al suolo.

**Arcangelo.** Allora il modello sbaglia?

**Gregorio.** Il modello descrive un'aria ferma in equilibrio. L'aria vera è rimescolata dai venti e dai moti turbolenti, molto più rapidi della lenta separazione per gravità. La separazione dei gas compare soltanto molto in alto, dove l'aria è così rarefatta che il rimescolamento non riesce più a contrastarla. La distribuzione canonica vale per un sistema in equilibrio, e per la composizione l'atmosfera bassa ne è lontana.

**Bonifacio.** Mi resta una domanda sul conteggio. Perché le molecole si distribuiscono proprio con quel fattore esponenziale?

**Gregorio.** Perché l'aria scambia energia con tutto il pianeta, che fa da ambiente a temperatura fissata. Fra tutte le distribuzioni possibili delle molecole fra le quote, quella canonica rende minima l'energia libera: bilancia la tendenza a stare in basso, dove l'energia è minore, con il numero enorme di modi in cui le molecole possono distribuirsi in alto. Una colonna d'aria tutta schiacciata al suolo avrebbe l'energia più bassa e pochissimi modi di realizzarsi.

## Che cosa resta {#resta}

Il dialogo collega tre strumenti del percorso. La distribuzione canonica spiega la forma esponenziale della pressione; l'analisi delle dimensioni indica quale lunghezza può governarla; il bilancio delle forze su uno strato sottile conferma il risultato con un ragionamento indipendente. I dati della sonda mostrano anche dove il modello cede: la temperatura cambia con la quota, e la composizione resta uniforme perché il rimescolamento è più veloce dell'equilibrio. La quota di scala resta comunque il numero da cui partire per qualunque calcolo sull'atmosfera del pianeta.

## Per riprendere il dialogo {#esercizi}

::: esercizio La pressione a quindici chilometri [base]
Con il modello isotermo e $H=5{,}9$ chilometri, calcola la pressione a 15 chilometri e la quota a cui la pressione è un decimo di quella al suolo.
>>> soluzione
$p=0{,}050\,e^{-15/5{,}9}\approx0{,}0039$ bar. La pressione è un decimo del valore al suolo quando $e^{-z/H}=0{,}1$, cioè $z=H\ln10\approx13{,}6$ chilometri.
:::

::: esercizio La quota media di una molecola [medio]
Nel modello isotermo la quota di una molecola segue una distribuzione esponenziale con densità proporzionale a $e^{-z/H}$. Mostra che la quota media è $H$.
>>> soluzione
La densità normalizzata è $\frac1He^{-z/H}$ per $z\ge0$. La media è $\int_0^\infty\frac zHe^{-z/H}dz=H\int_0^\infty ue^{-u}du=H$, con la sostituzione $u=z/H$ e l'integrale $\int_0^\infty ue^{-u}du=1$.
:::

::: esercizio Un pianeta più caldo [medio]
Se la temperatura media dell'atmosfera salisse da 232 a 260 kelvin, con la stessa composizione e la stessa pressione al suolo, come cambierebbero la quota di scala e la pressione a dieci chilometri?
>>> soluzione
La quota di scala è proporzionale alla temperatura: $5{,}9\cdot260/232\approx6{,}6$ chilometri. La pressione a dieci chilometri diventerebbe $0{,}050\,e^{-10/6{,}6}\approx0{,}011$ bar, contro 0,0092: l'aria più calda si estende più in alto.
:::
