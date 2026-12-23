---
id: m03
titolo: Il pendolo e la gravità del pianeta
sottotitolo: Perché l'orologio della prima spedizione arrivò in ritardo
tipo: capitolo
livello: applica
minuti: 40
luogo: sito:spedizione, sito:osservatorio
concetti: pendolo semplice; approssimazione dei piccoli angoli; dipendenza del periodo da g e dalla lunghezza; misura di g con un pendolo; isocronismo; moto armonico e moto circolare uniforme
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezione 5.5; V. F. Lenzen, R. P. Multhauf, Development of Gravity Pendulums in the 19th Century, United States National Museum Bulletin 240 (1965); Dictionary of Scientific Biography, voce «Richer, Jean»
c-L1: 1
c-P1: 2*pi*sqrt(L1/g)
c-P1E: 2*pi*sqrt(L1/g0)
c-rate: sqrt(g/g0)
c-lossDay: 86400*(1-rate)
c-lossH: lossDay/3600
c-Ls: g/pi^2
c-LsE: g0/pi^2
c-Lb: 0.6
c-Pb: 2*pi*sqrt(2*Lb/(3*g))
c-Leq: 2*Lb/3
c-wrot: 2*pi/(dayH*3600)
c-acen: wrot^2*R*1000
c-acr: acen/g
c-acp: 100*acr
c-dTp: 50*acr
c-minday: dTp/100*1440
c-short: 100*(1-gRel)
c-alpha: 1.2e-5
c-dTemp: 10
c-drift: 0.5*alpha*dTemp*86400
c-Lm: 0.85
c-Pm: 2*pi*sqrt(Lm/g)
c-n20: 20*Pm
c-gm: 4*pi^2*Lm/Pm^2
c-dLm: 0.002
c-dt20: 0.2
c-relg: dLm/Lm + 2*dt20/n20
c-dg: relg*gm
---
## L'orologio che arrivò in ritardo {#ritardo}

Fra gli oggetti conservati al campo della prima spedizione c'è un orologio a pendolo, portato dalla Terra quasi per scherzo da un membro dell'equipaggio appassionato di strumenti antichi. Il diario di bordo racconta che, dopo le prime ventiquattro ore sul pianeta, l'orologio era in ritardo di quasi tre ore rispetto ai cronometri elettronici della navetta. Qualcuno pensò a un guasto del meccanismo. La spiegazione era un'altra, e la prima spedizione la trovò in poche righe di calcolo: l'orologio funzionava benissimo, ma su un pianeta con una gravità più debole il suo pendolo oscillava più lentamente.

Su {{pianeta}} la gravità vale {{gRel|2}} volte quella terrestre. Il periodo di un pendolo è inversamente proporzionale alla radice quadrata di $g$, quindi ogni oscillazione dura un fattore $\sqrt{g_0/g}$ in più, e l'orologio, che conta le oscillazioni, avanza al ritmo di {{rate|3}} secondi per ogni secondo vero. In un giorno terrestre di 86 400 secondi perde {{lossDay|0}} secondi, circa {{lossH|1}} ore. È il ritardo che sorprese la spedizione.

Un episodio molto simile accadde sulla Terra nel 1672. L'astronomo francese Jean Richer fu inviato dall'Accademia delle scienze di Parigi a Caienna, nella Guyana francese, a circa cinque gradi dall'equatore, per osservazioni astronomiche. Il suo orologio a pendolo, regolato a Parigi, a Caienna perdeva circa due minuti e mezzo al giorno; le ricostruzioni storiche riportano due minuti e 28 secondi. Per ottenere di nuovo il ritmo giusto Richer dovette accorciare il pendolo. Il risultato fu presto interpretato come la prova che la gravità all'equatore è un poco più debole che a Parigi. Questo capitolo ricostruisce il ragionamento di entrambe le scoperte.

## Il modello del pendolo semplice {#modello}

Un pendolo semplice è un modello: un punto materiale di massa $m$ appeso a un filo di lunghezza $L$, privo di massa e inestensibile, libero di oscillare in un piano verticale attorno al punto di sospensione. Un pendolo reale, come una sfera di metallo appesa a un filo sottile, si avvicina al modello quando la sfera è piccola rispetto alla lunghezza del filo e il filo pesa molto meno della sfera.

La posizione del pendolo è descritta da un solo numero, l'angolo $\theta$ fra il filo e la verticale, misurato in radianti e positivo da un lato. Sulla massa agiscono due forze: la tensione del filo, diretta lungo il filo verso il punto di sospensione, e il peso $mg$, diretto verso il basso. Conviene scomporre il peso in due parti. La componente lungo il filo, $mg\cos\theta$, si combina con la tensione e determina la forza centripeta che mantiene la massa sulla circonferenza. La componente perpendicolare al filo, tangente alla traiettoria, vale $-mg\sin\theta$ ed è quella che fa muovere la massa lungo l'arco: è la forza di richiamo del pendolo. Il segno meno indica che punta sempre verso la verticale.

Lo spostamento lungo l'arco è $s = L\theta$. Il secondo principio della dinamica applicato nella direzione tangente dà

$$m\,\frac{\mathrm{d}^2 s}{\mathrm{d}t^2} = -m g \sin\theta \qquad\Longrightarrow\qquad L\,\frac{\mathrm{d}^2 \theta}{\mathrm{d}t^2} = -g\sin\theta .$$

La massa compare in entrambi i membri e si semplifica. Il moto di un pendolo semplice è indipendente dalla massa appesa: una sfera di piombo e una di sughero, se l'aria non le frenasse in modo diverso, oscillerebbero insieme. Galileo descrisse esperimenti di questo tipo nei *Discorsi* del 1638, e la ragione è la stessa che rende uguale il tempo di caduta di corpi di massa diversa: la forza che li muove, il peso, è proporzionale alla massa, cioè alla stessa grandezza che misura la loro inerzia.

## L'approssimazione dei piccoli angoli {#piccoli}

L'equazione trovata non è ancora quella del moto armonico, perché a destra compare $\sin\theta$ e non $\theta$. La forza di richiamo del pendolo segue la legge di Hooke soltanto in modo approssimato, perché cresce meno che in proporzione all'angolo. Per angoli piccoli, però, il seno di un angolo espresso in radianti è molto vicino all'angolo stesso.

| Angolo | In radianti | $\sin\theta$ | Errore relativo di $\sin\theta \approx \theta$ |
|---|---|---|---|
| 5° | 0,08727 | 0,08716 | 0,13% |
| 10° | 0,17453 | 0,17365 | 0,51% |
| 20° | 0,34907 | 0,34202 | 2,1% |
| 30° | 0,52360 | 0,50000 | 4,7% |

Fino a una decina di gradi l'errore resta sotto l'uno per cento. Con la sostituzione $\sin\theta \approx \theta$ l'equazione diventa

$$\frac{\mathrm{d}^2 \theta}{\mathrm{d}t^2} = -\frac{g}{L}\,\theta ,$$

che è l'equazione del moto armonico con la grandezza $\theta$ al posto di $x$ e con

$$\omega^2 = \frac{g}{L} .$$

Il pendolo, per piccole oscillazioni, è un oscillatore armonico. La sua «costante elastica» è fatta di gravità invece che di un materiale elastico, e il posto della massa è preso dalla lunghezza. Tutto quanto stabilito nei capitoli precedenti si trasferisce: la soluzione è $\theta(t) = \theta_0\cos(\omega t + \varphi)$, il moto è isocrono, l'energia passa fra cinetica e potenziale due volte per ciclo.

::: errore Gradi o radianti
L'approssimazione $\sin\theta \approx \theta$ vale soltanto con l'angolo in radianti. In gradi il seno di 5° è circa 0,087, molto lontano da 5. Un errore frequente nei calcoli dei pendoli è inserire l'ampiezza in gradi nelle formule che la richiedono in radianti.
:::

## Il periodo del pendolo {#periodo}

Dalla pulsazione segue il periodo:

::: legge Periodo del pendolo semplice
Per piccole oscillazioni
$$T = 2\pi\sqrt{\frac{L}{g}},$$
indipendente dalla massa e, entro l'approssimazione dei piccoli angoli, dall'ampiezza.
:::

La formula contiene due sole grandezze, ed entrambe compaiono sotto radice. Un pendolo quattro volte più lungo ha un periodo doppio. Un pendolo portato su un pianeta con gravità quattro volte minore ha anch'esso un periodo doppio. La lunghezza e la gravità giocano ruoli opposti e simmetrici: allungare il pendolo equivale, per il suo ritmo, a indebolire la gravità.

Con i numeri di {{pianeta}}, dove $g = {{g|2}}\un{m/s^2}$, un pendolo lungo un metro ha periodo

$$T = 2\pi\sqrt{\frac{1\un{m}}{{{g|2}}\un{m/s^2}}} = {{P1|3}}\un{s},$$

contro {{P1E|3}} s sulla Terra. Il «pendolo che batte il secondo», quello che impiega un secondo per ogni mezza oscillazione e quindi ha periodo di due secondi, sulla Terra è lungo {{LsE|3}} m. Su {{pianeta}} deve essere lungo $L = g/\pi^2 = {{Ls|3}}\un{m}$. Il primo orologiaio della colonia, che ha costruito un orologio a pendolo per la scuola, ha dovuto accorciare il pendolo di oltre venti centimetri rispetto ai disegni terrestri.

Un'analisi dimensionale conferma la forma della formula. Le grandezze che potrebbero influire sul periodo sono la lunghezza in metri, la gravità in metri al secondo quadrato, la massa in chilogrammi e l'ampiezza, un numero puro. Nessuna combinazione di metri e metri al secondo quadrato contiene chilogrammi, quindi la massa non può entrare; l'unica combinazione con le dimensioni di un tempo è $\sqrt{L/g}$. L'analisi dimensionale lascia aperta soltanto la possibilità che il fattore numerico dipenda dall'ampiezza: è proprio ciò che succede alle grandi ampiezze, come mostra il modulo «Modello e limiti».

## Il pendolo fisico {#fisico}

Molti pendoli reali hanno la massa distribuita lungo il corpo: una sbarra, una porta, una gamba che oscilla mentre si cammina. Un corpo rigido libero di ruotare attorno a un asse orizzontale che non passa per il suo baricentro si chiama pendolo fisico. Il suo periodo per piccole oscillazioni è

$$T = 2\pi\sqrt{\frac{I}{m g d}},$$

dove $I$ è il momento d'inerzia rispetto all'asse di rotazione e $d$ la distanza fra l'asse e il baricentro. Il pendolo semplice è il caso particolare in cui tutta la massa sta a distanza $L$, con $I = mL^2$ e $d = L$, e la formula torna $2\pi\sqrt{L/g}$.

Per una sbarra sottile e uniforme di lunghezza $\ell$, appesa per un'estremità, $I = \frac13 m\ell^2$ e $d = \ell/2$, quindi

$$T = 2\pi\sqrt{\frac{2\ell}{3g}} .$$

Una sbarra lunga {{Lb|1}} m su {{pianeta}} oscilla con periodo {{Pb|3}} s, come un pendolo semplice lungo {{Leq|2}} m: la lunghezza equivalente di una sbarra appesa per un capo è due terzi della sua lunghezza. Le gambe di una persona che cammina sono pendoli fisici di questo tipo, e il ritmo naturale del passo, quello che si mantiene senza fatica, dipende dalla loro lunghezza e dalla gravità. Su un pianeta con gravità minore il passo naturale è più lento; gli esploratori della colonia lo notano nei primi giorni, quando camminano «come in un sogno».

## Misurare g con un pendolo {#misura}

La formula del periodo si può leggere al contrario: misurando la lunghezza e il periodo di un pendolo si ricava la gravità,

$$g = \frac{4\pi^2 L}{T^2} .$$

Fu per secoli il metodo più preciso per misurare $g$, e i geodeti lo usarono fino alla metà del Novecento. La misura di $L$ con un metro a nastro è facile; la misura del periodo richiede più attenzione. Un cronometro azionato a mano ha un'incertezza di circa due decimi di secondo, dovuta ai riflessi di chi lo usa, ed è un'incertezza grande rispetto a un periodo di due secondi. La soluzione è misurare il tempo di molte oscillazioni: l'incertezza del cronometro resta la stessa e si divide per il numero di oscillazioni.

Un esempio con i numeri. Un pendolo lungo $L = {{Lm|2}}\un{m}$ su {{pianeta}} ha periodo {{Pm|3}} s; venti oscillazioni durano {{n20|1}} s. Se la lunghezza è nota entro {{dLm|3}} m e il tempo delle venti oscillazioni entro {{dt20|1}} s, l'incertezza relativa su $g$ è la somma dell'incertezza relativa della lunghezza e del doppio di quella del tempo, perché il tempo compare al quadrato:

$$\frac{\Delta g}{g} = \frac{\Delta L}{L} + 2\,\frac{\Delta t}{t} = {{relg|4}} .$$

La misura dà quindi $g = ({{gm|2}} \pm {{dg|2}})\un{m/s^2}$. Il termine dominante è quello del tempo: per migliorare la misura conviene contare più oscillazioni piuttosto che misurare la lunghezza con un metro più preciso. Il modulo «Esperimento sul campo» di questo pianeta conduce la misura al cippo della prima spedizione, e il modulo sul progetto di misura insegna a scegliere il numero di oscillazioni.

::: metodo Contare le oscillazioni
Si fa partire il cronometro quando il pendolo passa per il punto più basso, invece che quando inverte il moto, perché nel punto più basso la massa è veloce e l'istante del passaggio è definito meglio. Si conta «zero» al primo passaggio nello stesso verso, poi «uno», «due» e così via, fino al numero scelto.
:::

## Gravità, rotazione e forma del pianeta {#rotazione}

Torniamo all'orologio di Richer. Isaac Newton, nei *Principia*, interpretò il ritardo di Caienna con due effetti. Il primo è la rotazione della Terra: un corpo all'equatore descrive ogni giorno una circonferenza ampia, e una piccola parte della gravità serve a fornirgli la forza centripeta, così il peso apparente diminuisce. Il secondo è la forma della Terra, schiacciata ai poli e allargata all'equatore: chi sta all'equatore è più lontano dal centro e la gravità è un po' più debole. Le misure con i pendoli in molte località diventarono così uno dei modi per determinare la forma del pianeta.

Lo stesso ragionamento vale su {{pianeta}}. Il pianeta compie un giro su se stesso in circa {{dayH|1}} ore e ha raggio di circa {{R|0}} km. All'equatore l'accelerazione centripeta richiesta dalla rotazione è

$$a_c = \omega_{\text{rot}}^2 R = {{acen|4}}\un{m/s^2},$$

pari allo {{acp|2}}% della gravità. Un pendolo all'equatore oscillerebbe quindi più lentamente che ai poli di circa la metà di questa frazione, lo {{dTp|2}}%, perché il periodo segue la radice di $g$. Su un orologio la differenza vale circa {{minday|1}} minuti al giorno, un valore simile a quello misurato da Richer: i coloni che intendono costruire orologi a pendolo per stazioni lontane dovranno regolarli località per località, come facevano gli astronomi del Seicento.

::: nota Che cosa misura davvero un pendolo
Un pendolo misura la gravità apparente nel luogo in cui si trova: la combinazione dell'attrazione del pianeta e dell'effetto della rotazione. Per questo il valore di $g$ che compare nelle schede dei pianeti è un valore medio di riferimento, e le misure locali se ne scostano di poco.
:::

## Quanto è preciso un orologio a pendolo {#precisione}

Corretto per la gravità del pianeta, un orologio a pendolo ha ancora un nemico: la temperatura. Un'asta d'acciaio si allunga di circa {{alpha}} della sua lunghezza per ogni kelvin di aumento della temperatura; il numero si chiama coefficiente di dilatazione lineare. Se fra il giorno e la notte la temperatura dell'aula della scuola cambia di {{dTemp}} gradi, la lunghezza del pendolo cambia di una frazione $\alpha\,\Delta T$, e il periodo, che segue la radice della lunghezza, cambia di metà di quella frazione. Accumulato su un giorno intero, l'effetto vale

$$\Delta t \approx \tfrac12\,\alpha\,\Delta T \cdot 86\,400\un{s} = {{drift|1}}\un{s}.$$

Qualche secondo al giorno sembra poco, ma per un orologio astronomico o per la navigazione era un errore inaccettabile. Gli orologiai inglesi del Settecento risolsero il problema con i pendoli compensati: George Graham, negli anni Venti del secolo, appese al pendolo un recipiente di mercurio, che dilatandosi verso l'alto spostava il baricentro in senso opposto all'allungamento dell'asta; John Harrison costruì pendoli a graticcio, con aste di ottone e d'acciaio disposte in modo che le dilatazioni dei due metalli si compensassero. Nei due casi l'idea è la stessa: conta la distanza fra il punto di sospensione e il centro di oscillazione, e la si mantiene costante combinando materiali che si dilatano in modo diverso.

Un pendolo ben compensato e chiuso in una cassa che lo protegge dalle correnti d'aria mantiene l'errore entro una frazione di secondo al giorno. Su {{pianeta}}, dove la temperatura media della superficie è di circa {{Tc|0}} °C e l'aria umida della laguna corrode i metalli, l'orologiaio della colonia ha scelto un'asta in fibra di carbonio, che si dilata pochissimo. Il modulo «Biografia di uno strumento» racconta come gli orologi abbiano poi abbandonato il pendolo per oscillatori più rapidi e più stabili.

::: sintesi Che cosa portarsi via
- La forza di richiamo del pendolo è la componente del peso tangente all'arco, $-mg\sin\theta$; la massa si semplifica.
- Per angoli piccoli, in radianti, $\sin\theta \approx \theta$ e il pendolo è un oscillatore armonico con $\omega^2 = g/L$ e $T = 2\pi\sqrt{L/g}$.
- Su {{pianeta}} un pendolo di un metro ha periodo {{P1|2}} s e un orologio a pendolo regolato sulla Terra perde circa {{lossH|1}} ore al giorno.
- Misurando $L$ e $T$ si ricava $g = 4\pi^2 L/T^2$; conviene cronometrare molte oscillazioni.
:::

## Domande di controllo {#controllo}

::: esercizio La massa raddoppiata [base]
Al pendolo dell'orologio della spedizione si appende una massa doppia, lasciando invariata la lunghezza. Il ritardo dell'orologio cambia?
>>> soluzione
No. Il periodo $2\pi\sqrt{L/g}$ è indipendente dalla massa, perché la massa compare sia nella forza di richiamo sia nell'inerzia e si semplifica. Per correggere il ritardo occorre accorciare il pendolo.
:::

::: esercizio Di quanto accorciare [medio]
Di quanto va accorciato un pendolo lungo un metro perché su {{pianeta}} abbia lo stesso periodo che aveva sulla Terra?
>>> soluzione
Il periodo resta lo stesso se il rapporto $L/g$ resta lo stesso: $L' = L\,g/g_0 = 1\un{m}\cdot{{gRel|2}}$. Il pendolo va quindi accorciato a {{gRel|2}} m, cioè di {{short|0}} cm.
:::

::: esercizio Il passo più lento [medio]
Perché una persona che cammina su {{pianeta}} tende a fare passi più lenti che sulla Terra, anche senza stancarsi di più?
>>> soluzione
La gamba che oscilla in avanti durante il passo si comporta come un pendolo fisico, con periodo proporzionale a $\sqrt{\ell/g}$. Con una gravità minore il periodo naturale della gamba si allunga di un fattore $\sqrt{g_0/g}$ e il ritmo spontaneo del passo rallenta.
:::
