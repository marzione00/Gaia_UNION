---
id: m09
titolo: La velocità di fuga
sottotitolo: Dalla conservazione dell'energia a una formula che dipende dal raggio
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: velocità di fuga; velocità orbitale
fonti: quaderno delle sorgenti di {{colonia}}, appunti di meccanica; A. M. Shaw, Astrochemistry, capitolo 10; Libro della galassia, capitolo «Encelado e i suoi pennacchi», sezione La velocità di fuga
c-albp: 100*albedo
c-gr: g/9.81
---

L'arco naturale sopra la sorgente seconda offre ombra nelle ore centrali, e vi si tengono le sessioni di meccanica.

## L'enunciato {#enunciato}

| Elemento | Contenuto |
|---|---|
| ipotesi | corpo sferico di massa $M$ e raggio $R$, senza atmosfera, rotazione trascurata |
| tesi | la velocità minima per non ricadere vale $v_f=\sqrt{2GM/R}$ |
| strumento | conservazione dell'energia meccanica |
| conseguenza | a densità fissata la velocità di fuga è proporzionale al raggio |

L'ultima riga è il risultato che spiega perché i corpi piccoli trattengano a fatica ciò che espellono.

## I passi {#passi}

| Passo | Contenuto |
|---|---|
| 1 | l'energia potenziale gravitazionale a distanza $r$ vale $-GMm/r$ |
| 2 | all'infinito l'energia potenziale è nulla |
| 3 | per arrivare all'infinito con velocità nulla serve energia totale nulla |
| 4 | quindi $\tfrac12 mv_f^2-GMm/R=0$ |
| 5 | da cui $v_f=\sqrt{2GM/R}$ |

Il terzo passo è la condizione che definisce la fuga, e il registro delle sorgenti annota che una velocità appena maggiore porta all'infinito con velocità residua.

Sostituendo la massa di una sfera omogenea, $M=\tfrac43\pi R^3\rho$, si ottiene

$$v_f=R\sqrt{\frac{8\pi G\rho}{3}}$$

che a densità fissata cresce in proporzione al raggio.

| Corpo | Raggio | Densità | Velocità di fuga |
|---|---|---|---|
| Encelado | 252,1 chilometri | 1 610 chilogrammi al metro cubo | 239 metri al secondo |
| Europa | 1 560,8 | 3 010 | circa 2,0 chilometri al secondo |
| Luna | 1 737,4 | 3 344 | 2,4 |
| Titano | 2 574,7 | 1 880 | 2,6 |
| {{pianeta}} | {{R|0}} | 5 520 | {{vesc|2}} |

La prima e la quarta riga hanno densità simili e raggi diversi di dieci volte, e le velocità di fuga stanno infatti nello stesso rapporto.

## La velocità orbitale {#orbitale}

| Grandezza | Espressione | Relazione con la fuga |
|---|---|---|
| velocità orbitale rasente | $\sqrt{GM/R}$ | minore di un fattore $\sqrt2$ |
| velocità di fuga | $\sqrt{2GM/R}$ | riferimento |

La prima riga si ricava uguagliando la forza gravitazionale alla forza centripeta, e il rapporto fra le due velocità non dipende dal corpo.

| Corpo | Velocità orbitale rasente | Velocità di fuga |
|---|---|---|
| Encelado | 169 metri al secondo | 239 |
| Europa | 1,41 chilometri al secondo | 2,0 |
| {{pianeta}} | 6,22 | {{vesc|2}} |

Il rapporto vale 1,414 in tutte e tre le righe, e il registro delle sorgenti lo usa come controllo rapido dei conti.

## L'applicazione ai pennacchi {#pennacchi}

| Componente | Velocità | Destino |
|---|---|---|
| molecole di vapore | alcune centinaia di metri al secondo | in parte sfuggono |
| granelli piccoli | vicino a quella del gas | in parte sfuggono |
| granelli grandi | molto minore | ricadono |

La seconda riga dipende dal trascinamento del gas, e il capitolo sugli errori ne spiega il meccanismo.

| Grandezza | Valore |
|---|---|
| velocità media delle molecole d'acqua a 273 kelvin | circa 567 metri al secondo |
| velocità di fuga di Encelado | 239 |
| rapporto | 2,37 |
| conseguenza | una frazione apprezzabile del vapore sfugge |

L'ultima riga spiega perché Encelado non possa trattenere un'atmosfera stabile, e il vapore che sfugge alimenta la nube lungo l'orbita invece di accumularsi sopra la superficie.

## Dove la dimostrazione si ferma {#limiti}

| Ipotesi | Validità |
|---|---|
| corpo sferico | buona per Encelado |
| assenza di atmosfera | buona |
| rotazione trascurabile | buona, la rotazione è lentissima |
| nessuna altra massa | approssimata, Saturno è vicino |

L'ultima riga è la limitazione maggiore, perché la gravità di Saturno riduce la velocità necessaria per allontanarsi definitivamente dalla luna.

| Grandezza | Valore |
|---|---|
| raggio della sfera di Hill di Encelado | circa 950 chilometri |
| rapporto con il raggio della luna | 3,8 |
| conseguenza | basta superare la gravità di Encelado entro quella distanza |
| effetto sulla velocità richiesta | la riduce di qualche per cento |

L'ultima riga è una correzione piccola, e il registro delle sorgenti annota che per gli ordini di grandezza la formula semplice basta.

## L'estensione a un corpo in orbita {#orbita}

La dimostrazione fornisce la velocità necessaria a sfuggire alla gravità di un corpo isolato, mentre Encelado orbita attorno a Saturno a duecentotrentottomila chilometri dal centro del pianeta, dentro un campo gravitazionale assai più intenso del proprio. Una particella che lasci la superficie con poco più di duecentoquaranta metri al secondo sfugge al satellite, e resta legata a Saturno, su un'orbita propria che la porta a incrociare quella di Encelado. Questo spiega la forma dell'anello E, che è una struttura tenue estesa per centinaia di migliaia di chilometri con la densità massima all'altezza dell'orbita del satellite.

Il confine entro cui la gravità del satellite prevale si chiama raggio di Hill e vale approssimativamente

$$r_H=a\sqrt[3]{\frac{m}{3M_S}}$$

dove $a$ è il raggio dell'orbita, $m$ la massa del satellite e $M_S$ quella di Saturno. Per Encelado il calcolo dà circa novecentocinquanta chilometri, cioè meno di quattro raggi del satellite: oltre quella distanza la particella appartiene al sistema di Saturno. La velocità di fuga calcolata dalla superficie resta valida come soglia, e quel che accade dopo dipende dal campo del pianeta invece che da quello della luna.

Un secondo effetto riguarda il destino a lungo termine dei granelli. Quelli di dimensione micrometrica risentono della pressione della radiazione solare e del plasma magnetosferico, che ne modificano le orbite in tempi di decenni o secoli, e una parte finisce per ricadere sul satellite o su altre lune, mentre un'altra si disperde. Il rifornimento continuo dell'anello E richiede quindi un'attività continua, e l'esistenza stessa dell'anello, osservato dal 1966, costituisce un argomento indipendente a favore di un'attività prolungata nel tempo.

Nelle sorgenti di {{colonia}} il confronto si fa con numeri diversi. La velocità di fuga del pianeta vale {{vesc|2}} chilometri al secondo, oltre trentasette volte quella di Encelado, e nessun processo di superficie avvicina quel valore: il vapore delle sorgenti sale di qualche metro, si raffredda, condensa e ricade entro poche decine di metri dalla bocca. La differenza di regime si vede anche nei depositi, perché qui tutto il materiale espulso resta a formare travertino mentre su Encelado una parte consistente abbandona la superficie per sempre.

## Domande {#esercizi}

::: esercizio La velocità di fuga di Encelado [base]
Calcola la velocità di fuga di Encelado dalla massa e dal raggio.
>>> soluzione
$v_f=\sqrt{2\cdot6{,}674\times10^{-11}\cdot1{,}08\times10^{20}/252100}=239$ metri al secondo.
:::

::: esercizio La forma con la densità [medio]
Verifica la velocità di fuga di Encelado con la formula che usa la densità.
>>> soluzione
$v_f=R\sqrt{8\pi G\rho/3}=252100\cdot\sqrt{8\pi\cdot6{,}674\times10^{-11}\cdot1610/3}=239$ metri al secondo, in accordo con il calcolo dalla massa.
:::

::: esercizio Perché i corpi piccoli perdono [avanzato]
Perché a densità fissata un corpo più piccolo trattiene meno ciò che espelle?
>>> soluzione
Perché la velocità di fuga è proporzionale al raggio, mentre la velocità delle molecole di un gas dipende solo dalla temperatura e dalla massa molecolare. A 273 kelvin le molecole d'acqua hanno velocità media di circa 567 metri al secondo, qualunque sia il corpo che le emette: su Encelado, dove la velocità di fuga vale 239 metri al secondo, una frazione apprezzabile le supera; su Titano, dieci volte più grande e di densità simile, la velocità di fuga è 2,6 chilometri al secondo e quasi nessuna molecola d'acqua la raggiunge. Lo stesso processo fisico produce quindi esiti opposti, e la soglia dipende dal raggio del corpo invece che dalle condizioni locali dell'emissione.
:::

## Fonti {#fonti}

Quaderno delle sorgenti di {{colonia}}, appunti di meccanica della quarta stagione. A. M. Shaw, Astrochemistry, capitolo 10. Libro della galassia, capitolo «Encelado e i suoi pennacchi», sezione La velocità di fuga.
