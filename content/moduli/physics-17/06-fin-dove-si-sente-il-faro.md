---
id: m06
titolo: Fin dove si sente il faro
sottotitolo: Stime di ordine di grandezza davanti al faro di navigazione, per decidere se valga la pena dotarlo di una sirena da nebbia: quanta potenza irradia una tromba nell'aria sottile, come cala l'intensità con la distanza, quanto toglie il casco di una tuta e fin dove arriva, a confronto, la luce della lanterna
tipo: stima
livello: applica
minuti: 40
luogo: minore:faro
concetti: intensità e livello sonoro; impedenza; velocità del suono; energia e potenza di un'onda; riflessione
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafi «Suono: velocità, intensità, risonanza e Doppler» e «Onde reali: spettro, dispersione e impedenza»
c-zr: 413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028)))
c-pp: 10/(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))
c-l1: 10*log10(10/(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))/(2*pi)/1e-12)
c-re: sqrt(10/(2*pi*1e-6))
c-rp: sqrt(10/(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))/(2*pi*1e-6))
c-rc: sqrt(10/(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))/(2*pi*1e-3))
c-dl: sqrt(2*R*1000*10)/1000
c-tl: 1000/sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
---
## Il faro e la nebbia {#faro}

Sulla punta rocciosa che chiude la baia di {{colonia}} sorge un faro di navigazione, una torre di una decina di metri con una lanterna e un'antenna radio, che guida i rover e le slitte sulla banchisa quando la nebbia di ghiaccio sale dal mare. Sulla Terra i fari delle coste nebbiose hanno quasi sempre anche una sirena, una tromba potente che si sente dove la luce non arriva. Il consiglio della colonia chiede a Freya Halvorsen se valga la pena di montarne una anche sul faro. Freya risponde che prima di comprare la sirena vuole fare qualche conto, e chiama Davi Brandão.

## La potenza della tromba {#potenza}

Una sirena da nebbia terrestre di media grandezza irradia una potenza sonora di una decina di watt. Ma la potenza che una tromba riesce a mettere nell'aria dipende dall'aria stessa: la membrana della tromba, che vibra con una certa velocità, produce una variazione di pressione proporzionale all'impedenza dell'aria, e una potenza proporzionale all'impedenza. Nell'aria del pianeta l'impedenza è circa {{zr|0}} volte più piccola che sulla Terra. La stessa sirena, con la stessa membrana e lo stesso motore, irradierebbe circa {{pp|2}} watt.

Si potrebbe pensare di spingere di più la membrana, con un motore più potente. Freya fa notare che la membrana ha un limite meccanico, oltre il quale si rompe, e che una tromba progettata per l'aria terrestre lavora già vicina a quel limite. Una sirena per l'aria sottile andrebbe progettata da capo, con una tromba molto più grande, che adatti meglio l'impedenza della membrana a quella dell'aria.

## Come cala il suono {#distanza}

Una sorgente in cima al faro, che irradia verso il mare e la banchisa, distribuisce la sua potenza su una semisfera, e l'intensità a una distanza $r$ vale

$$I = \frac{P}{2\pi r^2}.$$

A un metro dalla tromba, nell'aria del pianeta, il livello sonoro sarebbe di circa {{l1|0}} decibel, abbastanza da far male a un orecchio nudo. Ma l'intensità cala con il quadrato della distanza. Supponiamo che per essere udita, anche da chi è distratto o lavora, una sirena debba arrivare all'orecchio con almeno 60 decibel, un'intensità di $10^{-6}$ W/m². Sulla Terra, con dieci watt, la sirena arriverebbe a questo livello fino a circa {{re|0}} metri; sul pianeta, con la potenza ridotta, fino a circa {{rp|0}} metri. Il conto trascura l'assorbimento dell'aria, che sul pianeta è forte, soprattutto per i suoni acuti, e che riduce ancora la portata.

## Il casco {#casco}

Il conto peggiora quando si considera chi deve sentire la sirena. All'aperto i coloni indossano una tuta pressurizzata con il casco chiuso. Il suono, per arrivare all'orecchio, deve passare dall'aria sottile esterna alla parete del casco, e dalla parete all'aria interna. A ogni confine fra mezzi di impedenza molto diversa quasi tutta l'energia si riflette, e il casco, progettato anche per isolare dal rumore dei motori, toglie al suono qualche decina di decibel. Se la sirena deve arrivare all'orecchio con 60 decibel dopo averne perso trenta nel casco, deve arrivare al casco con 90 decibel, e sul pianeta questo accade soltanto entro circa {{rc|0}} metri dal faro. Una sirena che si sente a una dozzina di metri non serve a guidare nessuno nella nebbia.

## La luce e la radio {#luce}

Davi confronta la sirena con la lanterna. La luce del faro, vista da un rover, arriva fino all'orizzonte, se la nebbia lo permette: per un faro alto dieci metri e un osservatore a terra, a circa $\sqrt{2Rh}$, cioè a circa {{dl|1}} chilometri, su un pianeta così grande. Nella nebbia fitta la portata della luce si riduce molto, e qui sta il vantaggio delle sirene terrestri: le onde sonore, molto più lunghe delle goccioline di nebbia, attraversano la nebbia quasi senza esserne disturbate. Ma sul pianeta questo vantaggio è annullato dall'aria sottile.

Il faro, però, ha già uno strumento che attraversa la nebbia e arriva lontano: il suo trasmettitore radio. Le onde radio non hanno bisogno di un mezzo, attraversano la nebbia di ghiaccio e raggiungono le radio delle tute, che le traducono in un segnale acustico direttamente nel casco. È per questo che il faro della colonia è sempre rimasto senza sirena: la colonia, senza farne una teoria, aveva già scelto il mezzo giusto.

## Il tempo del suono {#tempo}

Freya aggiunge un'ultima stima. Anche quando si sente, il suono arriva in ritardo: a un chilometro dal faro, un segnale sonoro impiegherebbe circa {{tl|1}} secondi, contro i pochi microsecondi della radio. Per una segnalazione di pericolo, il ritardo non conta; per un sistema che misura le distanze cronometrando il suono, come facevano le navi terrestri che confrontavano il suono di una sirena con un segnale radio emesso nello stesso istante, sarebbe invece un'informazione preziosa.

## Una tromba per l'aria sottile {#tromba}

Davi chiede se esista un modo per far funzionare una sirena anche nell'aria del pianeta. Freya gli spiega che il problema della membrana che vibra in un'aria di impedenza piccola si risolve, almeno in parte, con la forma della tromba. Una tromba è un tubo che si allarga gradualmente, dalla bocca stretta, dove la membrana spinge con forza su poca aria, all'apertura larga, dove l'onda muove molta aria con poca forza. Il passaggio graduale fra le due sezioni adatta l'impedenza della membrana a quella dell'aria aperta, e riduce l'energia che verrebbe riflessa indietro verso la membrana. È lo stesso principio dei grammofoni a tromba dell'inizio del Novecento, che senza alcuna amplificazione elettrica riempivano una stanza con il suono di una puntina.

Per funzionare bene, però, l'apertura di una tromba deve essere grande rispetto alla lunghezza d'onda del suono che emette. Per un suono di 200 hertz, nell'aria del pianeta lungo circa un metro e trenta, servirebbe un'apertura di parecchi metri, e una tromba lunga altrettanto. Freya conclude che una sirena per il pianeta sarebbe un oggetto enorme, costoso e comunque inutile per chi porta il casco: il conto, ancora una volta, dà ragione alla radio.

## Le incertezze {#incertezze}

Le stime di Davi hanno incertezze grandi. La potenza delle sirene terrestri varia di un fattore dieci da un modello all'altro. Il livello necessario per essere uditi dipende dal rumore di fondo, dall'attenzione e dall'udito di chi ascolta. L'attenuazione del casco dipende dal modello di tuta e dalla frequenza. L'assorbimento dell'aria sottile, trascurato, accorcia ancora le distanze. Ma tutte le incertezze vanno nella stessa direzione, e la conclusione è solida: sul pianeta, una sirena all'aperto si sente a decine di metri, mai a chilometri.

## Domande di controllo {#controllo}

::: esercizio Raddoppiare la distanza [base]
Di quanti decibel cala il livello di una sirena quando la distanza raddoppia, trascurando l'assorbimento?
>>> soluzione
L'intensità cala di quattro volte, e il livello di $10\log_{10}4 \approx 6$ dB.
:::

::: esercizio Una sirena dieci volte più potente [medio]
Se si riuscisse a costruire una sirena dieci volte più potente, di quanto crescerebbe la distanza a cui si sente con un certo livello?
>>> soluzione
La distanza cresce con la radice della potenza: di circa $\sqrt{10} \approx 3{,}2$ volte.
:::

::: esercizio L'apertura della tromba [medio]
Quanto vale la lunghezza d'onda di un suono di 100 Hz nell'aria del pianeta? Perché una tromba piccola lo irradia male?
>>> soluzione
$\lambda = 260/100 = 2{,}6$ m. Una tromba con un'apertura molto più piccola della lunghezza d'onda adatta male l'impedenza, e gran parte dell'energia torna indietro verso la membrana.
:::
