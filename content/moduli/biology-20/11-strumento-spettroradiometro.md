---
id: m11
titolo: Lo spettroradiometro dell'avamposto
sottotitolo: Come si misura uno spettro e che cosa lo falsa
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: spettro stellare; spettro di assorbimento; radiazione fotosinteticamente attiva; bordo rosso; indice di vegetazione
fonti: manuale degli strumenti di {{colonia}}; N. Y. Kiang et al., Spectral signatures of photosynthesis, Astrobiology, 2007; Libro della galassia, capitolo «Fotosintesi e luce di altre stelle», sezione La luce di altre stelle
c-gr: g/9.81
---

L'avamposto sulla cresta orientale ospita lo spettroradiometro, collocato lì per avere orizzonte libero in entrambe le direzioni.

## Il principio {#principio}

| Componente | Funzione |
|---|---|
| diffusore di ingresso | raccoglie la luce da un emisfero |
| reticolo di diffrazione | separa le lunghezze d'onda |
| rivelatore a matrice | misura l'intensità di ogni banda |
| riferimento interno | consente la calibrazione in valore assoluto |

La seconda riga realizza la separazione, e la risoluzione dello strumento, pari a tre nanometri, è determinata dal passo del reticolo insieme alla larghezza della fenditura.

| Grandezza | Valore dello strumento |
|---|---|
| intervallo spettrale | da 300 a 1 100 nanometri |
| risoluzione | 3 nanometri |
| tempo di integrazione | da 10 millisecondi a 10 secondi |
| incertezza in valore assoluto | 4 per cento |

La prima riga coincide con l'intervallo che il dialogo all'osservatorio ha individuato come accessibile ai pigmenti, e il quaderno della luce annota che la coincidenza è fortunata invece che progettata.

## Le due modalità {#modalita}

| Modalità | Che cosa misura | Uso |
|---|---|---|
| irradianza | luce che arriva su una superficie | spettro incidente |
| radianza | luce che proviene da una direzione | spettro riflesso |
| riflettanza | rapporto fra le due | proprietà della superficie |

La terza riga è la grandezza che interessa alle biosegnature, e richiede due misure successive: una sulla superficie e una su un riferimento bianco di riflettanza nota.

| Grandezza | Valore |
|---|---|
| riflettanza del riferimento | 0,99 fra 400 e 1 000 nanometri |
| tempo fra le due misure | sotto 30 secondi |
| variazione tollerata della luce incidente | 2 per cento |

La seconda riga è il vincolo operativo: con nubi in movimento la luce cambia, quindi le due misure vanno eseguite in rapida successione e ripetute se la variazione eccede la tolleranza.

## Che cosa falsa la misura {#falsa}

| Problema | Effetto | Rimedio |
|---|---|---|
| variazione della luce fra le due misure | riflettanza errata | misure ravvicinate e ripetute |
| luce riflessa dall'operatore | contributo spurio | posizionamento a lato |
| angolo di osservazione | la riflettanza dipende dalla geometria | angolo fisso e registrato |
| saturazione del rivelatore | spettro troncato | tempo di integrazione ridotto |

La terza riga è il problema meno ovvio: una foglia riflette più luce in alcune direzioni che in altre, quindi la riflettanza misurata dipende dalla geometria e va riportata insieme al valore.

| Angolo di osservazione | Riflettanza nell'infrarosso |
|---|---|
| perpendicolare alla foglia | 0,50 |
| a 30 gradi | 0,54 |
| a 60 gradi | 0,63 |

L'ultima riga eccede la prima del venticinque per cento, e il quaderno della luce prescrive per questa ragione di misurare sempre a incidenza perpendicolare.

## La taratura {#taratura}

| Operazione | Frequenza |
|---|---|
| lampada di riferimento spettrale | mensile |
| verifica del riferimento bianco | stagionale |
| controllo del buio strumentale | a ogni misura |
| verifica della lunghezza d'onda con lampada a righe | semestrale |

La terza riga è l'operazione più rapida e la più importante: il rivelatore ha un segnale anche al buio, e sottrarlo è parte della misura.

| Deriva misurata in quattro stagioni | Valore |
|---|---|
| sensibilità complessiva | −3 per cento |
| posizione delle lunghezze d'onda | sotto 0,5 nanometri |
| buio strumentale | aumentato del 12 per cento |

L'ultima riga cresce con l'età del rivelatore e si compensa con la sottrazione, mentre la prima richiede la lampada di riferimento, che il quaderno segnala come scorta non rinnovabile localmente.

Ferranti annota che lo strumento misura lo spettro con il quattro per cento di incertezza e che la geometria di osservazione, se non registrata, ne introduce venticinque, quindi la parte difficile della misura sta nel protocollo invece che nell'apparecchio.

## Che cosa lo strumento non misura {#nonmisura}

| Grandezza | Misurata |
|---|---|
| spettro di irradianza e di radianza | sì |
| riflettanza | sì, come rapporto |
| fluorescenza della clorofilla | no, richiede sorgente modulata |
| spettro di azione fotosintetica | no, richiede misure di scambio gassoso |
| polarizzazione della luce | no |

La terza riga è la lacuna che il programma sente di più, perché la fluorescenza è l'indicatore diretto della fotoinibizione, e il quaderno della luce la stima invece con il modello a tre fattori.

| Grandezza | Metodo disponibile | Metodo migliore |
|---|---|---|
| fotoinibizione | modello a tre fattori | fluorimetro modulato |
| spettro di azione | per differenza fra curve con filtri | misure con monocromatore |
| indice di vegetazione | due bande dai fotodiodi | spettro completo |

L'ultima riga mostra che lo strumento consente la misura migliore proprio dove esiste un'alternativa più semplice, e il programma usa i fotodiodi per la serie continua e lo spettroradiometro per il controllo mensile.

## Il protocollo di una misura {#protocollo}

| Passo | Operazione | Durata |
|---|---|---|
| 1 | controllo del buio strumentale con otturatore chiuso | 20 secondi |
| 2 | misura del riferimento bianco | 15 secondi |
| 3 | misura della superficie, a incidenza perpendicolare | 15 secondi |
| 4 | ripetizione del riferimento bianco | 15 secondi |
| 5 | confronto fra i due riferimenti | immediato |

Il quinto passo è il controllo che valida l'intera misura, perché una differenza superiore al due per cento fra i due riferimenti indica che la luce è cambiata e impone di ripetere la sequenza.

| Esito del controllo | Frequenza nella quarta stagione |
|---|---|
| differenza sotto il due per cento | 0,81 |
| ripetizione necessaria | 0,19 |
| misura abbandonata per copertura variabile | 0,04 |

L'ultima riga comprende i casi in cui nessuna ripetizione ha dato un confronto accettabile, e il quaderno della luce li registra per non attribuire a una stagione più spettri di quanti ne siano stati effettivamente validati.

## Domande {#esercizi}

::: esercizio Le due misure [base]
Perché la riflettanza richiede due misure?
>>> soluzione
Perché è un rapporto: serve la radianza della superficie e quella di un riferimento bianco di riflettanza nota, misurate nelle stesse condizioni di luce.
:::

::: esercizio Il buio strumentale [medio]
Perché il controllo del buio si esegue a ogni misura?
>>> soluzione
Perché il rivelatore produce un segnale anche in assenza di luce, e quel segnale varia con la temperatura e con l'età dello strumento: sottrarlo è parte della misura invece di una taratura periodica.
:::

::: esercizio Protocollo e strumento [avanzato]
Perché la geometria di osservazione pesa più dell'incertezza strumentale?
>>> soluzione
Perché introduce una variazione del venticinque per cento fra incidenza perpendicolare e sessanta gradi, mentre l'incertezza dello strumento in valore assoluto è del quattro per cento. Una misura eseguita a un angolo non registrato è quindi affetta da un errore sei volte maggiore di quello strumentale, e nessun miglioramento dell'apparecchio lo correggerebbe: serve un protocollo che fissi la geometria.
:::
