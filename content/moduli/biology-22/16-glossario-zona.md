---
id: m16
titolo: Glossario della zona abitabile
sottotitolo: Le parole del quaderno della zona, con i valori di {{stella}}
tipo: glossario
livello: base
minuti: 35
luogo: minore:attrezzatura
concetti: luminosità; flusso stellare; legge dell'inverso del quadrato; albedo; temperatura di equilibrio; legge di Stefan e Boltzmann; effetto serra; emissività; modello a uno strato; zona abitabile; limite interno; limite esterno; serra umida; serra massima; flusso efficace; tipo spettrale; tempo di permanenza in sequenza principale; zona abitabile galattica
fonti: quaderno della zona di {{colonia}}; J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; Libro della galassia, capitolo «La zona abitabile», sezione Glossario
c-gr: g/9.81
c-fluxp: 100*flux
c-albp: 100*albedo
---

Il deposito dell'attrezzatura radiometrica conserva gli strumenti citati in queste voci, e il glossario riporta per ciascuna il valore misurato su {{pianeta}} o calcolato per {{stella}}.

## Le grandezze della radiazione {#radiazione}

| Termine | Definizione | Valore locale |
|---|---|---|
| luminosità | potenza totale emessa da una stella | {{Lstar|2}} luminosità solari |
| flusso | potenza per unità di superficie perpendicolare ai raggi | {{S|0}} watt al metro quadrato |
| legge dell'inverso del quadrato | il flusso cala con il quadrato della distanza | non applicabile |
| albedo | frazione del flusso riflessa senza essere assorbita | {{albp|1}} per cento |
| emissività | frazione dell'emissione di corpo nero effettivamente irraggiata | 0,070 per l'atmosfera |

La quinta riga riguarda l'infrarosso, mentre l'albedo riguarda il visibile, e il quaderno della zona raccomanda di tenerle distinte, perché un materiale può riflettere in una banda ed emettere nell'altra.

| Termine | Definizione |
|---|---|
| legge di Stefan e Boltzmann | l'emissione cresce con la quarta potenza della temperatura |
| costante di Stefan e Boltzmann | 5,670×10⁻⁸ watt al metro quadrato per kelvin alla quarta |
| bilancio radiativo | uguaglianza fra energia assorbita ed emessa |
| corpo nero | assorbitore ed emittente perfetto a ogni lunghezza d'onda |

La quarta riga è l'idealizzazione su cui poggia tutto il capitolo, e l'esperienza con le lastre ne misura lo scostamento sui materiali reali.

## Le temperature {#temperature}

| Termine | Definizione | Valore su {{pianeta}} |
|---|---|---|
| temperatura di equilibrio | quella che bilancia assorbimento ed emissione | {{Teq|2}} kelvin |
| temperatura superficiale | quella misurata al suolo | {{T|2}} kelvin |
| effetto serra | differenza fra le due | 2,84 gradi |
| modello a uno strato | atmosfera isoterma con una sola emissività | adeguato qui |
| temperatura dello strato | quella dell'atmosfera nel modello | 269,9 kelvin |

L'ultima riga discende dalla relazione $T_a=T_s/2^{1/4}$, e il sondaggio radiometrico la conferma entro 1,1 kelvin.

## I limiti della zona {#limiti}

| Termine | Flusso efficace | Distanza attorno a {{stella}} |
|---|---|---|
| Venere recente | 1,776 | 2,632 unità astronomiche |
| serra umida | 1,107 | 3,334 |
| serra massima | 0,356 | 5,879 |
| Marte primordiale | 0,320 | 6,200 |

Le righe prima e quarta delimitano il confine ottimistico e le altre due quello conservativo, e il quaderno della zona riporta sempre entrambe le coppie.

| Termine | Definizione |
|---|---|
| zona abitabile | fascia di orbite in cui l'acqua liquida è possibile alla superficie |
| limite interno | distanza sotto cui l'acqua si perde per serra fuggitiva |
| limite esterno | distanza oltre cui l'anidride carbonica condensa |
| flusso efficace | flusso in unità terrestri al limite considerato |
| zona continuamente abitabile | parte che resta dentro per tutta la vita della stella |

L'ultima riga vale per {{stella}} da 4,09 a 5,33 unità astronomiche, cioè il quarantanove per cento della larghezza istantanea.

## Le grandezze stellari {#stellari}

| Termine | Definizione | Valore per {{stella}} |
|---|---|---|
| tipo spettrale | classificazione per temperatura efficace | A5, serie principale |
| temperatura efficace | temperatura del corpo nero equivalente | {{teff|0}} kelvin |
| massa | in masse solari | 1,88 |
| permanenza in sequenza principale | tempo prima dell'esaurimento dell'idrogeno nel nucleo | circa 1,53 miliardi di anni |

L'ultima riga discende dal rapporto fra massa e luminosità, e il quaderno della zona la considera il dato astrobiologico decisivo di questo sistema.

| Termine | Definizione |
|---|---|
| zona abitabile galattica | regione della galassia con metallicità e tasso di eventi violenti favorevoli |
| metallicità | abbondanza di elementi più pesanti dell'elio |
| acqua liquida | condizione che la zona abitabile riguarda |
| serra fuggitiva | retroazione che porta alla perdita completa dell'acqua |

L'ultima riga descrive il processo che Venere ha subito e di cui {{pianeta}} conserva le tracce nelle argille del cratere.

## Le grandezze di {{pianeta}} {#locali}

| Grandezza | Valore |
|---|---|
| distanza orbitale | {{a|3}} unità astronomiche |
| flusso | {{fluxp|0}} per cento di quello terrestre |
| posizione rispetto al limite interno ottimistico | allo 0,889 della sua distanza |
| pressione atmosferica | {{pBar|3}} bar |
| acqua liquida in superficie | assente |

L'ultima riga discende dalle due precedenti insieme, perché il pianeta manca sia la condizione orbitale sia quella di pressione.

## Le unità e le scale {#unita}

| Grandezza | Unità | Nota |
|---|---|---|
| flusso | watt al metro quadrato | oppure in unità del flusso solare alla Terra |
| luminosità | watt | oppure in luminosità solari |
| distanza | metri | oppure in unità astronomiche |
| temperatura | kelvin | obbligatorio nella legge di Stefan e Boltzmann |
| albedo ed emissività | adimensionali | fra zero e uno |

La quarta riga è il vincolo che il quaderno della zona ripete in ogni pagina di calcolo, perché la quarta potenza di una temperatura in gradi non ha alcun significato fisico.

| Conversione ricorrente | Fattore |
|---|---|
| da gradi a kelvin | aggiungere 273,15 |
| da unità di flusso terrestre a watt al metro quadrato | moltiplicare per 1 361 |
| da unità astronomiche a metri | moltiplicare per 1,496×10¹¹ |
| da luminosità solari a watt | moltiplicare per 3,83×10²⁶ |

Le quattro righe bastano per tutti i conti del capitolo, e il quaderno annota che la seconda e la quarta si elidono quando si lavora in unità terrestri, che è il motivo per cui il programma le preferisce.

## Che cosa misura ciascuno strumento {#strumenti}

| Strumento | Grandezza | Incertezza |
|---|---|---|
| radiometro a cavità | flusso in valore assoluto | 2 per cento |
| albedometro | rapporto fra riflesso e incidente | 4 per cento |
| rete di sonde di suolo | temperatura superficiale | 0,3 gradi |
| radiometro infrarosso | emissione e radiazione discendente | 5 per cento |
| sondaggio radiometrico | profilo di temperatura dell'atmosfera | 2 kelvin |
| diffrattometro | struttura cristallina dei campioni | non applicabile |

La seconda riga ha l'incertezza maggiore fra le misure radiative, e il quaderno della zona annota che l'albedo resta l'ingresso meno sicuro del bilancio nonostante due metodi indipendenti.

| Grandezza derivata | Strumenti | Incertezza risultante |
|---|---|---|
| temperatura di equilibrio | radiometro e albedometro | 1,1 gradi |
| effetto serra | sonde e grandezza precedente | 0,4 |
| emissività | radiometro infrarosso | 7 per cento |
| luminosità stellare | radiometro ed elementi orbitali | 2,1 per cento |

L'ultima riga è la determinazione che il programma propone all'archivio, perché migliora il valore del catalogo, noto al tre per cento.

## Domande {#esercizi}

::: esercizio Albedo ed emissività [base]
Qual è la differenza fra albedo ed emissività?
>>> soluzione
L'albedo riguarda la frazione di radiazione visibile riflessa senza essere assorbita; l'emissività riguarda la frazione dell'emissione di corpo nero effettivamente irraggiata nell'infrarosso.
:::

::: esercizio I due confini [medio]
Perché il quaderno riporta sempre due coppie di limiti?
>>> soluzione
Perché la differenza fra il confine conservativo, da 3,334 a 5,879 unità astronomiche, e quello ottimistico, da 2,632 a 6,200, misura l'incertezza del concetto: i limiti interni discendono da modelli climatici e da osservazioni della storia di Venere e di Marte, che non coincidono.
:::

::: esercizio La zona continuamente abitabile [avanzato]
Perché è più stretta della zona istantanea?
>>> soluzione
Perché la luminosità di una stella cresce lentamente mentre resta in sequenza principale, quindi la zona si sposta verso l'esterno. Un pianeta che oggi sta al bordo interno vi uscirà; uno che oggi sta al bordo esterno vi è entrato di recente. La parte che resta dentro per l'intera permanenza della stella è l'intersezione fra la zona iniziale e quella finale, e per {{stella}} si riduce alla fascia fra 4,09 e 5,33 unità astronomiche, cioè al quarantanove per cento della larghezza attuale.
:::
