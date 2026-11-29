---
id: m04
titolo: La cascata del calore
sottotitolo: Analogia raccontata accanto a un vecchio faro di segnalazione fra le dune, dove la ruota di un mulino ad acqua, l'immagine con cui Sadi Carnot pensò il suo motore ideale, aiuta a capire perché il rendimento dipende dalla differenza di temperatura, e dove si scopre che a scendere la cascata, in un motore reversibile, è l'entropia
tipo: analogia
livello: base
minuti: 25
luogo: minore:faro
concetti: ciclo di Carnot; motori termici e rendimento; entropia di Clausius; secondo principio
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafi «Cicli, motori, frigoriferi e pompe di calore» e «Secondo principio ed entropia statistica»; S. Carnot, «Réflexions sur la puissance motrice du feu», Parigi 1824
c-ec: (1-340/993)*100
c-sh: 1000/993
c-wc: 1000*(1-340/993)
c-qc: 1000*340/993
---
## Il faro fra le dune {#faro}

A mezz'ora di cammino da {{colonia}}, sulla cresta di una duna fissata dalle piante a cuscino, resta un piccolo faro di segnalazione della prima spedizione: un palo di metallo con una lanterna a energia solare, che di notte guidava i rover verso il campo. Fatou Ndiaye vi si siede all'ombra con Tendai Moyo, durante una pausa, e gli confessa che la formula del rendimento di Carnot le sembra una magia: perché dovrebbero contare soltanto le temperature?

Tendai le risponde con l'immagine che usò lo stesso Carnot.

## La ruota del mulino {#mulino}

Immagina un mulino ad acqua. Un torrente arriva dall'alto, l'acqua cade sulle pale della ruota e la fa girare, poi esce in basso e prosegue verso valle. Il lavoro che la ruota può fornire dipende da due cose: dalla quantità d'acqua che passa in ogni secondo e dal dislivello che l'acqua scende. Un torrente abbondante con un salto piccolo e uno scarso con un salto grande possono fare lo stesso lavoro.

Carnot, nel 1824, immaginò il calore come un fluido che «cade» da una temperatura alta a una bassa, e il motore termico come una ruota che sfrutta quella caduta. La temperatura gioca il ruolo dell'altezza: più grande è il salto fra la sorgente calda e la sorgente fredda, più lavoro si può ottenere. Come il mulino non può sfruttare l'acqua oltre il livello del fiume in cui la scarica, così il motore non può sfruttare il calore oltre la temperatura della sorgente fredda.

## Il salto e il rendimento {#salto}

L'analogia spiega subito la forma del rendimento di Carnot. Per un mulino perfetto, la frazione dell'energia potenziale dell'acqua che diventa lavoro dipende dal rapporto fra il salto sfruttato e l'altezza misurata dal livello più basso possibile. Per un motore perfetto, la frazione del calore che diventa lavoro è il rapporto fra il salto di temperatura e la temperatura assoluta della sorgente calda:

$$\eta_C = \frac{T_h - T_c}{T_h} = 1 - \frac{T_c}{T_h}.$$

Lo zero assoluto è il «livello del mare» delle temperature. Un motore che scaricasse il suo calore a 0 K sfrutterebbe tutto il salto, e avrebbe rendimento uno; ma nessuna sorgente fredda raggiunge lo zero assoluto. Per i motori della centrale, che cadono da 993 a 340 K, il rendimento ideale è di circa {{ec|0}} per cento.

## Che cosa scende davvero {#entropia}

Fatou nota un problema. Nel mulino l'acqua che esce in basso è la stessa che è entrata in alto: la ruota non ne consuma. Nel motore, invece, il calore che arriva alla sorgente fredda è meno di quello partito dalla sorgente calda, perché una parte è diventata lavoro. Allora che cosa scorre, conservandosi, come l'acqua?

Tendai le dà ragione: era proprio l'errore dell'analogia di Carnot, che credeva il calore un fluido indistruttibile, il calorico. Il primo principio mostrò poi che il calore si trasforma in parte in lavoro. Ma la sua immagine regge, se si cambia il fluido. In un motore reversibile, ciò che entra dall'alto e esce in basso nella stessa quantità è l'entropia. Un calore $Q_h$ che entra alla temperatura $T_h$ porta con sé un'entropia $Q_h/T_h$; il calore $Q_c$ che esce alla temperatura $T_c$ ne porta via $Q_c/T_c$. In un ciclo reversibile le due quantità sono uguali.

Con questa scelta l'analogia torna perfetta. Il lavoro del motore è il prodotto dell'entropia che passa per il salto di temperatura, come il lavoro del mulino è il prodotto del peso dell'acqua per il salto d'altezza:

$$W = S\,(T_h - T_c).$$

Per un kilojoule di calore che entra nella testa di un motore a 993 K, l'entropia che scende la cascata è di circa {{sh|2}} J/K. Arrivata a 340 K, porta con sé un calore di circa {{qc|0}} J, e la differenza, circa {{wc|0}} J, è il lavoro.

## La pompa che risale {#pompa}

L'immagine del mulino funziona anche al contrario. Una pompa può riportare l'acqua dal fiume in alto, spendendo lavoro: è ciò che fanno le centrali di pompaggio, che di notte risalgono l'acqua in un bacino e di giorno la lasciano ricadere sulle turbine. Il lavoro minimo per risalire è uguale a quello che l'acqua darebbe scendendo.

Un frigorifero è la pompa del calore. Prende entropia dalla sorgente fredda e la porta alla sorgente calda, e il lavoro minimo è l'entropia per il salto di temperatura, $W = S\,(T_h - T_c)$. Per un salto piccolo serve poco lavoro, per un salto grande molto. È per questo che le pompe di calore di Hamid Rahimi lavorano meglio la mattina, quando la sabbia fuori è ancora fresca, che nel primo pomeriggio, quando i radiatori devono salire oltre i settanta gradi: la cascata da risalire è più alta.

## Dove l'analogia si ferma {#limiti}

Anche questa immagine ha i suoi limiti, e Tendai ne indica due.

Il primo riguarda le perdite. Nel mulino reale una parte dell'acqua schizza via senza toccare le pale, e una parte del salto si perde in vortici e in attriti. Nel motore reale l'attrito e i passaggi di calore attraverso differenze di temperatura finite producono entropia nuova. L'entropia che esce in basso è più grande di quella entrata in alto, e il calore di scarto cresce. Un'acqua che si moltiplicasse cadendo sarebbe un fenomeno strano; l'entropia, invece, si comporta così in ogni processo reale.

Il secondo riguarda il verso. Una pompa può riportare l'acqua in alto spendendo lavoro, e un frigorifero fa lo stesso con l'entropia. Ma l'acqua può anche scorrere in salita per un po', se ha slancio; l'entropia totale di un sistema isolato, invece, resta costante o cresce in ogni istante. L'analogia rende intuitivo il rendimento, e lascia fuori la parte più profonda del secondo principio: l'irreversibilità.

## Riassunto {#riassunto}

Carnot pensò il motore termico come un mulino ad acqua, con la temperatura al posto dell'altezza: il lavoro dipende dal salto fra la sorgente calda e quella fredda, e il rendimento massimo è il salto diviso per la temperatura assoluta della sorgente calda. L'analogia di Carnot conteneva un errore, perché trattava il calore come un fluido che si conserva. Corretta, diventa perfetta: in un motore reversibile ciò che scende la cascata conservandosi è l'entropia, e il lavoro è l'entropia per il salto di temperatura. Nei motori reali l'entropia cresce durante la discesa, e l'irreversibilità resta fuori dall'immagine.

## Domande di controllo {#controllo}

::: esercizio Il salto più alto [base]
Se la testa dei motori fosse scaldata a 1200 K invece che a 993 K, con la stessa sorgente fredda a 340 K, come cambierebbe il rendimento di Carnot?
>>> soluzione
$\eta_C = 1 - 340/1200 \approx 0{,}72$: crescerebbe dal 66 al 72 per cento.
:::

::: esercizio L'entropia della cascata [base]
Un motore reversibile riceve 600 J di calore a 600 K e cede calore a 300 K. Quanta entropia scende, e quanto lavoro produce?
>>> soluzione
L'entropia vale $600/600 = 1$ J/K; il lavoro vale $1 \times (600 - 300) = 300$ J.
:::

::: esercizio La cascata irreversibile [medio]
In un motore reale, che riceve gli stessi 600 J a 600 K, l'entropia che esce a 300 K è di 1,2 J/K. Quanto calore cede, e quanto lavoro produce?
>>> soluzione
Il calore ceduto vale $1{,}2 \times 300 = 360$ J, e il lavoro $600 - 360 = 240$ J, meno dei 300 del motore reversibile.
:::
