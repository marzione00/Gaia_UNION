---
id: m11
titolo: L'antenna dell'avamposto
sottotitolo: Come si raccoglie un segnale di microonde da una nube
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: righe spettrali; spettroscopia rotazionale; nube molecolare; censimento delle molecole interstellari
fonti: J. D. Kraus, Radio Astronomy, 2ª edizione, Cygnus-Quasar Books, 1986, capitoli 3 e 6, capitoli 3 e 6; P. Ryan e altri, in Radio Astronomy Instrumentation, Proceedings of the IEEE 97 (2009) 1382-1394; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, capitoli 6 e 10, capitolo 4; Libro della galassia, capitolo «Elementi e molecole della vita nello spazio», sezione «Riconoscere le molecole a distanza»
c-fluxp: 100*flux
c-Lstarp: 100*Lstar
---

## Lo strumento {#strumento}

L'antenna dell'avamposto è un paraboloide di dodici metri di diametro, con superficie di pannelli di alluminio regolati con una precisione di 0,12 millimetri di scarto quadratico medio.

Osserva fra 80 e 350 gigahertz, cioè fra 0,86 e 3,7 millimetri di lunghezza d'onda.

Il ricevitore è raffreddato a 4 kelvin con un criostato a ciclo chiuso, perché il rumore termico del ricevitore stesso sarebbe altrimenti molto maggiore del segnale.

## Perché la precisione della superficie conta {#precisione}

Un'antenna funziona bene finché le deviazioni dalla parabola ideale sono piccole rispetto alla lunghezza d'onda.

Il rendimento di superficie segue la relazione di Ruze:

$$\eta = \eta_0\, e^{-(4\pi\sigma/\lambda)^2} ,$$

con $\sigma$ lo scarto quadratico medio della superficie.

A 3,7 millimetri, con $\sigma = 0{,}12$ millimetri, l'esponente vale $-(4\pi \times 0{,}12/3{,}7)^2 = -0{,}166$, quindi il rendimento resta l'ottantacinque per cento di quello ideale.

A 0,86 millimetri l'esponente diventa $-3{,}07$ e il rendimento cade al quattro per cento.

La precisione della superficie fissa quindi la frequenza massima utilizzabile, e per questa antenna il limite pratico sta attorno ai 230 gigahertz.

## La risoluzione angolare {#risoluzione}

Il fascio di un'antenna ha una larghezza angolare

$$\theta \approx 1{,}22\,\frac{\lambda}{D} ,$$

che a 115 gigahertz, cioè 2,6 millimetri, con $D = 12$ metri vale $2{,}6\times10^{-4}$ radianti, pari a 55 secondi d'arco.

Il valore è modesto rispetto a un telescopio ottico, e per le nubi molecolari, che si estendono per molti primi d'arco, è sufficiente.

Osservare dettagli più fini richiede l'interferometria, cioè combinare più antenne distanti, tecnica che la colonia non ha.

## Il rumore e il tempo di integrazione {#rumore}

La sensibilità di una misura radio segue la relazione del radiometro:

$$\Delta T = \frac{T_{\text{sys}}}{\sqrt{B\,t}} ,$$

con $T_{\text{sys}}$ la temperatura di sistema, $B$ la larghezza di banda del canale e $t$ il tempo di integrazione.

Per l'antenna dell'avamposto, con $T_{\text{sys}} = 120$ kelvin e canali da 100 kilohertz, un'ora di integrazione dà

$$\Delta T = \frac{120}{\sqrt{10^{5} \times 3\,600}} = \frac{120}{1{,}90\times10^{4}} = 6{,}3 \ \text{millikelvin} .$$

Per rilevare una riga di ampiezza 20 millikelvin con rapporto fra segnale e rumore pari a cinque serve quindi $\Delta T = 4$ millikelvin, cioè 2,5 ore.

La dipendenza dalla radice del tempo spiega la tabella del modulo sui dati: ogni fattore dieci nella debolezza della riga costa un fattore cento nel tempo.

## Perché questo pianeta è un buon posto {#posto}

Tre caratteristiche di {{pianeta}} favoriscono l'osservazione a microonde, e il quaderno delle righe le elenca.

**L'atmosfera sottile.** A {{pBar|3}} bar la colonna di gas sopra l'antenna è metà di quella terrestre, e l'assorbimento atmosferico è proporzionale alla quantità di materia attraversata.

**Il freddo.** A {{Tc|1}} gradi il vapore acqueo nell'atmosfera è praticamente assente, e il vapore acqueo è il principale assorbitore nel millimetrico. La colonna di vapore precipitabile misurata vale 0,08 millimetri, contro i 2 o 3 dei siti terrestri migliori.

**La stella debole.** Una nana rossa che emette lo {{Lstarp|2}} per cento della luce solare contribuisce poco al rumore, e il cielo resta osservabile anche di giorno.

Lorcan Byrne nota che il terzo vantaggio è il più grande in pratica: l'antenna osserva ventiquattro ore su ventiquattro, quindi accumula in un anno quello che un sito terrestre accumula in tre.

## Che cosa lo strumento non può fare {#tace}

Quattro limiti, elencati nel registro.

**Non risolve.** Cinquantacinque secondi d'arco mescolano regioni diverse di una nube.

**Non vede sopra i 230 gigahertz.** Molte righe diagnostiche stanno più in alto.

**Non vede l'idrogeno molecolare.** Il tracciante principale resta invisibile, e tutte le abbondanze sono rapportate al monossido di carbonio con un fattore di conversione incerto del trenta per cento.

**Non distingue le componenti lungo la linea di vista.** Due nubi alla stessa velocità si sommano.

Il terzo limite è quello che Lorcan considera più serio, perché introduce un errore sistematico in ogni abbondanza pubblicata dall'avamposto.

## Come si calibra una misura radio {#calibrazione}

Un'antenna misura una potenza, e trasformarla in una temperatura di antenna richiede una calibrazione, che l'avamposto esegue ogni quindici minuti.

Il metodo si chiama calibrazione a carico caldo e freddo.

Si inserisce davanti al ricevitore un assorbitore a temperatura ambiente, poi uno raffreddato con azoto liquido, e si registrano le due potenze.

La relazione fra potenza e temperatura è lineare, quindi due punti la determinano:

$$T = T_{\text{fredda}} + (P - P_{\text{fredda}})\frac{T_{\text{calda}} - T_{\text{fredda}}}{P_{\text{calda}} - P_{\text{fredda}}} .$$

La calibrazione corregge insieme il guadagno del ricevitore, che deriva lentamente, e il suo rumore proprio.

## La correzione atmosferica {#atmosferica}

Resta da correggere l'assorbimento dell'atmosfera, che dipende dall'angolo di osservazione.

La quantità di atmosfera attraversata cresce con l'inverso del coseno dell'angolo dallo zenit, quindi

$$T_{\text{osservata}} = T_{\text{reale}}\, e^{-\tau/\cos z} ,$$

con $\tau$ la profondità ottica allo zenit.

Per {{pianeta}}, a 115 gigahertz, $\tau$ vale 0,018, un valore eccellente dovuto all'assenza di vapore acqueo.

A sessanta gradi dallo zenit l'attenuazione vale $e^{-0{,}036} = 0{,}965$, cioè il tre e mezzo per cento.

Per confronto, un sito terrestre di alta quota ha $\tau$ attorno a 0,1 nelle notti migliori, e un sito al livello del mare non osserva affatto a quella frequenza.

Il vantaggio di questo pianeta si misura quindi in un fattore cinque sulla profondità ottica, che si traduce in una temperatura di sistema minore e in tempi di integrazione ridotti.

## La misura di τ {#tau}

La profondità ottica si misura con una scansione in elevazione, osservando il cielo vuoto a diverse altezze.

La temperatura del cielo osservata vale

$$T_{\text{cielo}} = T_{\text{atm}}\left(1 - e^{-\tau/\cos z}\right) ,$$

quindi riportando in grafico il logaritmo della differenza contro $1/\cos z$ si ottiene una retta la cui pendenza è $\tau$.

Il metodo si chiama scansione a inclinazione, e l'avamposto lo esegue all'inizio di ogni notte di osservazione.

Lorcan Byrne nota che la misura dura otto minuti e ha evitato, in undici anni, diverse decine di campagne sprecate in condizioni meteorologiche cattive.

## Domande {#esercizi}

::: esercizio La relazione di Ruze [avanzato]
Calcola il rendimento relativo a 0,86 mm per un'antenna con σ = 0,12 mm.
>>> soluzione
$(4\pi \times 0{,}12/0{,}86)^2 = (1{,}753)^2 = 3{,}07$, quindi $\eta/\eta_0 = e^{-3{,}07} = 0{,}046$, cioè il quattro e mezzo per cento.
:::

::: esercizio Il tempo di integrazione [avanzato]
Quanto tempo serve per rilevare una riga di 8 mK con rapporto segnale-rumore 5, con $T_{\text{sys}} = 120$ K e canali da 100 kHz?
>>> soluzione
Serve $\Delta T = 1{,}6$ mK, quindi $t = (T_{\text{sys}}/\Delta T)^2/B = (120/0{,}0016)^2/10^{5} = 5{,}6\times10^{9}/10^{5} = 5{,}6\times10^{4}$ secondi, cioè 15,6 ore.
:::

::: esercizio Il vantaggio del freddo [medio]
Perché la temperatura bassa favorisce l'osservazione millimetrica?
>>> soluzione
Perché il vapore acqueo, principale assorbitore in quell'intervallo, è quasi assente a temperature molto sotto zero. La colonna di vapore precipitabile vale 0,08 millimetri contro i 2 o 3 dei siti terrestri migliori.
:::

::: esercizio Il limite sistematico [avanzato]
Perché l'invisibilità dell'idrogeno molecolare introduce un errore in tutte le abbondanze?
>>> soluzione
Perché le abbondanze si esprimono rispetto all'idrogeno molecolare, che va dedotto dal monossido di carbonio con un fattore di conversione incerto del trenta per cento. L'incertezza si propaga a ogni valore.
:::
