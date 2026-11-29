---
id: m06
titolo: Prua e rotta
sottotitolo: Dialogo al faro in rovina su come attraversare un corridoio di vento, e su quale vento misura davvero un drone in volo
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:faro
concetti: velocità relativa; somma e differenza di vettori; sistemi di riferimento; componenti cartesiane; coordinate polari e angoli di rotta
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafo «Vettori relativi: ciò che si osserva dipende da chi osserva»; il dialogo e i suoi numeri sono di fantasia
c-tp: 3000/12
c-dp: 8*tp
c-al: asin(8/12)*180/pi
c-vg: sqrt(144-64)
c-tc: 3000/vg
c-am: sqrt(64+vg^2)
c-ab: 180-atan(8/vg)*180/pi
c-af: ab+180
---
## La scena {#scena}

Il faro in rovina sorge su uno sperone di roccia, oltre un corridoio largo tre chilometri in cui il vento si incanala fra due catene di colline e soffia quasi sempre da ovest, costante, a circa otto metri al secondo. I vecchi coloni lo chiamano il fiume di sabbia. La colonia vuole rimettere in funzione la lanterna del faro come segnale per le carovane, e ogni giorno un drone leggero deve portare dall'altra parte del corridoio pezzi di ricambio e batterie. Il drone vola a dodici metri al secondo rispetto all'aria. Kwame Mensah e Selin Aydın discutono il piano di volo seduti sui gradini del faro, con la tavoletta di Kwame fra loro.

## Il dialogo {#dialogo}

**Kwame.** Il drone più semplice da programmare è quello che punta sempre verso il faro. Gli dai le coordinate del bersaglio, lui corregge la prua ogni secondo e prima o poi arriva.

**Selin.** Prima o poi, appunto. Se il drone punta sempre verso il faro, il vento lo spinge di lato, e lui corregge girando la prua ancora verso il faro, che però adesso è più controvento rispetto a lui. Disegna la traiettoria: è una curva che si piega verso valle e arriva al faro risalendo contro il vento. Si chiama curva di inseguimento, ed è più lunga della linea retta.

**Kwame.** Va bene, allora lo punto dritto attraverso il corridoio, perpendicolare al vento. È il modo più veloce di attraversare, no?

**Selin.** È il modo più veloce di attraversare il corridoio, sì. La componente della velocità del drone perpendicolare al corridoio è tutta la sua velocità rispetto all'aria, dodici metri al secondo, e il vento, che soffia lungo il corridoio, lascia intatta quella componente. Attraversi tre chilometri in circa {{tp|0}} secondi. In quei secondi però il vento ti trascina lungo il corridoio di $8 \times {{tp|0}}$ metri, cioè di circa {{dp|0}} metri. Arrivi dall'altra parte due chilometri a valle del faro.

**Kwame.** E poi risalgo lungo la riva.

**Selin.** Contro vento, a dodici meno otto, cioè a quattro metri al secondo rispetto al suolo. Due chilometri a quattro metri al secondo sono più di otto minuti. In tutto fanno più di dodici minuti.

**Kwame.** Allora conviene puntare un poco controvento fin dall'inizio, in modo che la deriva si annulli.

**Selin.** Sì. Vuoi che la velocità rispetto al suolo sia tutta perpendicolare al corridoio. La componente del drone lungo il corridoio, contro vento, deve allora valere otto metri al secondo, esattamente quanto il vento. Con una velocità rispetto all'aria di dodici, l'angolo $\alpha$ fra la prua e la perpendicolare al corridoio soddisfa $12\sin\alpha = 8$. Viene circa {{al|1}} gradi.

**Kwame.** Quasi quarantadue gradi controvento. Il drone vola di traverso come un granchio.

**Selin.** E la componente che resta per attraversare vale $12\cos\alpha$, cioè $\sqrt{12^2 - 8^2}$, circa {{vg|2}} metri al secondo. Attraversi in circa {{tc|0}} secondi, poco più di cinque minuti e mezzo, e arrivi proprio sotto il faro. È più lento della traversata perpendicolare, e molto più rapido della traversata perpendicolare seguita dalla risalita.

**Kwame.** Due strategie, due domande diverse. La prima minimizza il tempo per raggiungere l'altra riva, la seconda minimizza la deriva.

**Selin.** Esatto. E se il vento soffiasse più forte del drone, la seconda strategia diventerebbe impossibile: nessuna prua annullerebbe la deriva, perché il seno di un angolo non supera uno. Il drone arriverebbe comunque a valle, e la scelta migliore diventerebbe quella che riduce la deriva al minimo, con una prua diversa da entrambe le precedenti.

**Kwame.** Questo mi preoccupa meno della seconda questione. Il drone ha un anemometro a bordo. Durante la traversata con la prua controvento mi segnala un vento di circa dodici metri al secondo, che arriva da nord-ovest. La stazione meteorologica intanto dice otto metri al secondo da ovest. Uno dei due strumenti è guasto?

**Selin.** Nessuno dei due. L'anemometro del drone misura il vento rispetto al drone, cioè la velocità dell'aria nel riferimento del drone. È il vento apparente, quello che senti sul viso quando corri in una giornata calma. Nel riferimento del suolo l'aria ha velocità $\vec w$, il drone ha velocità $\vec v$; nel riferimento del drone l'aria ha velocità $\vec w - \vec v$.

**Kwame.** Fammi un esempio con i numeri.

**Selin.** Prendi l'asse $x$ verso est, lungo il corridoio, e l'asse $y$ verso nord, attraverso il corridoio. Durante la traversata il drone si muove rispetto al suolo verso nord a circa {{vg|2}} metri al secondo, e il vento vero soffia verso est a otto. Il vento apparente vale $(8,\ 0) - (0,\ {{vg|2}})$ metri al secondo: un modulo di circa {{am|1}} metri al secondo, diretto verso sud-est, cioè verso una rotta di circa {{ab|0}} gradi. Arriva quindi da circa {{af|0}} gradi, da nord-ovest. Il drone sente un vento più forte e più frontale di quello vero, perché ci aggiunge il vento della propria corsa. E il modulo vale proprio dodici per una ragione semplice: il vento apparente è l'opposto della velocità del drone rispetto all'aria.

**Kwame.** Quindi per ricavare il vento vero dal drone devo sommare al vento apparente la velocità del drone rispetto al suolo.

**Selin.** Proprio così: $\vec w = \vec w_\text{apparente} + \vec v$. E la velocità rispetto al suolo la ricavi dal ricevitore di posizione; l'elica conosce soltanto la velocità rispetto all'aria. I velisti fanno questo calcolo da secoli, a occhio, quando regolano le vele: una barca a vela risale il vento grazie al vento apparente che lei stessa produce.

**Kwame.** Un'ultima cosa. Se tutti questi venti dipendono da chi li misura, quale è quello vero?

**Selin.** Quello che chiamiamo vero è il vento nel riferimento del suolo, perché è quello che sposta la sabbia e muove le dune. È una scelta di convenzione, utile per le previsioni. Per il drone il vento che conta è quello apparente, perché è quello che agisce sulle sue eliche. Due descrizioni corrette, ciascuna adatta al suo scopo.

## Che cosa resta del dialogo {#resta}

Il dialogo usa una sola regola, la composizione delle velocità, in quattro situazioni diverse: la traversata perpendicolare, la traversata con correzione della deriva, il limite in cui il vento supera il drone e la differenza fra vento apparente e vento vero. In ogni caso la chiave è scrivere esplicitamente rispetto a che cosa si misura ogni velocità. Velocità del drone rispetto all'aria, dell'aria rispetto al suolo, del drone rispetto al suolo: con tre pedici, uno per ogni coppia, la somma si scrive senza ambiguità come $\vec v_{DS} = \vec v_{DA} + \vec v_{AS}$, e la regola dei pedici adiacenti che si cancellano evita gli errori di segno.

## Domande di controllo {#controllo}

::: esercizio Un drone più veloce [medio]
Con lo stesso vento di 8 m/s, un drone che vola a 20 m/s rispetto all'aria deve attraversare il corridoio senza deriva. Quale angolo di correzione serve e quanto dura la traversata di 3 km?
>>> soluzione
$\sin\alpha = 8/20 = 0{,}4$, quindi $\alpha \approx 23{,}6^\circ$. La velocità di attraversamento vale $\sqrt{20^2 - 8^2} \approx 18{,}3$ m/s, e la traversata dura circa $3000/18{,}3 \approx 164$ s.
:::

::: esercizio Vento apparente in coda [base]
Il drone vola verso est, nel verso del vento, a 12 m/s rispetto al suolo, con un vento vero di 8 m/s verso est. Quale vento apparente misura il suo anemometro?
>>> soluzione
$\vec w - \vec v = (8,\ 0) - (12,\ 0) = (-4,\ 0)$ m/s: un vento apparente di 4 m/s che arriva da est, cioè di fronte al drone, anche se il vento vero soffia alle sue spalle.
:::
