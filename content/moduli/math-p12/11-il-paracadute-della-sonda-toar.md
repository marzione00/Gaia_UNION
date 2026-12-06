---
id: m11
titolo: Il paracadute della sonda Toar
sottotitolo: Un dialogo sulle oscillazioni registrate da una sonda durante la discesa con il paracadute; il pendolo appeso alla vela, la differenza fra la risonanza con una forza periodica, la risposta a un vento irregolare e un'oscillazione che si alimenta da sola, e il caso del ponte di Tacoma Narrows
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: oscillazioni forzate e risonanza; smorzamento e risposta libera; approssimazione armonica di un minimo
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Dal potenziale alla legge di richiamo» e «Smorzamento e forza periodica»; K. Y. Billah e R. H. Scanlan, «Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks», American Journal of Physics 59 (1991), pagine 118-124; i dati della sonda sono di fantasia
---
## La scena {#scena}

La sonda Toar fu lanciata dalla colonia {{colonia}} per studiare l'atmosfera e perse il contatto vent'anni fa, scendendo con il paracadute fino al suolo. Durante la discesa trasmise pressione e temperatura, e i suoi dati sono ancora nell'archivio. Rosolino Landolfi li ha riaperti e ha notato un dettaglio: sovrapposta alla crescita regolare della pressione c'è un'increspatura periodica, con un periodo di circa 6,2 secondi e un'ampiezza che per lunghi tratti non cala. Con la classe è andato a vedere i resti della sonda, ancora agganciati alla vela strappata, e ha chiesto a Filiberto Ferrigno e a Giacinta Pittaluga di aiutarlo a interpretare la registrazione.

## Il dialogo {#dialogo}

**Rosolino.** Secondo me la sonda dondolava sotto il paracadute, e il vento la faceva entrare in risonanza.

**Filiberto.** Che dondolasse è probabile. Un carico appeso a una vela è un pendolo, e il sensore di pressione sale e scende con la sonda. Con un periodo di 6,2 secondi e una gravità di 10,4 metri al secondo quadrato, la formula del pendolo dà una lunghezza di circa dieci metri, una distanza ragionevole fra la vela e il carico. Sulla risonanza, invece, andrei piano.

**Rosolino.** Perché? La pulsazione naturale è quella, e l'oscillazione è grande.

**Filiberto.** La risonanza, nel senso preciso del modello, richiede una forza periodica con una sua pulsazione, che si avvicina a quella naturale. Il vento di un'atmosfera vera è turbolento: raffiche di durate diverse, senza un periodo dominante.

**Giacinta.** Però un oscillatore colpito da raffiche irregolari risponde soprattutto alla propria frequenza. Nel circuito del faro, se lo eccito con un rumore che contiene tutte le frequenze, la corrente oscilla quasi soltanto attorno a 252 chilohertz, in una banda larga quanto il picco. Il circuito filtra il rumore.

**Filiberto.** Esatto, ed è una situazione diversa dalla risonanza con una forza periodica. Con il rumore l'ampiezza cambia in modo irregolare, cresce e cala senza regola, e la frequenza resta vicina a quella naturale entro la larghezza $\omega_0/Q$. Con una forza periodica, invece, a regime l'ampiezza è costante e la frequenza è quella della forza, anche se diversa dalla naturale.

**Rosolino.** Nei dati l'ampiezza resta quasi costante per decine di oscillazioni. Allora era una forza periodica?

**Filiberto.** Oppure c'è una terza possibilità, la più interessante. Il pendolo e il paracadute non sono un oscillatore con una forza esterna data. La forza dell'aria sulla vela dipende dal moto della vela stessa: dall'angolo, dalla velocità con cui oscilla. Se in certe condizioni quella forza spinge nel verso del moto, il bilancio di energia cambia segno.

**Giacinta.** Come uno smorzamento negativo. Se nell'equazione $m\ddot x+b\dot x+kx=0$ il coefficiente $b$ diventa negativo, la potenza $-b\dot x^2$ è positiva e l'energia cresce a ogni ciclo.

**Filiberto.** E l'oscillazione cresce in modo esponenziale da un'ampiezza piccolissima, finché qualche effetto non lineare la limita, per esempio perché la forza dell'aria cambia con l'angolo e l'approssimazione armonica smette di valere. Si arriva a un'oscillazione stabile, con un'ampiezza fissata dal sistema e indipendente da come è cominciata. Si chiama oscillazione autoeccitata.

**Rosolino.** Come la distinguo da una risonanza?

**Filiberto.** Guardando la nascita e la frequenza. Una risonanza forzata ha ampiezza proporzionale alla forza e frequenza uguale a quella della forza. Un'oscillazione autoeccitata nasce dal nulla con una crescita esponenziale, oscilla vicino alla frequenza naturale, e la sua ampiezza finale dipende dai termini non lineari. Nei tuoi dati, all'inizio della discesa, l'increspatura cresce o compare già grande?

**Rosolino.** Cresce. Nei primi trenta secondi l'ampiezza raddoppia circa ogni due oscillazioni, poi si stabilizza.

**Giacinta.** E il periodo cambia un poco quando l'ampiezza è grande?

**Rosolino.** Sì, nella parte stabile è più lungo di qualche centesimo di secondo.

**Filiberto.** Quel dettaglio conferma che l'oscillazione è grande. Per un pendolo con ampiezza di trenta gradi il periodo cresce di circa l'uno virgola sette per cento rispetto al valore delle piccole oscillazioni, perché l'energia potenziale vera è più bassa della parabola. È l'approssimazione armonica che mostra il suo limite.

**Giacinta.** Mi ricorda il ponte di Tacoma Narrows, negli Stati Uniti, crollato nel novembre del 1940. Molti libri lo citavano come esempio di risonanza.

**Filiberto.** Ed è un esempio istruttivo proprio perché la spiegazione corrente era sbagliata. Nel 1991 due studiosi di ingegneria, Billah e Scanlan, pubblicarono un articolo in una rivista dedicata all'insegnamento della fisica per correggere i libri di testo. Il vento soffiava in modo quasi costante, senza un periodo che coincidesse con quello del ponte. La torsione dell'impalcato modificava le forze aerodinamiche in modo da fornirgli energia a ogni ciclo, come uno smorzamento negativo. Lo chiamarono flutter, un'instabilità aeroelastica.

**Rosolino.** Quindi la parola giusta per la sonda potrebbe essere la stessa.

**Filiberto.** Potrebbe. Per esserne sicuri servirebbero i dati del vento durante la discesa, che la sonda non misurava. La registrazione è compatibile con un'oscillazione autoeccitata, e difficilmente con una risonanza forzata.

## Che cosa resta {#resta}

La conversazione separa tre meccanismi che producono oscillazioni grandi. Una forza periodica vicina alla pulsazione naturale dà una risposta forzata, con frequenza imposta dalla forza e ampiezza limitata dallo smorzamento. Un'eccitazione irregolare dà una risposta concentrata attorno alla frequenza naturale, con ampiezza che fluttua. Una forza che dipende dal moto può rendere negativo lo smorzamento e produrre un'oscillazione autoeccitata, che cresce finché la non linearità non la ferma. Il primo meccanismo è descritto completamente dal modello lineare; gli altri due ne usano una parte e ne mostrano i confini. Rosolino annota sul quaderno una regola: prima di dire risonanza, cercare la forza periodica.

::: esercizio La lunghezza del pendolo [base]
Ricava la lunghezza di un pendolo semplice che oscilla con periodo 6,2 secondi in una gravità di 10,4 metri al secondo quadrato.
>>> soluzione
$\ell=g\,(T/2\pi)^2=10{,}4\cdot(0{,}987)^2\approx10{,}1$ metri.
:::

::: esercizio Una crescita esponenziale [medio]
L'ampiezza di un'oscillazione autoeccitata raddoppia ogni due periodi di 6,2 secondi. Trova il coefficiente di crescita e il tempo necessario per passare da un grado a sedici gradi, supponendo la crescita ancora esponenziale.
>>> soluzione
$|\gamma|=\ln2/12{,}4\approx0{,}056$ al secondo. Da uno a sedici gradi servono quattro raddoppi, cioè otto periodi, circa 50 secondi.
:::

::: esercizio Quale meccanismo [medio]
Un'antenna oscilla con un'ampiezza che fluttua in modo irregolare, sempre vicino alla stessa frequenza, mentre il vento cambia di continuo. Quale dei tre meccanismi è più probabile? Che cosa cambierebbe se l'ampiezza restasse costante e la frequenza seguisse quella di un motore vicino?
>>> soluzione
Una risposta a un'eccitazione irregolare, filtrata dalla risonanza dell'antenna. Con ampiezza costante e frequenza uguale a quella del motore si tratterebbe di una risposta forzata, eventualmente vicina alla risonanza.
:::
