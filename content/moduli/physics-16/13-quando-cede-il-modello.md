---
id: m13
titolo: Quando il pendolo smette di essere armonico
sottotitolo: Le grandi ampiezze, il giro completo e i criteri per giudicare un modello
tipo: limiti
livello: approfondisci
minuti: 35
luogo: minore:faro, raro:arco
concetti: approssimazione dei piccoli angoli; limiti del modello ideale (grandi ampiezze, attrito); isocronismo; conservazione dell'energia e ritratto di fase; incertezza di una misura di tempo
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezione «Limiti dell'approssimazione armonica»; M. Abramowitz, I. A. Stegun, Handbook of Mathematical Functions (1964), capitolo 17 sugli integrali ellittici
c-L: 6
c-P0: 2*pi*sqrt(L/g)
c-P30: P0*1.01741
c-P90: P0*1.18034
c-dP30: P30-P0
c-vtop: sqrt(4*g*L)
c-vloop: sqrt(5*g*L)
---
## La lanterna del faro {#lanterna}

Sul faro di navigazione della zona, la lanterna è appesa a una catena sotto una tettoia, perché in caso di guasto si possa abbassare a mano. Nelle notti di tempesta il vento la fa oscillare con ampiezze che arrivano a trenta gradi e oltre. Un tecnico della colonia, che usa il ritmo della lanterna per stimare la forza del vento, si è accorto che nelle oscillazioni più ampie il periodo si allunga: con la tempesta piena la lanterna sembra «trattenersi» agli estremi. Ha ragione, e il fatto è una buona occasione per esaminare con precisione dove e perché il modello del pendolo armonico smette di funzionare.

Il modulo ha due scopi. Il primo è quantitativo: stabilire di quanto il periodo vero si scosta da quello della formula $2\pi\sqrt{L/g}$ al crescere dell'ampiezza. Il secondo è di metodo: imparare a decidere quando un modello approssimato è «abbastanza buono», un giudizio che dipende da che cosa si vuole fare con il risultato.

## Perché le oscillazioni ampie sono più lente {#perche}

Nel pendolo la forza di richiamo è proporzionale a $\sin\theta$, mentre nel modello armonico è proporzionale a $\theta$. Per angoli grandi il seno cresce meno dell'angolo: a trenta gradi, cioè 0,524 radianti, il seno vale 0,500, circa il 5% in meno. Agli estremi di un'oscillazione ampia la forza che riporta indietro il pendolo è quindi più debole di quella che il modello armonico gli attribuisce. Il pendolo accelera meno, raggiunge il centro più tardi, e il periodo si allunga.

Lo sviluppo in serie del seno, $\sin\theta = \theta - \theta^3/6 + \dots$, mostra che la prima correzione è proporzionale al cubo dell'angolo. Un calcolo che porta questa correzione nell'equazione del moto, svolto nei testi di meccanica, dà per il periodo la formula approssimata

$$T \approx 2\pi\sqrt{\frac{L}{g}}\left(1 + \frac{\theta_0^2}{16} + \frac{11\,\theta_0^4}{3072} + \dots\right),$$

con l'ampiezza $\theta_0$ in radianti. Il periodo esatto si esprime con una funzione speciale, l'integrale ellittico completo di prima specie, che si calcola numericamente.

## La tabella delle correzioni {#tabella}

| Ampiezza | Periodo esatto diviso $2\pi\sqrt{L/g}$ | Con la correzione $\theta_0^2/16$ |
|---|---|---|
| 5° | 1,00048 | 1,00048 |
| 10° | 1,00191 | 1,00190 |
| 20° | 1,00767 | 1,00762 |
| 30° | 1,01741 | 1,01713 |
| 45° | 1,03997 | 1,03855 |
| 60° | 1,07318 | 1,06854 |
| 90° | 1,18034 | 1,15421 |
| 120° | 1,37288 | 1,27416 |
| 150° | 1,76220 | 1,42837 |
| 170° | 2,43936 | 1,55022 |

La tabella contiene tre informazioni. Fino a una ventina di gradi la formula dei piccoli angoli sbaglia di meno dell'uno per cento. La correzione $\theta_0^2/16$ è eccellente fino a trenta gradi e accettabile fino a sessanta. Oltre i novanta gradi il periodo cresce rapidamente e ogni formula approssimata diventa inutile: quando l'ampiezza si avvicina a 180°, con il pendolo quasi capovolto, il periodo tende all'infinito, perché il pendolo impiega un tempo sempre più lungo a lasciare la posizione di equilibrio instabile in cima.

Per la lanterna, appesa a una catena di {{L}} m, il periodo dei piccoli angoli è {{P0|3}} s; a trenta gradi diventa {{P30|3}} s, più lungo di {{dP30|3}} s. Il tecnico del faro, cronometrando dieci oscillazioni, misura una differenza di quasi un secondo: abbastanza da accorgersene.

## Oltre il mezzo giro: il pendolo che gira {#giro}

Il ritratto di fase, introdotto nel secondo capitolo di campo, chiarisce che cosa succede alle energie più alte. Per piccole ampiezze le curve sono ellissi. Al crescere dell'energia si deformano, appiattendosi agli estremi, dove il pendolo rallenta più di quanto farebbe un oscillatore armonico. Esiste un'energia critica, quella necessaria a portare il pendolo esattamente in cima, oltre la quale il moto cambia natura: il pendolo smette di oscillare e comincia a girare sempre nello stesso verso. La curva che separa i due comportamenti si chiama separatrice.

Per un pendolo a catena o a filo, che può allentarsi, girare richiede di più: in cima la tensione non deve annullarsi, e la velocità nel punto più basso deve almeno valere $\sqrt{5gL}$, cioè {{vloop|1}} m/s per la lanterna. Una sbarra rigida, che non si piega, gira già con $\sqrt{4gL} = {{vtop|1}}\un{m/s}$. Il dettaglio mostra che il passaggio dal modello del pendolo semplice a quello di un corpo reale può cambiare le conclusioni proprio nei regimi estremi.

## Gli altri limiti del modello {#altri}

L'ampiezza è il limite più studiato, ma ne esistono altri. Il modello del pendolo semplice trascura anche:

- **la massa del filo o della catena**, che sposta il baricentro verso il punto di sospensione e accorcia la lunghezza efficace; per la lanterna, con una catena pesante, il periodo misurato è un poco più breve di quello calcolato con la lunghezza totale;
- **le dimensioni del corpo appeso**, che fanno del pendolo un pendolo fisico; per una lanterna grande la distanza da usare è quella del baricentro, corretta per il momento d'inerzia;
- **l'attrito dell'aria e del perno**, che smorza le oscillazioni e, per un fattore di qualità alto, cambia pochissimo il periodo;
- **l'elasticità del filo**, che accoppia l'oscillazione angolare a una piccola oscillazione in lunghezza;
- **il vento**, che sulla lanterna diventa la forza principale nelle notti di tempesta.

Per una molla valgono limiti analoghi: oltre il limite elastico la legge di Hooke cessa di valere; una molla pesante ha una massa efficace che si somma a quella appesa, circa un terzo della propria; una boa spinta tanto da uscire dall'acqua o da affondare del tutto perde la proporzionalità fra spinta e spostamento.

## Quando un modello è abbastanza buono {#criterio}

La domanda «il modello del pendolo armonico è corretto?» non ha una risposta assoluta. Ha una risposta relativa all'uso. Un criterio pratico confronta l'errore del modello con l'incertezza delle misure con cui lo si vuole confrontare. Nell'esperimento al cippo la gravità era misurata con un'incertezza relativa di circa l'1,3%, e il periodo entra al quadrato nella formula di $g$: un errore del modello sul periodo di una parte su mille produce un errore di due parti su mille su $g$, molto sotto l'incertezza della misura. Dalla tabella, l'errore sul periodo resta sotto lo 0,2% fino a una decina di gradi: con ampiezze di quel tipo il modello armonico è più che adeguato.

Per un orologio di precisione il criterio è molto più severo: un errore del periodo di una parte su diecimila corrisponde a quasi nove secondi al giorno. Per questo gli orologiai usano oscillazioni di uno o due gradi e mantengono l'ampiezza il più costante possibile. Lo stesso modello è dunque ottimo per una misura scolastica e insufficiente per un orologio, senza contraddizione, perché il giudizio su un modello dipende dalla precisione richiesta.

## Domande di controllo {#controllo}

::: esercizio Il limite dei venti gradi [medio]
Usando la tabella, stabilisci l'ampiezza massima per cui l'errore della formula dei piccoli angoli sul calcolo di $g$ resta sotto l'1%.
>>> soluzione
Poiché $g \propto T^{-2}$, un errore relativo $\epsilon$ sul periodo diventa circa $2\epsilon$ su $g$. Serve quindi un errore sul periodo sotto lo 0,5%: dalla tabella vale 0,19% a 10° e 0,77% a 20°. Il limite cade a circa 16°, e una regola prudente è restare sotto i 15°.
:::

::: esercizio Più lento o più veloce [base]
La lanterna oscilla a 45° in una notte di tempesta. Il tecnico usa la formula $2\pi\sqrt{L/g}$ per prevedere il periodo. La sua previsione sarà troppo lunga o troppo corta, e di quanto?
>>> soluzione
Troppo corta: alle grandi ampiezze il periodo vero è più lungo. A 45° il fattore di correzione è circa 1,040, quindi la formula sottostima il periodo del 4%.
:::
