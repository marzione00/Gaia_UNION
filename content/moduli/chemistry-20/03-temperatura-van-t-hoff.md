---
id: m03
titolo: La temperatura e l'equazione di van 't Hoff
sottotitolo: L'unica perturbazione che cambia la costante, e la sua forma quantitativa
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: reazione esotermica; reazione endotermica; equazione di van 't Hoff; entalpia standard di reazione; costante di equilibrio; principio di Le Chatelier; compromesso fra resa e velocità
fonti: J. H. van 't Hoff, Études de dynamique chimique, Frederik Muller, Amsterdam, 1884; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 15-6 e 13-5; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6B; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998; Libro della galassia, capitolo «Perturbazioni dell’equilibrio», sezioni «Cambiare la temperatura» e «L’equazione di van 't Hoff»
---

## La perturbazione diversa dalle altre {#diversa}

Aggiungere un reagente, comprimere, espandere: tutte queste perturbazioni spostano la composizione e lasciano la costante dove era. La temperatura è l'unica che cambia la costante stessa.

La differenza è di principio. Le altre perturbazioni spostano il quoziente rispetto a una costante fissa, e il sistema si riassesta tornando a eguagliarla. La temperatura sposta la costante, e il sistema si riassesta inseguendo un valore nuovo.

Il quaderno delle perturbazioni segna la distinzione con due colonne separate, e Ingrid Solberg fa osservare che questo spiega perché la temperatura sia l'unica leva che può rendere possibile una reazione che a un'altra temperatura è impossibile.

## Il verso dello spostamento {#verso}

Il principio di Le Chatelier dà il verso in una riga. Scaldando, il sistema si sposta nel verso che assorbe calore, cioè in quello endotermico.

Per una reazione esotermica, il calore compare fra i prodotti, quindi scaldare sposta verso i reagenti e la costante diminuisce. Per una reazione endotermica il calore compare fra i reagenti, scaldare sposta verso i prodotti e la costante aumenta.

L'immagine del calore come reagente o prodotto funziona e va usata con cautela. Scrivere

$$\mathrm{N_2} + 3\,\mathrm{H_2} \rightleftharpoons 2\,\mathrm{NH_3} + \text{calore}$$

aiuta a ricordare il verso, e trattare il calore come una specie chimica nella costante di equilibrio è sbagliato. La giustificazione corretta passa dall'equazione di van 't Hoff.

## L'equazione di van 't Hoff {#equazione}

La forma quantitativa lega la costante alla temperatura attraverso l'entalpia di reazione:

$$\frac{\mathrm{d}\ln K}{\mathrm{d}T} = \frac{\Delta H^\circ}{RT^2} .$$

Integrando fra due temperature, nell'ipotesi che l'entalpia resti costante nell'intervallo, si ottiene la forma usata nei calcoli:

$$\ln\frac{K_2}{K_1} = -\frac{\Delta H^\circ}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) .$$

L'equazione ha la stessa struttura di quella di Arrhenius del pianeta della temperatura, con l'entalpia di reazione al posto dell'energia di attivazione, e la somiglianza è istruttiva e fuorviante insieme. È istruttiva perché i grafici si leggono allo stesso modo; è fuorviante perché le due grandezze sono indipendenti: una reazione può avere una barriera alta e un'entalpia piccola.

Il segno dell'entalpia decide il verso. Con $\Delta H^\circ$ negativo, cioè esotermica, un aumento di temperatura rende negativo il logaritmo del rapporto, quindi la costante diminuisce. Con $\Delta H^\circ$ positivo, la costante aumenta.

::: figura libro-vanthoff
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[340,""],"y":[215,""],"sx":420,"sy":15.5,"xt":[[0.2,"1,2"],[0.4,"1,4"],[0.6,"1,6"]],"yt":[[0.5,"−14"],[2.5,"−12"],[4.5,"−10"],[6.5,"−8"],[8.5,"−6"]]},{"t":"text","p":[40,28],"s":"ln Kₚ","c":"ax","size":12,"a":"start"},{"t":"text","p":[420,292],"s":"1000/T (1/K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":420,"sy":15.5,"pts":[[0.12,1.1725231],[0.77,9.3776111]],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[392.8,109.6,5],"c":"force2"},{"t":"text","p":[400.8,125.6],"s":"300 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[283.9,160.3,5],"c":"force2"},{"t":"text","p":[291.9,176.3],"s":"400 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[240.8,180.4,5],"c":"force2"},{"t":"text","p":[248.8,196.4],"s":"450 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[203.2,197.9,5],"c":"force2"},{"t":"text","p":[211.2,213.9],"s":"500 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[170.2,213.3,5],"c":"force2"},{"t":"text","p":[178.2,229.3],"s":"550 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[141.0,226.8,5],"c":"force2"},{"t":"text","p":[149.0,242.8],"s":"600 °C","c":"ax","size":11,"a":"start"},{"t":"text","p":[440,200],"s":"pendenza = −ΔH°/R","c":"force3","size":12,"a":"start"},{"t":"text","p":[440,222],"s":"ΔH° ≈ −105 kJ","c":"force3","size":12,"a":"start"}]}
---
Grafico di van 't Hoff per la sintesi dell'ammoniaca, con le costanti misurate fra $300$ e $600\,^\circ\mathrm C$ (pressioni in atmosfere). I punti stanno quasi su una retta di pendenza positiva, come si attende per una reazione esotermica; la pendenza corrisponde a $\Delta H^\circ\simeq-105\un{kJ}$.
:::

## Quanto cambia la costante {#quanto}

L'entità si calcola, e conviene avere in testa qualche ordine di grandezza.

| $\Delta H^\circ$ (kJ/mol) | Fattore su $K$ da 300 a 310 K | Fattore da 700 a 800 K |
|---|---|---|
| +100 | 3,6 | 8,6 |
| +40 | 1,68 | 2,36 |
| +10 | 1,14 | 1,24 |
| −10 | 0,88 | 0,81 |
| −40 | 0,60 | 0,42 |
| −100 | 0,27 | 0,12 |

La tabella mostra che l'effetto della temperatura sulla costante è forte per le reazioni con entalpie grandi e modesto per quelle quasi atermiche. L'esterificazione dell'acetato, con un'entalpia di meno 4 kilojoule per mole, cambia costante di circa il quattordici per cento fra venti e cinquanta gradi, e questo è il motivo per cui l'esperienza del pianeta precedente dà quasi lo stesso risultato anche a temperature diverse.

La sintesi dell'ammoniaca, con meno 92 kilojoule per mole, è il caso opposto: la costante cala di più di un fattore sette fra 700 e 800 kelvin.

## Il compromesso {#compromesso}

Qui nasce il problema centrale della chimica industriale, e la stazione lo affronta due volte al giorno.

Per una reazione esotermica, abbassare la temperatura aumenta la costante, quindi migliora la resa all'equilibrio. Abbassare la temperatura riduce però la velocità, secondo l'equazione di Arrhenius, quindi peggiora il tempo necessario ad avvicinarsi a quell'equilibrio.

Le due esigenze sono opposte, e il compromesso si trova in tre modi, che i moduli sui due processi industriali svolgono in dettaglio.

Il primo è il catalizzatore, che aumenta la velocità senza toccare la costante, permettendo di lavorare più freddi a parità di tempo.

Il secondo è la pressione, quando la stechiometria lo consente, che recupera in resa quello che la temperatura alta ha tolto.

Il terzo è la reazione a stadi con raffreddamento intermedio, usata nell'impianto di contatto: si lavora caldi per andare in fretta, si raffredda la miscela, si fa un secondo passaggio su catalizzatore a temperatura minore, dove la costante è maggiore.

Su {{pianeta}}, con {{Tc|1}} gradi all'esterno, il terzo modo ha un costo particolare, perché raffreddare richiede di smaltire calore verso un ambiente già caldo. L'impianto di Sunniva Krogh spende per il raffreddamento il trentadue per cento della sua energia, contro il sette per cento di un impianto terrestre equivalente.

## Il grafico di van 't Hoff {#grafico}

Riportando il logaritmo della costante contro l'inverso della temperatura assoluta si ottiene una retta, la cui pendenza vale $-\Delta H^\circ/R$.

Il grafico serve a due cose. La prima è ricavare l'entalpia di reazione da misure di equilibrio, che è spesso più facile che misurarla con un calorimetro, soprattutto per reazioni lente o per equilibri in soluzione. La seconda è estrapolare la costante a temperature dove non è stata misurata, con la cautela che vale per ogni estrapolazione.

Una curvatura del grafico segnala che l'entalpia di reazione cambia con la temperatura, cosa che accade quando le capacità termiche dei reagenti e dei prodotti differiscono. La correzione si fa con la legge di Kirchhoff, che il pianeta della termochimica ha introdotto, e per intervalli di cento gradi la curvatura è di solito trascurabile.

Il quaderno riporta un avvertimento di Ingrid: una retta tracciata su due soli punti non mostra curvatura per costruzione, e la verifica richiede almeno quattro temperature.

## Un conto svolto per esteso {#svolto}

Il calcolo tipico consiste nel prevedere la costante a una temperatura di lavoro a partire da un valore tabulato a un'altra, e conviene seguirlo nei passaggi.

L'impianto di contatto di {{colonia}} lavora con una costante nota a 400 gradi, pari a 397 bar alla meno un mezzo, per la reazione scritta con mezza mole di ossigeno. L'entalpia di reazione vale meno 98,9 kilojoule per mole di triossido. Quanto vale la costante a 500 gradi?

**Le temperature.** 400 gradi sono 673,15 kelvin, 500 gradi sono 773,15.

**La differenza degli inversi.** $1/773{,}15 - 1/673{,}15 = 1{,}2934\times10^{-3} - 1{,}4856\times10^{-3} = -1{,}922\times10^{-4}$ per kelvin.

**L'applicazione.**

$$\ln\frac{K_2}{K_1} = -\frac{\Delta H^\circ}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right) = \frac{98\,900}{8{,}314} \times (-1{,}922\times10^{-4}) \times (-1) \times (-1) .$$

Conviene procedere con cautela sui segni. L'entalpia è negativa, quindi $-\Delta H^\circ/R = +11\,896$ kelvin; moltiplicato per $-1{,}922\times10^{-4}$ dà $-2{,}286$.

**Il risultato.** $K_2 = 397 \times e^{-2{,}286} = 397 \times 0{,}1017 = 40{,}4$ bar alla meno un mezzo.

**Il controllo.** Il valore tabulato a 500 gradi è 48,1, e il calcolo ne dà 40,4: lo scarto del sedici per cento è dovuto alla variazione dell'entalpia di reazione nell'intervallo, che l'integrazione a entalpia costante trascura. Per un intervallo di cento gradi su una reazione con entalpia grande, questo è l'ordine di errore da aspettarsi.

**La lettura.** Il risultato dice che cento gradi in più dividono la costante per dieci. Per l'impianto significa che ogni grado guadagnato sul catalizzatore vale, in resa, quanto un aumento di pressione di circa il cinque per cento, ed è il conto che giustifica il programma di ricerca sui catalizzatori a bassa temperatura.

## Il doppio uso del grafico {#doppio}

Il grafico di van 't Hoff si usa in due versi, e conviene distinguerli perché i requisiti sono diversi.

**Dai dati all'entalpia.** Si misurano le costanti a quattro o cinque temperature, si traccia la retta e se ne ricava la pendenza. Il requisito è che l'intervallo sia abbastanza ampio da dare una pendenza ben definita, e abbastanza stretto da giustificare l'entalpia costante. L'esperienza mostra che cento gradi sono il compromesso usuale.

**Dall'entalpia alla costante.** Si parte da un valore tabulato e dall'entalpia, e si estrapola. Il requisito è che l'estrapolazione resti vicina al punto noto, perché l'errore cresce con la distanza, come il conto precedente ha mostrato.

Ingrid Solberg prescrive di riportare, accanto a ogni costante estrapolata, la distanza dal punto noto e una stima dell'errore. Una costante estrapolata di duecento gradi va trattata come un ordine di grandezza invece che come un numero.

## Le quattro reazioni della stazione {#quattro}

La tabella raccoglie le reazioni che gli impianti di {{colonia}} eseguono, con la loro entalpia e la direzione in cui la temperatura spinge l'equilibrio.

| Reazione | $\Delta H^\circ$ (kJ/mol) | Scaldando |
|---|---|---|
| sintesi dell'ammoniaca | −92,2 | peggiora |
| ossidazione dell'anidride solforosa | −98,9 | peggiora |
| decomposizione del carbonato di calcio | +178,3 | migliora |
| esterificazione dell'acetato | −4,0 | quasi invariata |

Tre delle quattro sono esotermiche, ed è il caso più frequente fra le reazioni di interesse industriale, perché una reazione che libera energia è spesso anche favorita a temperatura ordinaria.

La conseguenza è che il compromesso fra resa e velocità è la regola invece che l'eccezione, e che la ricerca sui catalizzatori ha come obiettivo principale l'abbassamento della temperatura di esercizio.

La quarta riga è l'eccezione utile. Una reazione quasi atermica ha una costante che la temperatura muove appena, quindi la temperatura si sceglie sulla sola cinetica, e il progetto diventa molto più semplice. Il quaderno riporta la regola: davanti a una reazione nuova, la prima cosa da guardare è l'entalpia, perché decide se ci sarà un compromesso da gestire.

## Che cosa cambia e che cosa no {#cosa}

L'elenco riassume i due moduli precedenti e questo.

La temperatura cambia la costante di equilibrio, e con essa la composizione.

Il volume, la pressione totale, le quantità caricate e la sottrazione dei prodotti cambiano la composizione lasciando la costante dov'è.

Il catalizzatore e il gas inerte a volume costante lasciano invariate sia la costante sia la composizione di equilibrio, e il primo cambia il tempo necessario a raggiungerla.

Lo stato standard scelto e il verso in cui la reazione è scritta cambiano il valore numerico della costante senza cambiare nulla del sistema.

Kwame Adjei fa compilare agli studenti la stessa tabella a memoria all'inizio di ogni verifica, perché è il riassunto operativo dei tre moduli e perché gli errori d'esame si concentrano nelle ultime due righe.

## Domande {#esercizi}

::: esercizio Il verso del riscaldamento [base]
La decomposizione del carbonato di calcio assorbe 178 kilojoule per mole. Scaldando, la costante aumenta o diminuisce?
>>> soluzione
Aumenta, perché la reazione è endotermica: scaldando il sistema si sposta nel verso che assorbe calore, cioè verso i prodotti.
:::

::: esercizio Il calcolo con van 't Hoff [medio]
Una reazione ha $\Delta H^\circ = -58$ kilojoule per mole e $K = 12$ a 300 kelvin. Quanto vale a 350 kelvin?
>>> soluzione
$\ln(K_2/12) = (58\,000/8{,}314)(1/350 - 1/300) = 6977 \times (-4{,}762\times10^{-4}) = -3{,}32$, quindi $K_2 = 12 \times 0{,}0361 = 0{,}43$.
:::

::: esercizio La costante che si muove appena [medio]
Perché l'esperienza sull'esterificazione si può svolgere indifferentemente a 30 o a 50 gradi?
>>> soluzione
Perché l'entalpia di reazione vale soltanto meno 4 kilojoule per mole, quindi la costante cambia di circa il nove per cento in quell'intervallo, abbastanza poco da lasciare intatta la conclusione dell'esperienza.
:::

::: esercizio Il compromesso [avanzato]
Per una reazione esotermica, elenca i tre modi di conciliare resa e velocità e di' quale costa di più su questo pianeta.
>>> soluzione
Catalizzatore, pressione elevata quando la stechiometria lo consente, e stadi con raffreddamento intermedio. Su questo pianeta il raffreddamento è il più costoso, perché il calore va smaltito verso un ambiente a ottantasei gradi.
:::
