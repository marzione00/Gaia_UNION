---
id: m08
titolo: Il frigorifero aperto
sottotitolo: Errore ricostruito nel relitto di un trasporto rimasto senza raffreddamento, dove un autista, per sopravvivere al caldo, aprì il frigorifero delle medicine sperando di rinfrescare la cabina, sul bilancio di energia di una macchina frigorifera, sul coefficiente di prestazione che sembra creare energia e sulle temperature in gradi Celsius nella formula di Carnot
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: frigoriferi e pompe di calore; primo principio della termodinamica; ciclo di Carnot; secondo principio
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafo «Cicli, motori, frigoriferi e pompe di calore»
c-wf: 100
c-qf: 250
c-ewr: (1-(67+273.15)/(720+273.15))*100
c-ewc: (1-67/720)*100
---
## La cabina rovente {#cabina}

Il Naufragium Verca è un trasporto a sei ruote, insabbiato in una conca fra le dune a mezza giornata da {{colonia}}. Anni fa il suo condizionatore si guastò durante un viaggio, e l'autista restò bloccato per una notte e un giorno in attesa dei soccorsi, con la temperatura della cabina che saliva. Nel diario di bordo, che Fatou Ndiaye ha trovato sotto il sedile, l'autista racconta una sua idea disperata: aprire del tutto lo sportello del piccolo frigorifero delle medicine, che funzionava ancora, per rinfrescare la cabina.

Il diario annota che la cabina, nelle ore successive, si scaldò più in fretta di prima. Hamid Rahimi, leggendo il diario con Fatou, le chiede di capire perché.

## L'errore: il frigorifero produce freddo {#errore}

L'idea dell'autista nasce da un modo di pensare molto comune: il frigorifero «produce freddo», e aprendolo il freddo si spande nella stanza. In realtà un frigorifero è una pompa di calore. Toglie calore dall'interno della sua cella e lo cede all'esterno, attraverso la griglia metallica che di solito sta sul retro, e per farlo consuma lavoro elettrico.

Il primo principio, applicato al frigorifero intero, dice che in ogni ciclo il calore ceduto dalla griglia, $Q_h$, è la somma del calore tolto alla cella, $Q_c$, e del lavoro elettrico $W$:

$$Q_h = Q_c + W.$$

Il frigorifero dell'autista assorbiva circa {{wf|0}} watt di potenza elettrica e, con un coefficiente di prestazione di 2,5, toglieva alla cella circa {{qf|0}} watt di calore. La griglia sul retro cedeva alla cabina circa 350 watt.

## Il bilancio della cabina {#bilancio}

Con lo sportello chiuso, la cella era una piccola isola fredda dentro la cabina: il frigorifero prendeva il calore che entrava nella cella attraverso le pareti isolate e lo riversava nella cabina, insieme al suo lavoro. Il bilancio per la cabina era una cessione netta di 100 watt, l'energia elettrica consumata.

Con lo sportello aperto, la cella diventa parte della cabina. Il frigorifero continua a togliere calore dall'aria che la attraversa e a cederlo, insieme al lavoro, alla stessa cabina, dalla griglia sul retro. Il calore tolto e quello restituito si compensano, e alla cabina resta il lavoro elettrico, cento watt, ora per ora. In più il motore, che ora lavora senza sosta, scalda il compressore più del solito. La cabina riceve calore invece di perderne: aprire il frigorifero la scalda.

L'autista avrebbe ottenuto un vero raffreddamento soltanto se la griglia calda fosse stata fuori dalla cabina, all'aperto. È proprio ciò che fa un condizionatore: la sua parte fredda sta dentro, la sua parte calda fuori.

## Come funziona un condizionatore {#condizionatore}

Hamid mostra a Fatou il condizionatore di un rover, smontato sul banco dell'officina. È un frigorifero diviso in due. La parte fredda, l'evaporatore, sta nella cabina: un fluido vi evapora a bassa pressione, e per evaporare assorbe calore dall'aria che un ventilatore gli soffia contro. La parte calda, il condensatore, sta all'esterno: il compressore vi spinge il vapore ad alta pressione, e il vapore, condensando, cede calore all'aria di fuori, o, su questo pianeta, a un piccolo radiatore che irraggia verso il cielo.

Fra le due parti corrono soltanto due tubi. Il calore entra nel fluido dentro la cabina ed esce fuori, e il compressore paga il viaggio. Per la cabina il bilancio è una perdita netta di calore, quella che l'autista del Naufragium Verca avrebbe voluto ottenere. Il suo frigorifero, invece, aveva entrambe le parti dentro la stessa cabina: poteva raffreddare la cella, ma non la stanza in cui stava.

## Un secondo errore: l'energia gratuita {#cop}

Fatou nota un'altra cosa che la confonde. Il frigorifero tirava fuori dalla cella 250 watt di calore spendendone soltanto 100 di elettricità. Le pompe di calore che Hamid usa nei moduli spostano anche tre o quattro joule di calore per ogni joule di lavoro. Non viola il primo principio, ottenere più energia di quanta se ne spende?

Hamid la rassicura. Il coefficiente di prestazione confronta il calore spostato con il lavoro speso, e il calore spostato esisteva già, nella cella fredda o nell'aria esterna: la macchina lo trasporta altrove. Il lavoro serve a farlo andare contro il suo verso spontaneo, dal freddo al caldo. Un coefficiente di prestazione maggiore di uno è perfettamente compatibile con la conservazione dell'energia, e il secondo principio ne fissa il limite massimo, tanto più alto quanto più è piccola la differenza di temperatura.

## Un terzo errore: i gradi Celsius {#celsius}

Hamid propone a Fatou un ultimo esercizio, con un errore che compare spesso nei compiti. Uno studente calcola il rendimento di Carnot dei motori della centrale, che lavorano fra 720 °C e 67 °C, e scrive

$$\eta = 1 - \frac{67}{720} \approx {{ewc|0}}\ \%.$$

Il risultato è troppo alto. Il rendimento di Carnot si calcola con le temperature assolute, perché nasce dal rapporto fra i calori scambiati da un gas ideale, proporzionali alla temperatura misurata dallo zero assoluto. Con 340 K e 993 K il rendimento corretto è di circa {{ewr|0}} per cento. La regola è la stessa delle leggi dei gas: ogni volta che una temperatura compare in un rapporto, va scritta in kelvin.

## Riassunto {#riassunto}

Un frigorifero sposta calore dalla cella all'ambiente in cui sta, consumando lavoro; per il primo principio il calore ceduto è la somma del calore tolto e del lavoro. Aprendo lo sportello in una stanza chiusa, il calore tolto e quello restituito si compensano, e alla stanza resta il lavoro elettrico: la stanza si scalda. Un condizionatore raffredda perché cede il calore all'esterno. Un coefficiente di prestazione maggiore di uno rispetta la conservazione dell'energia, perché misura quanto calore la macchina trasporta per ogni joule di lavoro. Nel rendimento di Carnot, come in ogni rapporto fra temperature, vanno usati i kelvin.

## Domande di controllo {#controllo}

::: esercizio La stanza con il frigorifero [base]
In una stanza chiusa e isolata un frigorifero assorbe 150 W e lavora con lo sportello chiuso. La stanza si scalda o si raffredda, e con quale potenza?
>>> soluzione
Si scalda di 150 W: il calore tolto alla cella e ceduto dalla griglia restano nella stanza, e vi si aggiunge il lavoro elettrico.
:::

::: esercizio Il condizionatore [base]
Un condizionatore toglie a una stanza 2 kW di calore consumando 0,6 kW. Quanto calore cede all'esterno?
>>> soluzione
$Q_h = Q_c + W = 2 + 0{,}6 = 2{,}6$ kW.
:::

::: esercizio Il limite del frigorifero [medio]
Qual è il coefficiente di prestazione massimo di un frigorifero con la cella a 5 °C in una cabina a 45 °C?
>>> soluzione
$\text{COP}_f \le T_c/(T_h - T_c) = 278/40 \approx 7$. I frigoriferi reali ne raggiungono una frazione.
:::
