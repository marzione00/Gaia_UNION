---
id: m17
titolo: Le parole dell'induzione
sottotitolo: Trenta termini dell'induzione elettromagnetica e dei circuiti oscillanti, dal flusso magnetico alla piezoelettricità, ciascuno con il significato che ha in questi moduli e, dove serve, con l'equivoco in cui si cade più spesso fra una bobina, un trasformatore, una radio e un sondaggio del sottosuolo
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: legge di Faraday; legge di Lenz; campi elettrici indotti; forza elettromotrice di moto; induttanza e circuiti RL; energia del campo magnetico; mutua induttanza e trasformatori; oscillazioni LC; risonanza e fattore di qualità; corrente alternata e impedenza; ricevitori radio; sondaggi a induzione
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», dal paragrafo «Prima di cominciare» al paragrafo «Ascoltare Giove», glossario e sintesi
---
Le voci seguono il percorso dei moduli del pianeta: l'induzione, le bobine, la corrente alternata, la risonanza, e infine il cielo radio e il sottosuolo che la colonia esplora con questi strumenti. Duccio Vannini e Tiziana Moretto le hanno raccolte per i nuovi tecnici degli impianti e dell'osservatorio di {{colonia}}, che prima di toccare un circuito con una bobina devono saper dire perché, interrompendone la corrente, può saltare una scintilla.

## Come sono ordinate le voci {#ordine}

Per ogni termine la voce spiega il significato e, dove è utile, riporta la formula. Le voci con un equivoco comune riportano l'errore più frequente. Le sezioni seguono l'ordine dei capitoli, dalla legge di Faraday agli strumenti dell'osservatorio.

Le voci si leggono meglio insieme ai moduli in cui compaiono. Il flusso, la legge di Faraday e la legge di Lenz sono il punto di partenza di tutti gli altri; l'induttanza e la mutua induttanza descrivono le bobine e i trasformatori della rete; la risonanza e il fattore di qualità spiegano la radio e i cristalli; le ultime voci collegano i circuiti al cielo e al sottosuolo di {{pianeta}}.

## L'induzione {#induzione}

**Flusso magnetico.** La grandezza $\Phi_B = BA\cos\theta$ che conta le linee di campo che attraversano una superficie; per una superficie curva si sommano i contributi dei suoi pezzi.

**Weber.** L'unità del flusso magnetico, pari a un tesla per un metro quadrato.

**Legge di Faraday.** La relazione $\mathcal E = -N\,d\Phi_B/dt$: la forza elettromotrice indotta in una bobina è proporzionale alla rapidità con cui cambia il flusso. *Equivoco comune:* credere che basti un campo intenso; un flusso costante, per quanto grande, induce una forza elettromotrice nulla.

**Legge di Lenz.** La regola per cui la corrente indotta circola nel verso che si oppone alla variazione di flusso che la produce, conseguenza della conservazione dell'energia. *Equivoco comune:* pensare che la corrente indotta si opponga sempre al campo esterno; quando il campo diminuisce, la corrente lo sostiene.

**Forza elettromotrice di moto.** La forza elettromotrice $B\ell v$ che compare in un conduttore lungo $\ell$ che si muove con velocità $v$ perpendicolarmente a un campo $B$, spiegata dalla forza di Lorentz sulle sue cariche.

**Campo elettrico indotto.** Il campo elettrico con linee chiuse che un campo magnetico variabile produce anche nello spazio vuoto, con circuitazione $-d\Phi_B/dt$; per esso il potenziale perde significato.

**Correnti parassite.** Le correnti indotte nei conduttori estesi da un campo magnetico che cambia, che scaldano i nuclei dei trasformatori, frenano le calamite in caduta nei tubi di rame e fanno funzionare le piastre a induzione e i cercametalli.

## Le bobine {#bobine}

**Induttanza.** Il rapporto $L = N\Phi_B/I$ fra il flusso concatenato con una bobina e la sua corrente; per un solenoide vale $\mu_0n^2A\ell$ e dipende soltanto dalla geometria e dal materiale del nucleo.

**Henry.** L'unità dell'induttanza, pari a un weber per ampere.

**Forza elettromotrice autoindotta.** La forza elettromotrice $-L\,dI/dt$ con cui una bobina si oppone alle variazioni della propria corrente. *Equivoco comune:* credere che una bobina blocchi la corrente continua; a regime la lascia passare come un filo.

**Costante di tempo.** Il tempo $L/R$ in cui la corrente di un circuito RL percorre il 63 per cento della strada verso il valore finale.

**Densità di energia magnetica.** L'energia per unità di volume $B^2/(2\mu_0)$ immagazzinata in un campo magnetico; per una bobina l'energia totale vale $\tfrac12LI^2$.

**Mutua induttanza.** Il coefficiente $M$ che lega la corrente in una bobina al flusso concatenato con un'altra, per cui una corrente variabile nella prima induce $-M\,dI_1/dt$ nella seconda.

## La corrente alternata {#alternata}

**Alternatore.** Una macchina in cui una bobina ruota in un campo, o un campo ruota davanti a bobine, e produce una forza elettromotrice sinusoidale di ampiezza $NBA\omega$.

**Valore efficace.** Il valore costante che dissiperebbe in una resistenza la stessa potenza media di una grandezza alternata; per una sinusoide vale l'ampiezza divisa per $\sqrt2$.

**Reattanza.** L'opposizione di una bobina, $\omega L$, o di un condensatore, $1/(\omega C)$, a una corrente alternata; la reattanza scambia energia con la sorgente senza dissiparla.

**Impedenza.** L'opposizione totale di un circuito in corrente alternata, $Z = \sqrt{R^2 + (X_L - X_C)^2}$, rapporto fra le ampiezze della tensione e della corrente.

**Fattore di potenza.** Il coseno dello sfasamento fra tensione e corrente, che moltiplicato per i valori efficaci dà la potenza media assorbita.

**Trasformatore.** Due bobine sullo stesso nucleo di ferro, in cui le tensioni stanno come i numeri di spire; funziona soltanto con un flusso che cambia, cioè in corrente alternata.

**Profondità di penetrazione.** Lo spessore $\sqrt{2/(\mu_0\sigma\omega)}$ entro cui un campo o una corrente alternata penetrano in un conduttore; nel rame vale circa nove millimetri a 50 hertz.

## La risonanza {#risonanza}

**Circuito LC.** Un circuito con una bobina e un condensatore, in cui l'energia oscilla fra campo elettrico e campo magnetico come in una massa su una molla.

**Frequenza di risonanza.** La frequenza propria $f_0 = 1/(2\pi\sqrt{LC})$ di un circuito LC, alla quale le reattanze della bobina e del condensatore si compensano.

**Fattore di qualità.** Il numero $Q = \sqrt{L/C}/R$, pari a $2\pi$ volte l'energia immagazzinata divisa per quella dissipata in un ciclo; misura la selettività di un circuito risonante. *Equivoco comune:* credere che alla risonanza il circuito produca energia; l'energia viene sempre dalla sorgente.

**Larghezza di banda.** L'intervallo di frequenze, largo circa $f_0/Q$, in cui un circuito risonante risponde con almeno metà della potenza massima.

**Supereterodina.** Un ricevitore che mescola il segnale con quello di un oscillatore locale e porta la differenza a una frequenza intermedia fissa, dove si filtra e si amplifica.

## Il cielo e il sottosuolo {#cielo}

**Jansky.** L'unità con cui i radioastronomi misurano il flusso delle sorgenti, pari a $10^{-26}$ watt per metro quadrato per hertz, dal nome dello scopritore delle onde radio della Galassia.

**Giorno siderale.** Il tempo in cui un pianeta ruota una volta rispetto alle stelle, più corto del giorno solare per un pianeta che ruota nel verso della sua orbita; sulla Terra vale 23 ore e 56 minuti.

**Radiazione di sincrotrone.** L'emissione di elettroni velocissimi che spiraleggiano nei campi magnetici, più intensa alle frequenze basse, che forma il fruscio radio della Galassia.

**Sondaggio a induzione.** Il metodo che ricava la conducibilità del sottosuolo di un pianeta o di una luna dal campo indotto dalle variazioni di un campo esterno, con cui si è scoperto l'oceano di Europa.

**Piezoelettricità.** La proprietà di alcuni cristalli, come il quarzo, di sviluppare cariche quando si deformano e di deformarsi sotto una tensione; i cristalli di quarzo fanno da circuiti risonanti con fattori di qualità di decine di migliaia.

## Per verificare le voci {#verifica}

::: esercizio La frequenza di risonanza [base]
Quale frequenza di risonanza ha un circuito con 25 µH e 400 pF?
>>> soluzione
$f_0 = 1/(2\pi\sqrt{2{,}5\times10^{-5}\times4\times10^{-10}}) = 1/(2\pi\times10^{-7}) \approx 1{,}6$ MHz.
:::

::: esercizio Il valore efficace [base]
Una tensione alternata ha un valore efficace di 230 V. Fra quali valori oscilla?
>>> soluzione
L'ampiezza vale $230\sqrt2 \approx 325$ V, e la tensione oscilla fra circa $-325$ e $+325$ V.
:::
