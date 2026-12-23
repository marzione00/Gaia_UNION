---
id: m05
titolo: Misurare la risposta di un gene
sottotitolo: Dati della stazione di controllo, con l'adattamento del modello
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: RNA messaggero; trascrizione; operone del lattosio; regolazione genica; tempo di risposta
fonti: Serie di controllo del laboratorio di {{colonia}}, stagioni 3-5; J. R. Morris et al., Biology: How Life Works, 2ª ed., §12.1; Libro della galassia, capitolo «DNA, codice genetico ed espressione», sezione Quanto RNA messaggero?
c-gr: g/9.81
---

La stazione di controllo è la stanza in cui il laboratorio verifica la propria catena di analisi, e la serie riportata qui è quella che ripete all'inizio di ogni stagione.

La misura segue il livello del messaggero dei geni del lattosio dopo l'aggiunta dello zucchero.

## Il protocollo {#protocollo}

| Parametro della misura | Valore |
|---|---|
| ceppo usato | batterio di controllo con geni del lattosio funzionanti |
| temperatura di coltura | 30 °C |
| momento dell'aggiunta | tempo zero |
| intervallo fra i prelievi | 1 min nei primi 10, poi 5 min |
| durata totale | 40 min |
| ripetizioni | 3 |

La temperatura è più bassa dei trentasette gradi abituali perché la camera di coltura della colonia lavora a trenta, e la differenza rallenta tutti i tempi di circa un terzo.

## La serie {#serie}

| Minuti dall'aggiunta | Copie per cellula, media | Scarto fra le ripetizioni |
|---|---|---|
| 0 | 0,04 | 0,02 |
| 1 | 8,6 | 1,1 |
| 2 | 15,7 | 1,4 |
| 3 | 21,2 | 1,3 |
| 4 | 26,0 | 1,8 |
| 6 | 32,1 | 2,0 |
| 8 | 36,5 | 2,2 |
| 10 | 38,8 | 2,4 |
| 20 | 42,7 | 2,9 |
| 40 | 43,2 | 3,1 |

La prima riga mostra il livello in assenza di zucchero, cioè quattro centesimi di copia per cellula: una cellula su venticinque ne contiene una.

Il rapporto fra l'ultima riga e la prima vale mille e ottanta, in accordo con il fattore di accensione atteso.

## L'adattamento {#adattamento}

Il modello prevede

$$m(t) = \frac{\alpha}{\delta}\left(1 - \mathrm e^{-\delta t}\right)$$

e contiene due parametri. Il livello stazionario, letto dalle ultime righe, dà il rapporto fra essi.

$$\frac{\alpha}{\delta} = 43{,}3\ \text{copie}$$

Il tempo necessario a raggiungere metà del livello stazionario, cioè 21,7 copie, si legge fra il terzo e il quarto minuto.

$$t_{1/2} = 3{,}0\ \text{min} \quad \Longrightarrow \quad \delta = \frac{\ln 2}{3{,}0} = 0{,}231\ \text{min}^{-1}$$

Da cui la velocità di produzione:

$$\alpha = 43{,}3 \times 0{,}231 = 10{,}0\ \text{trascritti al minuto}$$

| Grandezza ricavata | Valore |
|---|---|
| livello stazionario | 43,3 copie per cellula |
| costante di degradazione | 0,231 al minuto |
| tempo di dimezzamento del messaggero | 3,0 min |
| velocità di produzione | 10,0 trascritti al minuto |
| tempo per il 90 % del livello | 10,0 min |

## Il confronto con il modello {#confronto}

| Minuti | Osservato | Previsto dal modello | Scarto |
|---|---|---|---|
| 1 | 8,6 | 8,9 | −0,3 |
| 2 | 15,7 | 16,0 | −0,3 |
| 3 | 21,2 | 21,6 | −0,4 |
| 4 | 26,0 | 26,1 | −0,1 |
| 6 | 32,1 | 32,5 | −0,4 |
| 8 | 36,5 | 36,5 | 0,0 |
| 10 | 38,8 | 39,0 | −0,2 |
| 20 | 42,7 | 42,9 | −0,2 |

Gli scarti sono tutti entro lo scarto fra le ripetizioni, quindi il modello a due parametri descrive la serie senza termini aggiuntivi.

La regolarità degli scarti, tutti negativi nei primi minuti, suggerisce però un ritardo iniziale di qualche decina di secondi, compatibile con il tempo che il segnale impiega a entrare nella cellula e a staccare il repressore.

## Che cosa la serie verifica {#verifica}

| Elemento della catena di analisi | Verificato da |
|---|---|
| estrazione dell'RNA | il segnale a tempo zero resta basso |
| quantificazione | il livello stazionario è riproducibile a tre stagioni di distanza |
| tempi di prelievo | la curva sale come previsto |
| contaminazione fra campioni | il valore a tempo zero resta sotto 0,1 |

L'ultima riga è il controllo che il registro delle lettere considera più importante: un valore elevato a tempo zero segnalerebbe che i campioni si contaminano a vicenda durante la lavorazione, e invaliderebbe ogni analisi successiva.

| Stagione | Livello stazionario misurato | Tempo di dimezzamento |
|---|---|---|
| terza | 42,8 | 3,1 min |
| quarta | 44,1 | 2,9 min |
| quinta | 43,2 | 3,0 min |

La costanza su tre stagioni è il motivo per cui la serie viene usata come riferimento.

## Come appare un controllo fallito {#fallito}

La serie di riferimento serve a riconoscere i guasti, e il registro delle lettere conserva quattro serie anomale raccolte in cinque stagioni.

| Anomalia osservata | Causa accertata |
|---|---|
| valore a tempo zero pari a 3,1 copie | contaminazione fra campioni |
| livello stazionario a 12 copie | reagente di quantificazione scaduto |
| curva che sale e poi scende | coltura entrata in carenza di nutrienti |
| nessun segnale a nessun tempo | estrazione fallita |

La terza riga è l'anomalia più istruttiva, perché il modello non prevede alcuna discesa.

| Minuti | Serie anomala della quarta stagione | Serie di riferimento |
|---|---|---|
| 0 | 0,05 | 0,04 |
| 3 | 20,8 | 21,2 |
| 6 | 31,4 | 32,1 |
| 10 | 34,0 | 38,8 |
| 20 | 22,1 | 42,7 |
| 40 | 6,4 | 43,2 |

Le prime tre righe coincidono con il riferimento, quindi la catena di analisi funzionava; la discesa successiva indica che la produzione si è interrotta, cioè che le cellule hanno smesso di trascrivere.

La verifica fu immediata: la densità della coltura aveva superato il valore a cui il mezzo si esaurisce, e la ripetizione con una coltura meno densa riprodusse la serie di riferimento.

| Densità iniziale della coltura | Livello a 40 min |
|---|---|
| 2×10⁷ cellule per mL | 43,1 |
| 8×10⁷ | 41,8 |
| 3×10⁸ | 22,6 |
| 9×10⁸ | 6,2 |

La procedura fissa ora la densità iniziale sotto le cinquanta milioni di cellule per millilitro, e il protocollo richiede di misurarla prima di ogni serie.

Marguerite Dulac annota nel registro che l'episodio è servito a stabilire una regola più generale: una serie che devia dal riferimento soltanto nella parte finale indica un problema della coltura, mentre una che devia dall'inizio indica un problema della catena di analisi.

## Domande {#esercizi}

::: esercizio Il livello stazionario [base]
Dai dati, quale livello stazionario e quale tempo di dimezzamento?
>>> soluzione
Il livello stazionario vale 43,3 copie per cellula e il tempo di dimezzamento tre minuti, letto al punto in cui la curva raggiunge 21,7 copie.
:::

::: esercizio La velocità di produzione [medio]
Ricavare la velocità di produzione dai due valori precedenti.
>>> soluzione
Da $\alpha/\delta = 43{,}3$ e $\delta = \ln 2/3{,}0 = 0{,}231$ al minuto segue $\alpha = 43{,}3 \times 0{,}231 = 10{,}0$ trascritti al minuto.
:::

::: esercizio Gli scarti sistematici [avanzato]
Gli scarti nei primi minuti sono tutti negativi. Che cosa indica, e come si verificherebbe?
>>> soluzione
Indica un ritardo fra l'aggiunta dello zucchero e l'inizio effettivo della trascrizione, cioè il tempo che il segnale impiega a entrare nella cellula, a essere convertito nella forma che lega il repressore e a staccarlo dal promotore. Si verificherebbe usando un analogo dello zucchero che lega direttamente il repressore: senza la conversione il ritardo dovrebbe accorciarsi.
:::
