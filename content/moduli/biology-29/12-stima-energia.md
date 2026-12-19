---
id: m12
titolo: Stimare l'energia della metanogenesi
sottotitolo: Dall'energia libera standard alle concentrazioni misurate
tipo: stima
livello: applica
minuti: 50
luogo: minore:grotta
concetti: metanogenesi; energia libera di reazione; quoziente di reazione
fonti: quaderno delle sorgenti di {{colonia}}, stime della quarta stagione; Libro della galassia, capitolo «Encelado e i suoi pennacchi», sezione Energia per la vita
c-albp: 100*albedo
---

La grotta sotto la terrazza maggiore mantiene una temperatura costante di dodici gradi, e vi si tengono le sessioni di calcolo.

## Lo schema {#schema}

| Passo | Operazione |
|---|---|
| 1 | scrivere la reazione e la sua energia libera standard |
| 2 | esprimere il quoziente di reazione con le concentrazioni |
| 3 | calcolare l'energia libera nelle condizioni effettive |
| 4 | confrontarla con il fabbisogno di un metabolismo noto |

Il quarto passo è il confronto che decide se l'energia basti, e i metanogeni terrestri riescono a vivere con poche decine di kilojoule per mole.

La reazione è

$$\mathrm{CO_2}+4\,\mathrm{H_2}\longrightarrow\mathrm{CH_4}+2\,\mathrm{H_2O}$$

e l'energia libera nelle condizioni effettive vale

$$\Delta G=\Delta G^\circ+RT\ln Q$$

dove $Q$ è il quoziente di reazione costruito con le attività delle specie.

| Grandezza | Valore |
|---|---|
| energia libera standard a 25 gradi | circa meno 131 kilojoule per mole di metano |
| costante dei gas | 8,314 joule per mole e per kelvin |
| temperatura dell'oceano assunta | 273 kelvin |
| fabbisogno dei metanogeni terrestri | poche decine di kilojoule per mole |

La quarta riga è la soglia, e il registro delle sorgenti annota che alcuni metanogeni crescono con una ventina di kilojoule per mole.

## La stima per Encelado {#encelado}

| Grandezza | Estremo favorevole | Estremo sfavorevole |
|---|---|---|
| idrogeno | 1,4 per cento | 0,4 |
| anidride carbonica | 0,8 | 0,3 |
| metano | frazione minore | la stessa |
| energia libera risultante | circa meno 120 kilojoule per mole | circa meno 50 |

L'ultima riga copre l'intervallo che Waite e collaboratori pubblicarono nel 2017, e in entrambi gli estremi supera il fabbisogno dei metanogeni terrestri.

| Confronto | Valore |
|---|---|
| energia disponibile, estremo sfavorevole | 50 kilojoule per mole |
| fabbisogno minimo noto | circa 20 |
| rapporto | 2,5 |
| conclusione | l'energia basta in tutto l'intervallo |

L'ultima riga è il risultato che rende l'oceano energeticamente adatto, e il registro delle sorgenti precisa che ciò riguarda l'abitabilità invece della presenza di organismi.

## La stima per le vasche locali {#locali}

| Grandezza | Valore nella vasca maggiore |
|---|---|
| idrogeno disciolto | 1,9 micromoli al litro |
| anidride carbonica disciolta | 0,8 millimoli al litro |
| metano disciolto | 0,21 micromoli al litro |
| temperatura | 91,4 gradi all'uscita, 34 nella vasca |
| energia libera calcolata | meno 64 kilojoule per mole |

L'ultima riga cade dentro l'intervallo stimato per Encelado, e il registro delle sorgenti annota che questa somiglianza è il motivo per cui il confronto è utile.

| Grandezza | Vasca maggiore | Encelado |
|---|---|---|
| energia libera | meno 64 kilojoule per mole | da meno 50 a meno 120 |
| metanogeni osservati | presenti nei sedimenti | non applicabile |
| produzione di metano misurata | 0,4 millimoli al giorno per metro quadrato | non misurabile |

La seconda riga è la differenza decisiva: qui si può verificare che gli organismi usino effettivamente quell'energia, su Encelado no.

## Il flusso di energia {#flusso}

| Grandezza | Valore |
|---|---|
| flusso di vapore dai pennacchi | circa 200 chilogrammi al secondo |
| frazione di idrogeno | circa lo 0,9 per cento in volume |
| idrogeno espulso in un anno | qualche migliaio di tonnellate |
| moli corrispondenti | qualche miliardo |

L'ultima riga è il flusso che esce, e il registro delle sorgenti annota che una frazione paragonabile potrebbe essere consumata nell'oceano.

| Scenario | Biomassa sostenibile |
|---|---|
| tutto l'idrogeno consumato dai metanogeni | piccola rispetto agli oceani terrestri |
| una frazione consumata | minore ancora |
| nessun consumo | nulla |

La prima riga è il limite superiore, e il registro precisa che resta comunque diverso da zero, perché la questione riguarda l'esistenza dell'energia prima della sua quantità.

## Le ipotesi dietro il numero {#ipotesi}

Il calcolo dell'energia libera poggia su una catena di assunzioni che conviene esplicitare, perché ciascuna contribuisce all'incertezza del risultato. La prima riguarda la temperatura: si assumono 273 kelvin per il fondo dell'oceano, valore dedotto dalla formazione delle nanoparticelle di silice e dal modello termico, con un margine di qualche decina di gradi. Un errore di trenta kelvin sposta il termine logaritmico di circa il dieci per cento, effetto modesto rispetto agli altri.

La seconda riguarda le concentrazioni. Quelle misurate si riferiscono al gas nel pennacchio, e le concentrazioni nell'oceano si ottengono applicando la legge di Henry a ritroso, con le costanti di solubilità alla temperatura e alla salinità stimate. L'anidride carbonica è molto più solubile dell'idrogeno, quindi la correzione agisce in direzioni opposte sulle due specie e il quoziente di reazione ne risente in modo amplificato, perché l'idrogeno vi compare alla quarta potenza. Questo passaggio contribuisce all'incertezza più di ogni altro.

La terza riguarda il metano. La reazione produce metano, quindi il quoziente di reazione dipende anche dalla sua concentrazione, e il metano misurato nel pennacchio potrebbe avere origini diverse da quella metanogenica. Si assume che la concentrazione nell'oceano sia quella dedotta dal pennacchio, assunzione che resta ragionevole finché il metano si comporta come le altre specie durante la separazione del gas.

La quarta riguarda l'uso stesso dell'energia libera standard, tabulata per soluzioni diluite a venticinque gradi e a forza ionica nulla. In un'acqua salata al due per cento e sotto decine di megapascal le attività differiscono dalle concentrazioni, e la correzione richiederebbe coefficienti di attività misurati in quelle condizioni. Le squadre di {{colonia}} li determinano sulle acque delle vasche, dove la salinità è dello stesso ordine, e trovano scostamenti fra il dieci e il venti per cento sul termine logaritmico.

Messe insieme, queste incertezze giustificano l'intervallo pubblicato, da cinquanta a centoventi kilojoule per mole, e spiegano perché gli autori preferiscano riportare un intervallo invece di un valore singolo. La conclusione che interessa resiste a tutte e quattro le assunzioni, perché anche l'estremo meno favorevole dell'intervallo supera di oltre il doppio il fabbisogno minimo dei metanogeni terrestri. Il registro delle sorgenti considera questo il modo corretto di presentare una stima astrobiologica: dichiarare le assunzioni, propagare le incertezze e verificare che la conclusione sopravviva all'estremo peggiore, invece di difendere il valore centrale.

## Domande {#esercizi}

::: esercizio La reazione [base]
Scrivi la reazione della metanogenesi e indica i reagenti misurati su Encelado.
>>> soluzione
$\mathrm{CO_2}+4\,\mathrm{H_2}\to\mathrm{CH_4}+2\,\mathrm{H_2O}$: nel pennacchio sono stati misurati l'anidride carbonica, fra lo 0,3 e lo 0,8 per cento in volume, e l'idrogeno, fra lo 0,4 e l'1,4.
:::

::: esercizio Il margine sull'estremo sfavorevole [medio]
Di quanto l'energia disponibile supera il fabbisogno minimo noto, nel caso peggiore?
>>> soluzione
Di 2,5 volte: cinquanta kilojoule per mole disponibili contro i venti circa che bastano ad alcuni metanogeni terrestri.
:::

::: esercizio Perché il flusso conta quanto l'energia [avanzato]
Perché per valutare un ambiente non basta l'energia libera per mole?
>>> soluzione
Perché l'energia libera dice quanto conviene una reazione, mentre la biomassa che un ambiente può sostenere dipende dalla velocità con cui i reagenti arrivano. Su Encelado l'idrogeno viene prodotto dalla serpentinizzazione nel nucleo e in parte espulso nei pennacchi, qualche migliaio di tonnellate all'anno, cioè qualche miliardo di moli: anche consumando tutto quell'idrogeno a sessanta kilojoule per mole si ottiene una potenza modesta, che sosterrebbe una biomassa piccola rispetto agli oceani terrestri. L'energia per mole stabilisce quindi che il metabolismo sia possibile, e il flusso stabilisce quanta vita possa esserci: le due grandezze vanno riportate insieme.
:::

## Fonti {#fonti}

Quaderno delle sorgenti di {{colonia}}, stime della quarta stagione. J. H. Waite et al., Cassini finds molecular hydrogen in the Enceladus plume, Science, 2017. Libro della galassia, capitolo «Encelado e i suoi pennacchi», sezione Energia per la vita.
