---
id: m17
titolo: Le parole delle oscillazioni e dei livelli
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dall'approssimazione armonica alla fase relativa di due stati, con il significato di ogni termine, un esempio preso dai luoghi visitati e l'uso scorretto da evitare
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: approssimazione armonica di un minimo; oscillatore armonico ed energia; smorzamento e risposta libera; oscillazioni forzate e risonanza; circuito RLC e bilancio di energia; impedenza e fasori; larghezza del picco e fattore di qualità; modi normali di oscillatori accoppiati; problema generalizzato e matrice delle masse; massa ridotta ed effetto isotopico; conteggio dei modi vibrazionali; stiramenti simmetrico e antisimmetrico; attività infrarossa e derivata del dipolo; simmetria dei modi vibrazionali; onde stazionarie e condizioni al bordo; particella in una scatola e livelli di energia; densità di probabilità e regola di Born; sovrapposizione di stati e fase temporale
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi da «Dal potenziale alla legge di richiamo» a «La fase temporale e l'interferenza fra stati»
---
Nella sala centrale della colonia {{colonia}} una parete è riservata ai lavori della scuola. Per questo pianeta Rosolino Landolfi vi ha appeso un glossario, scritto con l'aiuto di Clementina Bertolini e rivisto da Filiberto Ferrigno, Giacinta Pittaluga e Nazario Crisafulli, ciascuno per i termini del proprio mestiere. Ogni voce dà prima il significato, poi un esempio tratto dai luoghi visitati, infine l'uso sbagliato che la voce aiuta a evitare.

## Come sono ordinate le voci {#ordine}

Le trenta voci formano cinque gruppi di sei. Il primo riguarda un singolo oscillatore, libero o frenato; il secondo le forze periodiche e i circuiti; il terzo i sistemi con molte coordinate. Il quarto raccoglie i termini delle vibrazioni molecolari, il quinto quelli delle onde stazionarie e della meccanica quantistica. Dentro ogni gruppo l'ordine segue quello in cui i termini compaiono nei moduli.

## Un oscillatore {#oscillatore}

**Approssimazione armonica.** La sostituzione dell'energia potenziale, vicino a un minimo con derivata seconda positiva, con la parabola $\tfrac12kx^2$ che ha la stessa curvatura. Per le piattaforme a foglia del porto è esatta finché lo scafo ha pareti verticali. Vale per spostamenti piccoli: applicarla a un pendolo che oscilla di novanta gradi sbaglia il periodo di quasi un quinto.

**Pulsazione naturale.** La grandezza $\omega_0=\sqrt{k/m}$, misurata in radianti al secondo, che fissa il ritmo di un oscillatore senza attrito. Per una piattaforma galleggiante vale $\sqrt{g/d}$, con $d$ profondità di immersione. Va distinta dalla frequenza, che è $\omega_0/(2\pi)$ e si misura in hertz.

**Oscillatore armonico.** Un sistema descritto da $m\ddot x+kx=0$, con soluzioni sinusoidali di ampiezza e fase arbitrarie e pulsazione fissa. Il modello descrive il dondolio delle piattaforme e, con un'altra lettura delle grandezze, la carica nel circuito del faro. Il periodo dipende dall'ampiezza soltanto quando il modello smette di valere.

**Energia dell'oscillatore.** La somma $\tfrac12m\dot x^2+\tfrac12kx^2$ della parte cinetica e di quella potenziale, costante senza attrito e pari a $\tfrac12kX^2$. Una piattaforma spinta giù di cinque centimetri accumula circa 53 joule. È sbagliato pensare che la parte cinetica sia massima agli estremi, dove la velocità si annulla.

**Smorzamento.** La perdita di energia di un oscillatore, modellata con una forza $-b\dot x$, che produce un inviluppo $e^{-\gamma t}$ con $\gamma=b/(2m)$ e tre regimi, sottosmorzato, critico e sovrasmorzato. Le piattaforme del porto perdono metà ampiezza a ogni ciclo. Un attrito secco o quadratico segue leggi diverse e va riconosciuto dai dati.

**Decremento logaritmico.** Il logaritmo del rapporto fra due massimi consecutivi di un'oscillazione libera, $\delta=\gamma T_d$. Per il pennone della stazione Isse vale circa 0,0755 e dà un fattore di qualità vicino a 42. Si ricava meglio dalla retta dei logaritmi di molti massimi che da due soli punti.

## Forze periodiche e circuiti {#forzate}

**Risposta forzata.** La parte del moto che resta quando la risposta libera si è spenta, con la pulsazione della forza e un'ampiezza e una fase che dipendono da quanto questa dista dalla pulsazione naturale. La pompa della miniera Rica vibrava con la frequenza del motore. Va separata dalla risposta libera, che appartiene al sistema.

**Risonanza.** Il massimo della risposta a una forza periodica al variare della sua pulsazione. Per la velocità cade in $\omega_0$, per lo spostamento in $\sqrt{\omega_0^2-2\gamma^2}$, e può mancare se l'attrito è forte. Un'oscillazione che si alimenta da sola, come il flutter del ponte di Tacoma Narrows, è un fenomeno diverso.

**Circuito RLC.** Un resistore, un induttore e un condensatore in serie, con la carica che obbedisce a $L\ddot q+R\dot q+q/C=V(t)$. Il trasmettitore del faro Riis risuonava a 251,6 chilohertz. L'analogia con la meccanica scambia massa e induttanza, attrito e resistenza, rigidità e inverso della capacità.

**Fasore.** Il numero complesso costante che rappresenta una grandezza sinusoidale, con modulo uguale all'ampiezza e argomento uguale alla fase. Nei fasori una derivata diventa una moltiplicazione per $i\omega$. La grandezza fisica è la parte reale del fasore moltiplicato per $e^{i\omega t}$, e il fasore da solo non è una funzione del tempo.

**Impedenza.** Il rapporto fra i fasori di tensione e corrente, $Z=R+i(\omega L-1/(\omega C))$. Per il circuito del faro il suo modulo scende al minimo di 25 ohm alla risonanza e sale a 152 ohm a 240 chilohertz. La parte immaginaria, la reattanza, cambia segno attraversando la risonanza.

**Fattore di qualità.** Il rapporto fra la pulsazione naturale e la larghezza del picco di metà potenza, uguale a $2\pi$ volte l'energia immagazzinata divisa per quella dissipata in un ciclo. Vale circa 63 per il faro e decine di migliaia per il quarzo dell'osservatorio Duora. Numeratore e denominatore vanno espressi nella stessa unità.

## Molte coordinate {#molte}

**Modo normale.** Un moto collettivo in cui tutte le coordinate oscillano con la stessa pulsazione e rapporti fissi fra le ampiezze. Nei carrelli con le molle del relitto Sene i due modi sono il moto in fase e quello in opposizione. Un moto qualsiasi è una combinazione di modi, e di solito non è un modo.

**Battimenti.** La modulazione lenta che compare quando si sovrappongono due oscillazioni di pulsazioni vicine, con un inviluppo che dipende dalla loro differenza. Nel laboratorio l'energia passava da un carrello all'altro in circa 2,2 secondi. Durante i battimenti l'energia di ciascun modo resta costante.

**Matrice delle masse.** La matrice simmetrica e definita positiva $M$ che scrive l'energia cinetica come $\tfrac12\dot x^TM\dot x$. Per coordinate cartesiane è diagonale, con le masse sulla diagonale. Ignorarla e trattare il problema come se tutte le masse fossero uguali produce frequenze e modi sbagliati.

**Problema agli autovalori generalizzato.** L'equazione $Kv=\omega^2Mv$ che dà pulsazioni e forme dei modi di un sistema con matrice delle rigidità $K$. Con i carrelli di masse 0,5 e 1,0 chilogrammi fornisce pulsazioni di 4,81 e 7,20 radianti al secondo. Si riconduce a un problema ordinario con la matrice $M^{-1/2}KM^{-1/2}$.

**Ortogonalità rispetto alle masse.** La proprietà $v_i^TMv_j=0$ dei modi con pulsazioni diverse. Nella catena ossigeno, carbonio, ossigeno lo stiramento antisimmetrico è ortogonale alla traslazione in questo senso e in nessun altro. È il prodotto da usare per scomporre un moto nei suoi modi.

**Smorzatore a massa accordata.** Una piccola massa con una molla accordata sulla frequenza di una forza, che oscilla in opposizione e ne annulla l'effetto sulla struttura. Sotto il telaio della pompa ne fu appesa una di venti chilogrammi. Divide la frequenza originaria in due modi vicini, e funziona male se la forza cambia frequenza.

## Molecole {#molecole}

**Massa ridotta.** La grandezza $\mu=m_1m_2/(m_1+m_2)$ che governa la vibrazione di due masse legate, minore di entrambe e vicina alla più leggera. Per il legame fra ossigeno e idrogeno vale circa 0,95 unità atomiche. Va usata al posto della massa totale, che descrive la traslazione.

**Effetto isotopico.** Lo spostamento di una frequenza vibrazionale quando un nucleo viene sostituito con un suo isotopo, a costante di legame invariata, secondo il fattore $\sqrt{\mu/\mu'}$. Con il deuterio lo stiramento dell'acqua scende di circa un fattore 1,37. Con un isotopo dell'atomo pesante lo spostamento è piccolo.

**Conteggio dei modi.** La regola che assegna $3N-6$ modi vibrazionali a una molecola di $N$ nuclei, $3N-5$ se è lineare. L'acqua ne ha tre, l'anidride carbonica quattro. Il numero delle bande osservate può essere minore, perché alcuni modi sono degeneri e altri inattivi.

**Stiramenti simmetrico e antisimmetrico.** I due modi di una molecola lineare a tre nuclei lungo l'asse: nel primo il nucleo centrale resta fermo, nel secondo si muove in verso opposto ai due esterni. Per l'anidride carbonica cadono a 1388 e 2349 onde per centimetro. Un modello con una sola costante elastica ne prevede l'ordine e sbaglia il rapporto.

**Attività infrarossa.** La possibilità che un modo assorba luce infrarossa al primo ordine, che richiede una derivata del dipolo diversa da zero rispetto alla coordinata del modo. Le bande a 667 e 2349 onde per centimetro registrate alla stazione Vapa appartengono a modi attivi. Il dipolo permanente della molecola è un criterio sbagliato.

**Specie di simmetria.** L'etichetta che descrive come la coordinata di un modo si trasforma sotto le operazioni di simmetria della molecola, con caratteri $+1$ o $-1$. I modi dell'acqua si scrivono $2A_1+B_1$. Un fondamentale è attivo nell'infrarosso se la sua specie coincide con quella di una componente del dipolo.

## Onde e livelli {#livelli}

**Onda stazionaria.** Una forma che oscilla nel tempo senza propagarsi, somma di due onde che viaggiano in versi opposti. L'acqua delle vasche di Fenda si alza a un bordo mentre si abbassa all'altro con periodo di circa cinque secondi. Le frequenze permesse dipendono dalle condizioni ai bordi.

**Condizione al bordo.** Il vincolo imposto alla soluzione agli estremi di una regione, come lo spostamento nullo ai chiodi di una corda o la velocità nulla alle pareti di una vasca. Seleziona le forme e le frequenze dei modi. Cambiarla, aprendo un bordo, cambia lo spettro.

**Particella in una scatola.** Il modello quantistico di una particella confinata fra pareti infinitamente alte, con livelli $E_n=n^2\pi^2\hbar^2/(2mL^2)$ e funzioni d'onda sinusoidali. Per un elettrone in un nanometro il primo livello vale circa 0,38 elettronvolt. Le pareti infinite sono un'idealizzazione, e le buche reali hanno pochi livelli.

**Regola di Born.** Il postulato per cui il modulo al quadrato della funzione d'onda normalizzata è la densità di probabilità della posizione. Nello stato fondamentale della scatola la particella si trova più spesso al centro. La densità non descrive una traiettoria, e la funzione d'onda da sola non è una probabilità.

**Sovrapposizione.** Una combinazione lineare di stati, che è anch'essa uno stato possibile. Con due livelli della scatola sovrapposti con pesi uguali, una misura di energia dà ciascun valore con probabilità un mezzo. Va distinta da una miscela, che ha le stesse probabilità di energia e una densità di posizione immobile.

**Fase relativa.** La differenza fra le fasi di due stati sovrapposti, che cresce nel tempo con la pulsazione $(E_2-E_1)/\hbar$. Fa oscillare la densità di probabilità da un lato all'altro della scatola. Una fase comune a tutto lo stato lascia invariato ogni risultato di misura.

## Per verificare le voci {#verifica}

::: esercizio Collegare termini ed esempi [base]
Associa ciascun termine al suo esempio: decremento logaritmico, effetto isotopico, smorzatore a massa accordata, condizione al bordo. Esempi: la banda dell'acqua pesante verso 2700 onde per centimetro; la velocità nulla alle pareti di una vasca; il pennone della stazione Isse; la massa appesa sotto il telaio della pompa.
>>> soluzione
Decremento logaritmico e pennone; effetto isotopico e acqua pesante; smorzatore e massa sotto il telaio; condizione al bordo e pareti della vasca.
:::

::: esercizio Una frase da sistemare [base]
Correggi la frase: «l'anidride carbonica ha quattro modi, e poiché non ha un dipolo permanente nessuno di essi assorbe nell'infrarosso».
>>> soluzione
Il conteggio è giusto, il criterio sbagliato. Assorbono i modi che fanno variare il dipolo: lo stiramento antisimmetrico e i due piegamenti. Lo stiramento simmetrico è inattivo.
:::
