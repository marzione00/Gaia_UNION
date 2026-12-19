---
id: m09
titolo: Da dove viene la correzione del quoziente
sottotitolo: Dimostrazione della dipendenza dell'energia libera dalle concentrazioni
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:camini
concetti: energia libera; quoziente di reazione; soglia energetica minima; chemiosintesi; coppia redox
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 10ª ed., capitolo 6; B. Schink, Energetics of syntrophic cooperation, 1997; Libro della galassia, capitolo «Respirazione, fermentazione e chemiosintesi», sezione Quanta energia basta per vivere
c-gr: g/9.81
---

Il camino principale del campo settentrionale ha una piattaforma di servizio su cui il programma lavora durante i campionamenti, e la derivazione che segue è stata scritta lì.

## Il punto di partenza {#partenza}

| Grandezza | Definizione |
|---|---|
| potenziale chimico di una specie | energia libera per mole in quelle condizioni |
| stato standard | riferimento convenzionale, attività unitaria |
| attività | concentrazione o pressione efficace, adimensionale |

La terza riga introduce la grandezza che compare nella formula, e per soluzioni diluite coincide con la concentrazione espressa in moli per litro.

Per una specie in soluzione diluita vale

$$\mu=\mu^\circ+RT\ln a$$

| Elemento | Significato |
|---|---|
| $\mu^\circ$ | potenziale chimico nello stato standard |
| $RT$ | 2,66 kilojoule per mole a 320 kelvin |
| $\ln a$ | logaritmo dell'attività |

La seconda riga fornisce il fattore di scala della correzione: ogni fattore dieci nell'attività sposta il potenziale di 6,1 kilojoule per mole.

## Dalla specie alla reazione {#reazione}

Per una reazione generica, l'energia libera è la somma dei potenziali dei prodotti meno quella dei reagenti, ciascuno moltiplicato per il proprio coefficiente.

| Passaggio | Risultato |
|---|---|
| somma dei termini standard | $\Delta G^{\circ}$ |
| somma dei termini logaritmici | $RT\ln Q$ |
| totale | $\Delta G=\Delta G^{\circ}+RT\ln Q$ |

La seconda riga definisce il quoziente di reazione come il prodotto delle attività dei prodotti diviso quello dei reagenti, ciascuna elevata al proprio coefficiente stechiometrico.

| Reazione | Quoziente |
|---|---|
| $\mathrm{A}+\mathrm{B}\to\mathrm{C}$ | $a_\mathrm C/(a_\mathrm A a_\mathrm B)$ |
| $\mathrm{A}+4\,\mathrm{B}\to\mathrm{C}+2\,\mathrm{D}$ | $a_\mathrm C a_\mathrm D^2/(a_\mathrm A a_\mathrm B^4)$ |

La seconda riga mostra l'effetto dei coefficienti: un reagente con coefficiente quattro compare elevato alla quarta, quindi la sua scarsità pesa quattro volte di più.

## Il caso della metanogenesi {#metanogenesi}

La reazione è

$$\mathrm{CO_2}+4\,\mathrm{H_2}\longrightarrow\mathrm{CH_4}+2\,\mathrm{H_2O}$$

e il quoziente, con l'acqua in attività unitaria, vale

$$Q=\frac{p_\mathrm{CH_4}}{p_\mathrm{CO_2}\,p_\mathrm{H_2}^4}$$

| Grandezza | Valore nei camini |
|---|---|
| pressione di metano | 0,1 bar |
| pressione di anidride carbonica | 0,1 bar |
| pressione di idrogeno | 10⁻⁴ bar |
| quoziente | 10¹⁶ |

L'ultima riga discende dalle tre precedenti: il rapporto fra metano e anidride carbonica vale uno, e l'idrogeno elevato alla quarta contribuisce con 10⁻¹⁶ al denominatore.

| Passaggio | Valore |
|---|---|
| logaritmo naturale del quoziente | 36,8 |
| correzione a 320 kelvin | +98 kilojoule per mole |
| energia standard | −131 |
| energia disponibile | −33 |

L'ultima riga è il risultato, e il registro delle rese annota che un quarto del valore standard sopravvive alla correzione.

## Il peso dei coefficienti {#coefficienti}

| Variazione | Effetto sul quoziente | Effetto sull'energia |
|---|---|---|
| idrogeno decuplicato | diviso 10⁴ | −24,5 kilojoule per mole |
| metano decuplicato | moltiplicato 10 | +6,1 |
| anidride carbonica decuplicata | diviso 10 | −6,1 |

La prima riga mostra perché l'idrogeno sia la grandezza da misurare con più cura: il suo coefficiente quattro amplifica ogni variazione, e un errore di un fattore due sulla sua pressione sposta l'energia di sette kilojoule per mole.

| Pressione di idrogeno | Energia disponibile |
|---|---|
| 10⁻³ bar | −57 kilojoule per mole |
| 10⁻⁴ bar | −33 |
| 10⁻⁵ bar | −8 |
| 10⁻⁶ bar | +16, reazione sfavorevole |

La terza riga cade sotto la soglia e la quarta inverte il segno, quindi l'idrogeno determina da solo se il metabolismo sia possibile.

## Che cosa la formula richiede {#richiede}

| Ipotesi | Effetto se cade |
|---|---|
| soluzioni diluite, attività uguale alla concentrazione | errore crescente con la forza ionica |
| temperatura uniforme | nei camini varia di sessanta gradi |
| equilibrio locale dei gas disciolti | nei flussi rapidi non è raggiunto |

La seconda riga è la limitazione principale nell'applicazione ai camini: la temperatura cambia lungo il condotto, quindi l'energia disponibile va calcolata per ciascun tratto invece che una volta sola.

| Tratto del condotto | Temperatura | Energia disponibile |
|---|---|---|
| uscita | 138 gradi | −29 kilojoule per mole |
| a dieci metri | 94 gradi | −32 |
| a cinquanta metri | 61 gradi | −34 |

Le tre righe differiscono di poco, perché il termine correttivo cresce con la temperatura mentre l'energia standard diventa meno negativa, e i due effetti si compensano in parte.

Valbuena annota nel registro delle rese che questa compensazione è una fortuna del caso e non una regola, e che il programma calcola comunque l'energia per ogni tratto invece di fidarsi di un valore unico.

## L'uso sul campo {#campo}

| Passo della procedura | Strumento |
|---|---|
| prelievo del fluido in pressione | bottiglia a chiusura in profondità |
| misura dei gas disciolti | gascromatografo dell'avamposto |
| misura della temperatura | sonda a immersione |
| calcolo del quoziente | foglio di calcolo del registro |

Il primo passo è il più delicato, perché una depressurizzazione libera i gas disciolti e falsa ogni misura successiva: il programma ha perduto nove campioni nelle prime due stagioni per questa ragione.

| Grandezza | Valore prima della correzione | Dopo |
|---|---|---|
| idrogeno misurato su campione depressurizzato | 0,4 millimoli per litro | 2,8 |
| energia calcolata | −18 kilojoule per mole | −33 |

La seconda riga mostra l'effetto dell'errore: un campione mal prelevato porta a concludere che il metabolismo sia al limite della soglia invece che ampiamente sopra.

## Il caso di una reazione in soluzione {#soluzione}

| Reazione | Quoziente |
|---|---|
| solfato con idrogeno | $a_\mathrm{H_2S}/(a_\mathrm{SO_4}\,p_\mathrm{H_2}^4)$ |

La forma è analoga a quella della metanogenesi, con il solfato in soluzione al posto dell'anidride carbonica gassosa, e l'idrogeno compare di nuovo elevato alla quarta.

| Grandezza nei fluidi | Valore |
|---|---|
| solfato | 4,2 millimoli per litro |
| idrogeno solforato | 5,1 millimoli per litro |
| idrogeno | 10⁻⁴ bar |
| quoziente | 1,2×10¹⁶ |

L'ultima riga è simile a quella della metanogenesi, e la ragione è che il termine dominante è lo stesso: l'idrogeno alla quarta potenza.

| Passaggio | Valore |
|---|---|
| energia standard | −147 kilojoule per mole |
| correzione | +98 |
| energia disponibile | −49 |

L'ultima riga va divisa per gli otto elettroni della reazione, dando sei kilojoule per elettrone, e il registro delle rese riporta entrambi i valori perché la soglia si applica alla reazione completa invece che al singolo elettrone.

## Domande {#esercizi}

::: esercizio Il fattore di scala [base]
Di quanto si sposta l'energia libera per ogni fattore dieci nell'attività di un reagente con coefficiente unitario?
>>> soluzione
Di 6,1 kilojoule per mole a 320 kelvin, pari a $RT\ln 10$ con $RT$ uguale a 2,66 kilojoule per mole.
:::

::: esercizio Il peso dell'idrogeno [medio]
Perché l'idrogeno va misurato con più cura delle altre specie?
>>> soluzione
Perché compare con coefficiente quattro: ogni fattore dieci nella sua pressione sposta il quoziente di quattro ordini di grandezza e l'energia di 24,5 kilojoule per mole, mentre le altre specie, con coefficiente unitario, la spostano di 6,1.
:::

::: esercizio La compensazione [avanzato]
Perché l'energia disponibile varia poco fra l'uscita e i cinquanta metri?
>>> soluzione
Perché due effetti opposti si compensano. Salendo la temperatura il termine correttivo $RT\ln Q$ cresce in valore assoluto, riducendo il margine, mentre l'energia libera standard della metanogenesi diventa meno negativa al calare della temperatura. Nel tratto considerato i due andamenti quasi si annullano, e la quasi costanza osservata è una coincidenza numerica invece di una proprietà generale.
:::
