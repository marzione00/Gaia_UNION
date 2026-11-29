---
id: m10
titolo: Il microfono
sottotitolo: Biografia di uno strumento, dai trasmettitori a carbone dei primi telefoni al microfono a condensatore, dalle membrane caricate in modo permanente ai minuscoli microfoni di silicio, fino ai microfoni portati su Venere e su Marte, letta nella registrazione della sonda di discesa precipitata vicino alla colonia
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: intensità e livello sonoro; impedenza; analisi di Fourier e campionamento; velocità del suono; onde trasversali e longitudinali
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafi «Suono: velocità, intensità, risonanza e Doppler» e «Onde, frequenze, analisi di Fourier e campionamento»; E. C. Wente, «A Condenser Transmitter as a Uniformly Sensitive Instrument for the Absolute Measurement of Sound Intensity», Physical Review 10 (1917)
c-dp: 20*log10(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))
c-pa: 0.02*10^(60/20)/1000*1000/(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))
c-dt: 0.2/sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))*1000
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
---
## La sonda {#sonda}

A sud di {{colonia}}, su una spianata di ghiaia gelata, giace la sonda di discesa che la prima esplorazione lanciò dall'orbita per studiare l'atmosfera del pianeta prima dello sbarco. Il guscio è ammaccato, il paracadute ridotto a brandelli. Fra gli strumenti di bordo c'era un microfono, montato su un braccio sporgente, e la sua registrazione è conservata nell'archivio della colonia. Freya Halvorsen la fa ascoltare a Davi Brandão: il fruscio del vento sul braccio, un ticchettio di grani di ghiaccio, e in fondo, a tratti, un rombo cupo che dura pochi secondi. La sonda ha registrato per tre giorni, prima che le batterie si esaurissero per il freddo.

Per capire che cosa si sente, Freya propone a Davi di capire prima come funziona lo strumento.

## Che cosa fa un microfono {#principio}

Un microfono trasforma le variazioni di pressione del suono in un segnale elettrico. Quasi tutti i microfoni hanno una membrana sottile, esposta al suono da un lato. Quando arriva una compressione, la pressione sulla membrana cresce e la membrana si piega verso l'interno; quando arriva una rarefazione, la membrana si piega verso l'esterno. Il microfono misura quel movimento e lo traduce in una tensione elettrica che segue, istante per istante, la pressione del suono. La sensibilità di un microfono si misura in millivolt per pascal: quanta tensione produce per ogni pascal di variazione di pressione.

## Il carbone dei telefoni {#carbone}

I primi microfoni nacquero con il telefono. Nel 1877 e nel 1878 diversi inventori, fra cui Thomas Edison ed Emile Berliner negli Stati Uniti e David Hughes in Inghilterra, svilupparono trasmettitori a carbone: una membrana premeva su una capsula piena di granuli di carbone, la cui resistenza elettrica cambiava con la compressione. Una corrente che attraversava i granuli variava al ritmo della voce. Hughes fu il primo a usare la parola microfono, che significa letteralmente piccolo suono, per un dispositivo di questo tipo. I microfoni a carbone erano robusti e sensibili, ma rumorosi e poco fedeli: andavano bene per riconoscere una voce, male per la musica.

## Il condensatore {#condensatore}

Nel 1916 l'ingegnere statunitense Edward Wente, ai laboratori della compagnia telefonica Bell, costruì un microfono di tipo diverso. La membrana, una lamina metallica sottilissima, era una delle due armature di un condensatore; l'altra era una piastra fissa, vicinissima. Quando il suono piegava la membrana, la distanza fra le armature cambiava, e con essa la capacità del condensatore; mantenendo il condensatore carico, la variazione di capacità produceva una variazione di tensione proporzionale alla pressione. Il microfono a condensatore rispondeva in modo quasi uguale a tutte le frequenze udibili, e Wente lo presentò come uno strumento per misurare l'intensità del suono in modo assoluto. È ancora oggi il microfono dei laboratori di acustica e degli studi di registrazione.

Il difetto del condensatore era la necessità di una tensione di polarizzazione alta. Nel 1962 due ricercatori degli stessi laboratori, Gerhard Sessler e James West, lo eliminarono con una membrana di plastica che conserva una carica elettrica permanente, un elettrete. I microfoni a elettrete, piccoli ed economici, si diffusero in tutti i telefoni e i registratori. Dagli anni Duemila li hanno in gran parte sostituiti microfoni di silicio, minuscoli condensatori incisi su un frammento di chip, costruiti con le tecniche dei circuiti integrati.

## Microfoni su altri mondi {#mondi}

Il microfono è diventato anche uno strumento di esplorazione planetaria. Nel 1982 le sonde sovietiche Venera 13 e 14, posate sulla superficie rovente di Venere, registrarono con piccoli sensori acustici il rumore del vento e quello dei loro stessi meccanismi. Nel 2005 la sonda Huygens, scendendo nell'atmosfera di Titano, la grande luna di Saturno, portava un sensore acustico fra i suoi strumenti. Su Marte, dopo alcuni tentativi falliti, il rover Perseverance registrò nel 2021 i primi suoni della superficie: il vento, il ronzio delle pale dell'elicottero Ingenuity, gli scoppiettii del laser che vaporizza le rocce. Le registrazioni mostrarono un ambiente sorprendentemente silenzioso e due velocità del suono, per le frequenze basse e per quelle alte.

## La registrazione della sonda {#registrazione}

Davi analizza la registrazione con il portatile. Lo spettro del vento mostra molta energia alle frequenze basse e quasi nulla sopra qualche migliaio di hertz: l'aria sottile del pianeta assorbe gli acuti, e il vento arriva al microfono come un brontolio. Il ticchettio dei grani di ghiaccio, invece, ha frequenze più alte: i grani colpiscono direttamente il braccio del microfono, e il suono viaggia nel metallo, che lo trasmette molto meglio dell'aria.

Freya fa notare a Davi un problema di progetto. Il microfono della sonda era stato costruito con la sensibilità di un microfono terrestre. Ma nell'aria del pianeta, a parità di sorgente, la pressione del suono è circa {{dp|0}} decibel più bassa, per la differenza di impedenza: una voce che sulla Terra produrrebbe 60 decibel a un metro produrrebbe qui variazioni di pressione di appena {{pa|2}} millipascal. Molti suoni deboli finivano sotto il rumore elettrico del microfono. I microfoni di Perseverance, per la stessa ragione, erano stati scelti fra i più sensibili disponibili.

E il rombo cupo? Davi lo confronta con le registrazioni recenti dei sismografi e dei microfoni di Kwabena Ofori: hanno la stessa forma, e arrivano con lo stesso ritardo rispetto alle immagini dei lampi di luce nel cielo. Sono le onde d'urto dei meteoriti che entrano nell'atmosfera, attenuate e allungate dal viaggio nell'aria sottile, e registrate dal primo orecchio umano che il pianeta abbia avuto.

## Due microfoni per una direzione {#direzione}

Freya mostra a Davi un'ultima idea, che usa per localizzare le onde d'urto dei meteoriti. Un solo microfono dice quando arriva un suono, ma non da dove. Due microfoni a distanza nota, invece, ricevono lo stesso suono in istanti leggermente diversi, a meno che la sorgente non stia esattamente sulla perpendicolare alla loro congiungente. Per due microfoni a venti centimetri di distanza, un suono che arriva lungo la loro congiungente produce, nell'aria del pianeta, una differenza di tempo di circa {{dt|2}} millisecondi; per direzioni intermedie la differenza è minore, proporzionale al seno dell'angolo fra la direzione del suono e la perpendicolare. Misurando quella differenza, si ricava la direzione.

È il principio con cui le nostre due orecchie ci dicono da dove viene un suono, e quello delle reti di microfoni con cui le città terrestri localizzano gli spari e le stazioni geofisiche localizzano le esplosioni lontane. La stazione della colonia usa tre microfoni e i geofoni di Kwabena, e con le differenze di tempo ricostruisce la traiettoria dei meteoriti che entrano nell'atmosfera.

## Domande di controllo {#controllo}

::: esercizio La sensibilità [base]
Un microfono ha una sensibilità di 10 mV/Pa. Quale tensione produce per un suono che fa variare la pressione di 0,02 Pa?
>>> soluzione
$10 \times 0{,}02 = 0{,}2$ mV.
:::

::: esercizio Il campionamento della sonda [medio]
Il registratore della sonda campionava il segnale 16 000 volte al secondo. Fino a quale frequenza poteva rappresentare correttamente il suono? Perché, sul pianeta, il limite era poco grave?
>>> soluzione
Fino a 8000 Hz, metà della frequenza di campionamento. Sul pianeta l'aria sottile assorbe molto le frequenze alte, e ai microfoni arriva poca energia sopra qualche migliaio di hertz.
:::

::: esercizio L'angolo dal ritardo [avanzato]
Due microfoni a 20 cm ricevono un suono con un ritardo di 0,385 ms, nell'aria del pianeta. Quale angolo forma la direzione del suono con la perpendicolare alla loro congiungente?
>>> soluzione
$\sin\theta = c\,\Delta t/d = {{cs|0}} \times 0{,}000385/0{,}20$, circa 0,5: l'angolo è di circa 30 gradi.
:::
