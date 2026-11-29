---
id: m10
titolo: Biografia dell'accelerometro
sottotitolo: Dalla macchina di Atwood ai sensori di silicio dei telefoni, uno strumento che misura come cambia la velocità e che, fermo su un tavolo, segna la gravità
tipo: strumento
livello: applica
minuti: 35
luogo: minore:attrezzatura
concetti: accelerometri e misura dell'accelerazione; accelerazione istantanea; caduta libera e accelerazione di gravità; integrazione passo per passo; legge oraria del moto accelerato
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafi «Moto verticale e caduta libera» e «Accelerazione variabile: ricostruire il moto passo dopo passo»; G. Atwood, A Treatise on the Rectilinear Motion and Rotation of Bodies (1784); A. Einstein, Über das Relativitätsprinzip und die aus demselben gezogenen Folgerungen, Jahrbuch der Radioaktivität und Elektronik 4 (1907); la cassetta di strumenti è di fantasia
c-e1: 0.5*0.01*60^2
c-e2: 0.5*0.01*600^2
---
## Un sensore in una cassetta {#cassetta}

In un deposito di attrezzi accanto alla pista della costa, Bruno Ferraz ha trovato una cassetta di strumenti dismessi della prima spedizione. Fra cavi e connettori c'è un registratore di urti, una scatoletta che si fissava alle casse durante il trasporto e annotava gli scossoni subiti. Dentro c'è un accelerometro: uno strumento che misura l'accelerazione. Bruno lo collega a un calcolatore, lo appoggia sul tavolo e legge il valore. Il sensore indica circa {{g|2}} m/s², diretti verso l'alto. Lo strumento è fermo, e segna un'accelerazione. Capire perché richiede la storia dello strumento.

## Rallentare la caduta {#atwood}

Nel Settecento la caduta libera era troppo rapida per essere studiata con precisione. Nel 1784 il matematico inglese George Atwood descrisse una macchina per rallentarla: due masse quasi uguali appese ai capi di un filo che passa su una carrucola leggera e scorrevole. La massa più pesante scende, l'altra sale, e il sistema accelera con un'accelerazione costante, molto minore di quella di gravità, che dipende dalla differenza fra le due masse. Con la macchina di Atwood si potevano misurare con un pendolo gli spazi percorsi in tempi successivi e verificare le leggi del moto uniformemente accelerato. Era uno strumento per produrre un'accelerazione nota, più che per misurarne una sconosciuta, ed entrò in tutti i gabinetti di fisica delle scuole dell'Ottocento.

## Una massa su una molla {#principio}

Un accelerometro moderno funziona con un principio diverso. Dentro una scatola c'è una piccola massa, detta massa di prova, sospesa a una molla o a supporti elastici. Quando la scatola accelera, la massa resta un poco indietro per inerzia e la molla si deforma; la deformazione è proporzionale all'accelerazione della scatola. Misurando la deformazione, con un circuito elettrico, si ottiene l'accelerazione.

Qui sta la sorpresa del sensore sul tavolo. La molla si deforma anche quando la scatola è ferma, perché la massa di prova, attirata verso il basso dalla gravità, la tira giù. Per lo strumento la situazione è indistinguibile da quella di una scatola che, lontano da ogni pianeta, accelera verso l'alto con {{g|2}} m/s². Al contrario, se la scatola cade liberamente, la massa di prova cade insieme a lei e la molla resta a riposo: l'accelerometro in caduta libera segna zero.

Nel 1907 Albert Einstein ebbe quello che più tardi chiamò il pensiero più felice della sua vita: una persona che cade liberamente non sente il proprio peso. Ne fece il principio di equivalenza, secondo cui, in una regione piccola, gli effetti della gravità sono indistinguibili da quelli di un'accelerazione. L'accelerometro è la versione tecnica di quel pensiero. Misura la differenza fra l'accelerazione della scatola e quella di gravità, cioè l'accelerazione dovuta a tutte le forze diverse dal peso, che gli ingegneri chiamano forza specifica. Per sapere come si muove davvero la scatola, il calcolatore deve aggiungere la gravità del luogo, e quindi conoscerla.

## Dal quarzo al silicio {#tecnologie}

Nel corso del Novecento gli accelerometri cambiarono tecnologia più volte. Gli strumenti a estensimetri misuravano la deformazione di una lamina con la variazione della sua resistenza elettrica. Gli accelerometri piezoelettrici, che sfruttano la carica elettrica prodotta da certi cristalli, come il quarzo, quando vengono compressi, si diffusero per misurare vibrazioni e urti; il fenomeno era stato scoperto nel 1880 dai fratelli Pierre e Jacques Curie. Per la navigazione dei sottomarini, degli aerei e dei veicoli spaziali, compresi quelli del programma Apollo, si costruirono accelerometri di altissima precisione, stabilizzati su piattaforme giroscopiche.

Negli anni Novanta comparvero gli accelerometri microelettromeccanici, scolpiti nel silicio con le tecniche dei circuiti integrati: una massa di prova larga una frazione di millimetro, sospesa a molle microscopiche, con elettrodi che misurano gli spostamenti come variazioni di capacità elettrica. Costavano poco e pesavano niente, e la loro prima grande applicazione furono i sensori che fanno scattare i cuscini d'aria delle automobili negli urti. Oggi ogni telefono ne contiene uno, che capisce come lo si tiene in mano misurando la direzione della gravità.

## Ricostruire il moto dall'accelerazione {#navigazione}

Un accelerometro, insieme a giroscopi che misurano le rotazioni, permette in linea di principio di ricostruire il moto di un veicolo senza alcun segnale esterno: si integra l'accelerazione per ottenere la velocità, e la velocità per ottenere la posizione, passo dopo passo, con il metodo numerico di un capitolo precedente. È la navigazione inerziale.

Il metodo ha un punto debole che il registro di Bruno rende evidente. Un piccolo errore costante sull'accelerazione, per esempio di un centesimo di metro al secondo quadrato, si integra due volte. Dopo un minuto produce un errore sulla posizione di $\tfrac12 \times 0{,}01 \times 60^2 \approx {{e1|0}}$ metri; dopo dieci minuti, di circa {{e2|0}} metri. L'errore cresce con il quadrato del tempo, come lo spazio nel moto uniformemente accelerato, perché è proprio un moto uniformemente accelerato fittizio, sommato a quello vero. Per questo la navigazione inerziale si corregge periodicamente con riferimenti esterni, come i radiofari delle piste del pianeta, e gli accelerometri si tarano con cura sulla gravità del luogo.

## Il registratore di urti {#urti}

Il registratore della cassetta conserva ancora gli ultimi dati del suo ultimo viaggio. Bruno li scarica: per giorni il sensore ha segnato un valore costante verso l'alto, la gravità del pianeta, con piccole oscillazioni dovute alle vibrazioni del rover. Poi, in un istante, un picco di qualche decina di metri al secondo quadrato, durato pochi centesimi di secondo: la cassa era caduta da un piano di carico, e il sensore aveva registrato l'urto con il pavimento. Prima del picco, per una frazione di secondo, il valore era sceso quasi a zero: la caduta libera della cassa, vista dallo strumento come un'assenza di peso.

## Il telefono come laboratorio {#telefono}

Un accelerometro di silicio è oggi lo strumento di fisica più diffuso al mondo, perché sta in quasi ogni telefono. I ragazzi della colonia lo usano con un programma che registra le tre componenti dell'accelerazione cento volte al secondo. Su un tavolo il telefono segna la gravità del pianeta; in ascensore, o nella gabbia della miniera, mostra le rampe di partenza e di frenata come piccoli scalini sopra e sotto il valore di riposo. Lanciato in alto con delicatezza e ripreso al volo sopra un cuscino, segna quasi zero per tutta la durata del volo, salita compresa: in volo il telefono è in caduta libera anche quando sale.

Con un po' di cura il telefono diventa uno strumento di misura serio. Per ricavare la velocità della gabbia della miniera, i ragazzi sottraggono alla lettura verticale la gravità del luogo e integrano il resto con la regola dei trapezi. Il risultato è buono per i primi secondi; dopo qualche minuto la velocità calcolata deriva, perché un piccolo errore sistematico dell'accelerometro, integrato a lungo, cresce. È la stessa lezione della navigazione inerziale, imparata con uno strumento tascabile.

## Domande di controllo {#controllo}

::: esercizio Che cosa segna l'accelerometro [base]
Un accelerometro è fissato al pavimento della gabbia della miniera. Che cosa segna quando la gabbia è ferma, quando sale accelerando con 1,0 m/s² e quando scende a velocità costante?
>>> soluzione
Ferma: circa {{g|2}} m/s² verso l'alto. In salita accelerata: circa ${{g|2}} + 1{,}0$ m/s² verso l'alto. In discesa a velocità costante: di nuovo circa {{g|2}} m/s², perché l'accelerazione della gabbia è nulla.
:::

::: esercizio La caduta della cassa [medio]
Il registratore segna circa zero per 0,35 s prima del picco. Da quale altezza è caduta la cassa, e con quale velocità ha toccato il pavimento?
>>> soluzione
$h = \tfrac12 \times {{g|2}} \times 0{,}35^2 \approx 0{,}49$ m; $v = {{g|2}} \times 0{,}35 \approx 2{,}8$ m/s.
:::
