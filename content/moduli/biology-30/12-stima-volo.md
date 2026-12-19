---
id: m12
titolo: La potenza per volare
sottotitolo: Dal peso e dalla densità dell'aria al consumo dei rotori
tipo: stima
livello: applica
minuti: 55
luogo: minore:grotta
concetti: volo rotorico; densità dell'atmosfera
fonti: registro delle pozze di {{colonia}}, quaderno dei velivoli; Libro della galassia, capitolo «Titano, la chimica senza acqua», sezione Dragonfly
c-gr: g/9.81
c-albp: 100*albedo
---

La grotta sotto l'avamposto occidentale ospita l'officina dei droni del programma, e vi si tiene la sessione sulla potenza di sostentamento.

## Lo schema {#schema}

| Passo | Operazione |
|---|---|
| 1 | scrivere la portanza necessaria, pari al peso |
| 2 | esprimere la velocità dell'aria spinta dai rotori |
| 3 | ricavare la potenza come prodotto di forza e velocità |
| 4 | confrontare due ambienti a parità di velivolo |

Il quarto passo è il confronto che interessa, e i primi tre forniscono la relazione da confrontare.

Un rotore sostiene un velivolo accelerando aria verso il basso. Se l'area spazzata vale $A$ e la densità dell'aria vale $\rho$, la massa d'aria accelerata per unità di tempo vale $\rho A v$, dove $v$ è la velocità impressa. La portanza, pari alla variazione di quantità di moto per unità di tempo, vale allora $T=\rho A v^2$, e deve uguagliare il peso $mg$. Da qui

$$v=\sqrt{\frac{mg}{\rho A}}$$

e la potenza minima, prodotto della spinta per la velocità indotta, vale

$$P=\frac{1}{2}T v=\frac{(mg)^{3/2}}{2\sqrt{\rho A}}.$$

La relazione mostra che la potenza cresce con la potenza tre mezzi del peso e diminuisce con la radice della densità dell'aria.

## Il confronto fra i tre ambienti {#confronto}

| Grandezza | Terra | Titano | {{pianeta}} |
|---|---|---|---|
| gravità relativa | 1 | 0,138 | 1,265 |
| densità dell'aria relativa | 1 | 4,26 | 0,60 |
| peso elevato a tre mezzi | 1 | 0,0513 | 1,423 |
| radice della densità | 1 | 2,064 | 0,773 |
| potenza relativa | 1 | 0,025 | 1,84 |

L'ultima riga riassume il calcolo: su Titano servono quaranta volte meno potenza che sulla Terra, su {{pianeta}} quasi il doppio.

| Rapporto | Valore |
|---|---|
| Terra rispetto a Titano | 40,2 |
| {{pianeta}} rispetto a Titano | 74,2 |
| {{pianeta}} rispetto alla Terra | 1,84 |

La seconda riga è il numero che il programma cita nelle relazioni, perché misura quanto il volo locale sia più costoso di quello che Dragonfly affronterà.

Il risultato spiega la configurazione della missione. Un drone grande come un'automobile, con una massa di alcune centinaia di chilogrammi, richiede su Titano una potenza di sostentamento paragonabile a quella di un piccolo velivolo terrestre di pochi chilogrammi, e un generatore a radioisotopi da poche centinaia di watt basta a ricaricare le batterie fra un volo e l'altro. Lo stesso veicolo sulla Terra richiederebbe quaranta volte quella potenza in volo, e su {{pianeta}} settantaquattro volte.

## La verifica con i droni locali {#verifica}

| Grandezza | Drone leggero | Drone da carico |
|---|---|---|
| massa | 4,2 chilogrammi | 31 |
| diametro dei rotori | 0,42 metri | 1,10 |
| numero di rotori | 4 | 6 |
| area spazzata complessiva | 0,554 metri quadrati | 5,70 |
| potenza minima calcolata | 296 watt | 1 850 |
| potenza misurata in volo stazionario | 493 | 3 136 |

Le ultime due righe differiscono di due terzi circa, perché la relazione fornisce il limite ideale e trascura le perdite dei rotori, la resistenza delle pale e il rendimento dei motori.

Il rapporto fra potenza misurata e potenza ideale prende il nome di fattore di merito ed è una grandezza di progetto. Per i due droni della colonia vale rispettivamente 0,60 e 0,59, valori ordinari per rotori di piccola dimensione. La relazione teorica serve quindi per i confronti fra ambienti, dove il fattore di merito si semplifica, e richiede una correzione quando si vuole dimensionare una batteria.

| Uso della relazione | Valido |
|---|---|
| confrontare due pianeti con lo stesso velivolo | sì, il fattore di merito si semplifica |
| dimensionare la batteria di un drone | no, serve la potenza misurata |
| confrontare due velivoli diversi sullo stesso pianeta | solo se hanno rotori simili |

La seconda riga è la cautela che il quaderno dei velivoli riporta in testa a ogni calcolo.

## Il limite dell'autonomia {#autonomia}

La potenza di sostentamento fissa il consumo, e l'autonomia dipende anche dall'energia disponibile a bordo. Per il drone da carico locale, con una batteria da quattro chilowattora e una potenza in volo stazionario di 3 136 watt, l'autonomia teorica risulta di settantasette minuti, ridotta a circa cinquantacinque dalle riserve e dai transitori. Su Titano lo stesso velivolo consumerebbe quarantadue watt, e la stessa batteria basterebbe per novantaquattro ore di volo stazionario, quindi il vincolo passerebbe dall'energia al tempo di missione.

| Grandezza | {{pianeta}} | Titano |
|---|---|---|
| potenza in volo stazionario | 3 136 watt | 42 |
| energia della batteria | 4,0 chilowattora | 4,0 |
| autonomia teorica | 77 minuti | 94 ore |

La terza riga mostra l'inversione del vincolo, e Dragonfly sfrutta proprio questa condizione per compiere voli di alcuni chilometri ciascuno.

## Che cosa la relazione trascura {#trascura}

La potenza ideale di sostentamento deriva dalla teoria della quantità di moto, che tratta il rotore come un disco che accelera l'aria uniformemente e trascura tutto il resto. Le perdite reali appartengono a quattro categorie. La prima è la resistenza delle pale, che devono muoversi nell'aria e dissipano energia indipendentemente dalla portanza prodotta. La seconda è la disuniformità della scia, perché la velocità indotta varia lungo il raggio invece di essere costante. La terza è la perdita alle estremità, dove l'aria scorre dal lato in pressione a quello in depressione. La quarta è il rendimento dei motori e dell'elettronica, che converte energia elettrica in energia meccanica con perdite di qualche decina per cento.

Le quattro categorie si riassumono nel fattore di merito, che per i rotori di piccola dimensione vale attorno a 0,6 e per quelli grandi e ben progettati può superare 0,75. La dipendenza dalla dimensione nasce dal numero di Reynolds: pale piccole lavorano in un regime in cui la resistenza viscosa pesa di più rispetto alla portanza, quindi perdono una frazione maggiore della potenza. Dragonfly, con otto rotori di diametro considerevole in un'aria quattro volte più densa di quella terrestre, lavora in un regime favorevole sotto questo aspetto.

Esiste inoltre un effetto che la relazione ignora del tutto: la vicinanza al suolo. Un rotore che opera a meno di un diametro dalla superficie riceve una spinta maggiore a parità di potenza, perché la scia incontra il terreno e si allarga, aumentando la massa d'aria coinvolta. L'effetto suolo riduce il consumo del dieci o del venti per cento nelle fasi di decollo e di atterraggio, e scompare in volo alto.

Il quaderno dei velivoli riporta queste correzioni in una tavola, con l'avvertenza che si applicano al dimensionamento e si semplificano nei confronti fra ambienti, purché il velivolo sia lo stesso e il regime di Reynolds confrontabile. L'ultima condizione va verificata: lo stesso drone in un'aria quattro volte più densa lavora a un numero di Reynolds quattro volte maggiore, quindi con un fattore di merito migliore, e il confronto fra {{pianeta}} e Titano sottostima perciò leggermente il vantaggio del secondo.

## Domande {#esercizi}

::: esercizio La dipendenza dal peso [base]
Perché la potenza cresce con la potenza tre mezzi del peso?
>>> soluzione
Perché la spinta uguaglia il peso e la velocità indotta cresce con la radice del peso: il prodotto delle due dà una dipendenza dal peso elevato a tre mezzi.
:::

::: esercizio Il fattore quaranta [medio]
Perché su Titano la potenza di volo è quaranta volte minore che sulla Terra?
>>> soluzione
Perché il peso è 0,138 volte quello terrestre, che elevato a tre mezzi dà 0,0513, e la densità dell'aria è 4,26 volte maggiore, la cui radice vale 2,064: il rapporto fra i due fattori dà 0,025, cioè un quarantesimo.
:::

::: esercizio Quando la relazione va corretta [avanzato]
Perché la relazione serve per i confronti e non per dimensionare una batteria?
>>> soluzione
Perché fornisce la potenza ideale, trascurando le perdite dei rotori, la resistenza delle pale e il rendimento dei motori, che insieme danno un fattore di merito attorno a 0,6 per i rotori di piccola dimensione. In un confronto fra due ambienti con lo stesso velivolo quel fattore compare a numeratore e a denominatore e si semplifica, quindi il rapporto resta corretto. Nel dimensionamento di una batteria il fattore resta, e trascurarlo porterebbe a sottostimare il consumo di due terzi circa, con un'autonomia prevista di centotrenta minuti contro i settantasette teorici e i cinquantacinque effettivi.
:::

## Fonti {#fonti}

Registro delle pozze di {{colonia}}, quaderno dei velivoli, seconda stagione. Libro della galassia, capitolo «Titano, la chimica senza acqua», sezione Dragonfly.
