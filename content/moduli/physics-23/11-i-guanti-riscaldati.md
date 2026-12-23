---
id: m11
titolo: I guanti riscaldati
sottotitolo: Dialogo nelle serre abbandonate fra la tecnica delle tute e lo studente, che vuole guanti più caldi per i turni di notte e non sa se gli serva un filo riscaldante più grosso o più sottile, e scopre con lei che la risposta dipende da che cosa resta fisso, la tensione o la corrente, e perché il calore si concentra dove la resistenza è maggiore
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:serre-abbandonate
concetti: potenza ed effetto Joule; legge di Ohm e resistenza; resistori in serie e in parallelo; resistività e sua dipendenza dalla temperatura; forza elettromotrice e resistenza interna
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Potenza ed effetto Joule» e «Resistori in serie e in parallelo»; il dialogo è di fantasia
---
## La scena {#scena}

Le serre di Marva furono chiuse anni fa, quando il borgo costruì le cupole più grandi di Paora, e da allora sono depressurizzate e gelide come la pianura. Sotto i bancali vuoti restano però i tappeti riscaldanti che tenevano tiepido il terreno delle colture, lunghi fili isolati disposti a serpentina. Ingvild Haugen è venuta a recuperarli per costruire nuovi riscaldatori per le tute, e Pietro Sartori, che ha passato la notte precedente a lavorare all'aperto con le dita intorpidite, ha una richiesta precisa.

## Il dialogo {#dialogo}

**Pietro.** I guanti della mia tuta scaldano troppo poco. Se ci mettessi un filo riscaldante più spesso, che porta più corrente, scalderebbero di più?

**Ingvild.** Dipende da una cosa che hai lasciato fuori: che cosa resta fisso quando cambi il filo. Il circuito dei guanti è alimentato dalla batteria della tuta, che dà ventiquattro volt. Con la tensione fissa, la potenza vale $V^2/R$. Un filo più spesso ha una resistenza minore, e quindi sviluppa più calore.

**Pietro.** Allora avevo ragione.

**Ingvild.** In questo caso sì, ma per il motivo giusto: meno resistenza, più corrente, e la corrente cresce più di quanto cali la resistenza. Oggi ogni guanto ha un filo da 72 ohm. A 24 volt passa un terzo di ampere, e la potenza è $24^2/72 = 8$ watt per guanto. Con un filo da 36 ohm la corrente raddoppia e la potenza pure: 16 watt.

**Pietro.** E allora perché non mettiamo un filo da un ohm e abbiamo mani bollenti?

**Ingvild.** Per tre ragioni. La prima: a 24 volt un filo da un ohm porterebbe 24 ampere, e dissiperebbe 576 watt, abbastanza per bruciare il guanto e la mano. La seconda: la batteria della tuta ha una resistenza interna, e con correnti grandi una parte della tensione cade dentro di lei; la potenza si sposterebbe dal guanto alla batteria. La terza: la batteria contiene un'energia limitata. Con 16 watt per guanto invece di 8, la riserva per il riscaldamento delle mani dura la metà.

**Pietro.** Quindi c'è un giusto mezzo. E se la tuta avesse un circuito che tiene fissa la corrente, invece della tensione?

**Ingvild.** Allora varrebbe il contrario. A corrente fissa la potenza è $RI^2$, e un filo con resistenza maggiore, più sottile o più lungo, scalda di più. È per questo che la domanda «filo grosso o filo sottile» non ha risposta finché non si dice quale grandezza è imposta dal generatore. Le batterie, come quella della tuta, impongono più o meno la tensione.

**Pietro.** Però una cosa non mi torna. Nel tappeto della serra il filo è tutto uguale, eppure ricordo che qui i vecchi coltivatori trovavano dei punti più caldi.

**Ingvild.** Vieni a vedere. Questo tratto è stato giuntato: qualcuno ha riparato un'interruzione attorcigliando insieme i due capi e coprendoli con del nastro. Il giunto ha una resistenza un po' più alta del filo, perché il contatto fra i capi è imperfetto. Nel filo, in serie, la corrente è la stessa dappertutto, e la potenza $RI^2$ si concentra dove la resistenza è maggiore: nel giunto.

**Pietro.** E più si scalda, più la sua resistenza cresce.

**Ingvild.** Esatto, per i metalli la resistività cresce con la temperatura, e il giunto si scalda ancora di più. In una tuta un punto così può bruciare l'imbottitura. Per questo nei miei guanti i fili sono saldati, mai attorcigliati, e ogni giunto viene misurato.

**Pietro.** Un'altra idea. Ho due guanti. Se li collegassi in serie, uno dopo l'altro, invece che separati sulla batteria?

**Ingvild.** Facciamo il conto con i fili da 72 ohm. In parallelo, ciascuno direttamente sulla batteria, ricevono 24 volt ciascuno e dissipano 8 watt ciascuno, 16 in tutto. In serie formano un'unica resistenza da 144 ohm, la corrente scende a un sesto di ampere, e la potenza totale diventa $24^2/144 = 4$ watt, due per guanto. Collegarli in serie ridurrebbe il calore a un quarto.

**Pietro.** E se si rompe il filo di un guanto?

**Ingvild.** In parallelo l'altro guanto continua a scaldare. In serie si spengono tutti e due, perché il circuito si interrompe. Per una tuta usata a quaranta gradi sotto zero, preferisco il parallelo.

**Pietro.** Ultima domanda. Al freddo il filo resiste meno, giusto? Allora scalda di più quando serve.

**Ingvild.** Un poco. Fra venti gradi e quaranta sotto zero la resistenza di un filo di rame cala di quasi un quarto, e a tensione fissa la potenza crescerebbe di quasi un terzo. I fili riscaldanti si fanno però con leghe come il nichel cromo, la cui resistività cambia pochissimo con la temperatura, proprio perché il riscaldatore dia la stessa potenza in ogni condizione. È un'altra scelta di progetto.

**Pietro.** E dove conviene mettere il filo dentro il guanto? Lo distribuisco uniforme su tutta la mano?

**Ingvild.** Le dita perdono calore più del palmo, perché sono sottili e hanno molta superficie rispetto al volume. Conviene dare loro più potenza. Con un solo filo in serie la corrente è la stessa dappertutto, e la potenza per centimetro dipende dalla resistenza per centimetro: nelle dita si usa un tratto di filo più sottile, o più fitto, che ha una resistenza maggiore per unità di lunghezza e quindi scalda di più a parità di corrente.

**Pietro.** È lo stesso effetto del giunto, ma voluto.

**Ingvild.** Esattamente, con la differenza che il tratto sottile è progettato per reggere quel calore e lo distribuisce su qualche centimetro. Un riscaldatore ben fatto mette la potenza dove serve, e la tiene sotto controllo con un sensore di temperatura che stacca il circuito se le dita superano i quaranta gradi.

## Che cosa resta {#bilancio}

Per un riscaldatore la potenza vale $V^2/R$ se la tensione è fissa e $RI^2$ se è fissa la corrente: a tensione fissa un filo di resistenza minore scalda di più, a corrente fissa uno di resistenza maggiore. Correnti troppo grandi sono limitate dalla resistenza interna della batteria, dalla sicurezza e dall'energia disponibile. In un filo in serie la potenza si concentra dove la resistenza è maggiore, per esempio in un giunto imperfetto, che può surriscaldarsi. Due riscaldatori uguali in serie dissipano un quarto della potenza che dissipano in parallelo.

## Domande di controllo {#controllo}

::: esercizio La potenza del guanto [base]
Quale corrente e quale potenza ha un guanto con un filo da 48 Ω alimentato a 24 V?
>>> soluzione
$I = 24/48 = 0{,}5$ A; $P = 24 \cdot 0{,}5 = 12$ W.
:::

::: esercizio La durata della batteria [medio]
La riserva della batteria per i guanti è di 100 Wh. Quanto dura con due guanti da 8 W e con due da 16 W?
>>> soluzione
$100/16 \approx 6{,}3$ ore nel primo caso, $100/32 \approx 3{,}1$ ore nel secondo.
:::

::: esercizio Il giunto [medio]
Un filo da 72 Ω lungo due metri contiene un giunto da 0,5 Ω, e porta un terzo di ampere. Quanta potenza si concentra nel giunto, e quanta in un centimetro di filo?
>>> soluzione
Nel giunto $P = 0{,}5 \cdot (1/3)^2 \approx 0{,}056$ W. Un centimetro di filo vale $72/200 = 0{,}36$ Ω e dissipa circa 0,040 W. Il giunto, lungo pochi millimetri, riceve più potenza di un centimetro intero di filo, e diventa più caldo.
:::
