---
id: m17
titolo: Le parole delle onde
sottotitolo: Trentadue termini delle onde e del suono, dall'onda meccanica al campionamento, ciascuno con il significato che ha in questi moduli e, dove serve, con l'equivoco in cui si cade più spesso
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: onda meccanica; onde trasversali e longitudinali; lunghezza d'onda, frequenza e velocità; velocità su una corda; energia e potenza di un'onda; sovrapposizione e interferenza; riflessione; onde stazionarie e modi normali; velocità del suono; intensità e livello sonoro; colonne d'aria e armoniche; effetto Doppler; onde d'urto e numero di Mach; dispersione, velocità di fase e di gruppo; impedenza; analisi di Fourier e campionamento
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», dal paragrafo «Onde meccaniche: propagazione e trasporto di energia» al paragrafo «Onde, frequenze, analisi di Fourier e campionamento», e glossario
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
---
## Come sono ordinate le voci {#ordine}

Le voci seguono il percorso dei moduli del pianeta: che cos'è un'onda, come viaggia e che cosa trasporta, come si sommano le onde, il suono, e infine le proprietà delle onde reali e gli strumenti per analizzarle. Freya Halvorsen le ha scritte per i tecnici degli allarmi di {{colonia}}, e le rilegge ogni volta che uno di loro confonde la frequenza con la velocità.

## Le onde {#onde}

**Onda meccanica.** Una perturbazione che si propaga in un mezzo materiale, trasportando energia e informazione senza trasportare il mezzo. *Equivoco comune:* credere che l'onda porti con sé il mezzo; ogni porzione del mezzo oscilla attorno alla sua posizione e vi ritorna.

**Onda trasversale.** Un'onda in cui il mezzo si sposta perpendicolarmente alla direzione di propagazione, come in una corda scossa. Si propaga nei solidi e lungo le corde, mai all'interno dei fluidi.

**Onda longitudinale.** Un'onda in cui il mezzo si sposta nella direzione di propagazione, come il suono nell'aria. Si propaga in tutti i mezzi.

**Lunghezza d'onda.** La distanza fra due creste successive di un'onda periodica, $\lambda$.

**Frequenza.** Il numero di oscillazioni al secondo di un punto del mezzo, in hertz. È fissata dalla sorgente e resta la stessa quando l'onda passa da un mezzo all'altro.

**Periodo.** Il tempo di un'oscillazione completa, l'inverso della frequenza.

**Velocità di un'onda.** La velocità con cui la forma dell'onda avanza, $v = \lambda f$. Dipende dal mezzo. *Equivoco comune:* pensare che una frequenza più alta faccia correre l'onda più in fretta; cambia la lunghezza d'onda, e la velocità resta quella del mezzo.

**Onda armonica.** Un'onda con profilo sinusoidale, $y = A\sin(kx - \omega t)$, con ampiezza $A$, numero d'onda $k = 2\pi/\lambda$ e pulsazione $\omega = 2\pi f$.

**Velocità su una corda.** La velocità delle onde su una corda tesa, $\sqrt{T/\mu}$, che cresce con la tensione e diminuisce con la massa per unità di lunghezza.

**Equazione delle onde.** L'equazione $\partial^2 y/\partial t^2 = v^2\,\partial^2 y/\partial x^2$, ricavata dalla seconda legge di Newton per piccole deformazioni, le cui soluzioni sono forme che viaggiano senza deformarsi.

**Potenza di un'onda.** L'energia che un'onda trasporta in un secondo. Per un'onda armonica cresce con il quadrato dell'ampiezza e con il quadrato della frequenza.

## Sommare le onde {#sommare}

**Principio di sovrapposizione.** Per onde di piccola ampiezza, lo spostamento prodotto da più onde è la somma degli spostamenti prodotti da ciascuna.

**Interferenza.** Il rafforzamento o l'indebolimento di due onde della stessa frequenza che si sovrappongono, secondo che arrivino in fase o in opposizione.

**Riflessione.** Il ritorno di un'onda a un confine. Su una corda con un estremo fisso l'onda torna capovolta; in generale la frazione riflessa dipende dalla differenza delle impedenze dei due mezzi.

**Onda stazionaria.** La sovrapposizione di due onde uguali che viaggiano in versi opposti, con nodi fermi e ventri di ampiezza massima.

**Modi normali.** Le onde stazionarie possibili in un sistema limitato, come una corda fissata agli estremi, con frequenze $f_n = n v/(2L)$.

**Armoniche.** Le frequenze multiple intere della fondamentale. Le loro proporzioni nel suono di uno strumento determinano il timbro.

**Battimenti.** L'oscillazione periodica dell'ampiezza della somma di due onde di frequenze vicine, con una frequenza uguale alla loro differenza.

**Risonanza.** La risposta di grande ampiezza di un sistema spinto con una frequenza vicina a una delle sue frequenze proprie. Il fattore di qualità misura quanto la risposta è grande e stretta.

## Il suono {#suono}

**Velocità del suono.** In un gas ideale, $\sqrt{\gamma RT/M}$: cresce con la temperatura, diminuisce con la massa molare ed è indipendente dalla pressione. Sul pianeta vale circa {{cs|0}} m/s.

**Intensità.** La potenza di un'onda per unità di superficie perpendicolare alla propagazione, in watt per metro quadrato.

**Livello sonoro.** L'intensità espressa in decibel, $10\log_{10}(I/I_0)$ con $I_0 = 10^{-12}$ W/m². Dieci decibel in più indicano un'intensità dieci volte maggiore.

**Colonna d'aria.** L'aria in un tubo, che ha modi normali come una corda: in un tubo aperto ai due estremi tutte le armoniche, in un tubo chiuso a un estremo soltanto quelle dispari.

**Effetto Doppler.** La variazione della frequenza percepita quando la sorgente o l'osservatore si muovono rispetto al mezzo. *Equivoco comune:* credere che la frequenza cresca mentre la sorgente si avvicina; resta più alta e quasi costante durante l'avvicinamento, e cala quando la sorgente passa, tanto più bruscamente quanto più vicino passa.

**Onda d'urto.** Il fronte conico prodotto da una sorgente più veloce delle onde che emette, o il fronte ripido in cui si trasforma un'onda di grande ampiezza.

**Numero di Mach.** Il rapporto fra la velocità di un corpo e quella del suono nel mezzo in cui si muove.

## Le onde reali {#reali}

**Impedenza acustica.** Il prodotto della densità del mezzo per la velocità del suono, $Z = \rho c$. Decide quanta energia una vibrazione passa al mezzo e quanta energia attraversa un confine fra due mezzi.

**Dispersione.** La dipendenza della velocità di un'onda dalla sua lunghezza d'onda o dalla sua frequenza.

**Velocità di gruppo.** La velocità con cui avanza un gruppo di onde, e con esso l'energia. In un mezzo dispersivo differisce dalla velocità delle singole creste, la velocità di fase.

**Assorbimento.** La trasformazione dell'energia di un'onda in calore lungo il percorso, che cresce con la frequenza ed è molto forte nell'aria sottile del pianeta.

**Analisi di Fourier.** La scomposizione di un segnale in una somma di sinusoidi di frequenze diverse, il suo spettro.

**Campionamento.** La misura di un segnale a intervalli regolari. Per rappresentare una frequenza bisogna campionare almeno due volte per ciclo; altrimenti compaiono frequenze false, l'aliasing.

## Per verificare le voci {#verifica}

::: esercizio Frequenza e lunghezza d'onda [base]
Un suono di 260 Hz viaggia nell'aria del pianeta, a circa {{cs|0}} m/s, e poi entra in un blocco, dove il suono viaggia a 343 m/s. Che cosa cambia e che cosa resta uguale?
>>> soluzione
La frequenza resta 260 Hz. La lunghezza d'onda passa da circa un metro a circa 1,3 metri, perché la velocità del mezzo è cambiata.
:::

::: esercizio Il Doppler che non sale [base]
Un rover si avvicina a velocità costante a un osservatore fermo, suonando il cicalino. L'osservatore sente un suono che diventa sempre più acuto?
>>> soluzione
No: sente un suono più acuto di quello emesso ma costante, finché il rover si avvicina, e un suono più grave, costante anch'esso, quando il rover lo ha superato. Cresce soltanto l'intensità, perché il rover è più vicino.
:::
