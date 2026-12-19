---
id: m11
titolo: Le immagini in tre bande
sottotitolo: Come si distingue una copertura pallida da una crosta minerale
tipo: strumento
livello: applica
minuti: 55
luogo: sito:sonda
concetti: copertura vegetale; albedo; produttività primaria
fonti: quaderno dell'albedo di {{colonia}}, manuale dello strumento; J. W. Rouse et al., Monitoring vegetation systems in the Great Plains, NASA SP-351, 1974; Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Strumenti
c-albp: 100*albedo
---

La sonda in orbita bassa riprende il pianeta in tre bande ogni dieci giorni, e il programma ne ricava le aree di ciascuna classe di copertura.

## Le tre bande {#bande}

| Banda | Intervallo | Perché serve |
|---|---|---|
| visibile rossa | da 620 a 690 nanometri | assorbita dai pigmenti |
| vicino infrarosso | da 760 a 900 | riflessa dalle strutture cellulari |
| infrarosso corto | da 1 550 a 1 750 | sensibile al contenuto d'acqua |

La seconda riga è quella che distingue la vegetazione da qualunque minerale, perché nessuna roccia mostra il salto di riflettanza fra rosso e vicino infrarosso.

| Superficie | Riflettanza nel rosso | Nel vicino infrarosso | Indice |
|---|---|---|---|
| basalto nudo | 0,10 | 0,12 | 0,09 |
| copertura scura | 0,08 | 0,44 | 0,69 |
| copertura intermedia | 0,13 | 0,52 | 0,60 |
| copertura pallida | 0,31 | 0,61 | 0,33 |
| croste minerali chiare | 0,49 | 0,53 | 0,04 |
| brina | 0,70 | 0,61 | meno 0,07 |

L'ultima colonna riporta l'indice normalizzato, cioè la differenza fra le due bande divisa per la loro somma, e separa nettamente le tre coperture viventi dalle tre superfici inerti.

## Il calcolo dell'indice {#indice}

L'indice si calcola come

$$I=\frac{R_{NIR}-R_{rosso}}{R_{NIR}+R_{rosso}}$$

e assume valori positivi alti sulla vegetazione, prossimi a zero sui minerali e negativi su neve e brina.

| Classe | Soglia inferiore dell'indice | Soglia superiore |
|---|---|---|
| superfici inerti | meno 0,20 | 0,15 |
| copertura pallida | 0,15 | 0,45 |
| copertura intermedia | 0,45 | 0,65 |
| copertura scura | 0,65 | 1,00 |

Le soglie sono state fissate confrontando le immagini con le misure dei dodici albedometri, e il manuale dello strumento annota che vanno riviste ogni stagione.

| Verifica delle soglie | Esito |
|---|---|
| pixel sopra stazioni con copertura nota | 91 per cento classificati correttamente |
| pixel misti fra due classi | 6 per cento |
| pixel non classificabili | 3 per cento |

La seconda riga è il limite principale del metodo, e il programma attribuisce i pixel misti in proporzione invece di assegnarli a una sola classe.

## Il problema delle croste {#croste}

| Difficoltà | Contenuto |
|---|---|
| le croste minerali chiare hanno indice prossimo a zero | come il basalto nudo |
| il loro albedo vale 0,51 contro 0,11 | differenza enorme |
| l'indice non le distingue dal suolo | serve la terza banda |

La terza riga è la ragione per cui lo strumento porta tre bande invece di due, e la banda a 1 550 nanometri separa le croste dal basalto per via del contenuto d'acqua.

| Superficie | Riflettanza nell'infrarosso corto | Rapporto con il vicino infrarosso |
|---|---|---|
| basalto nudo | 0,14 | 1,17 |
| croste minerali chiare | 0,58 | 1,09 |
| copertura scura | 0,21 | 0,48 |
| copertura pallida | 0,34 | 0,56 |

La prima e la seconda riga hanno rapporti simili e riflettanze molto diverse, quindi la discriminazione avviene sul valore assoluto invece che sul rapporto.

## Le prestazioni dello strumento {#prestazioni}

| Grandezza | Valore |
|---|---|
| risoluzione a terra | 30 metri |
| periodo di ripetizione | 10 giorni |
| copertura per passaggio | una striscia di 185 chilometri |
| incertezza sulle aree di classe | 0,01 in frazione di superficie |

L'ultima riga va confrontata con la variazione stagionale di 0,19 nella copertura totale, e il quaderno dell'albedo annota che il segnale supera l'incertezza di diciannove volte.

| Confronto con gli albedometri | Immagini | Albedometri |
|---|---|---|
| grandezza misurata | area per classe | albedo in un punto |
| copertura spaziale | l'intero pianeta | dodici punti |
| cadenza | dieci giorni | continua |
| ruolo nel programma | pesi della media | valori della media |

L'ultima riga dice come i due strumenti si completino: le immagini forniscono i pesi e gli albedometri i valori da pesare.

## Il trattamento dei pixel misti {#misti}

| Caso | Trattamento |
|---|---|
| pixel con indice fra due soglie | attribuito alle due classi in proporzione |
| pixel con copertura nuvolosa | escluso |
| pixel in ombra di rilievo | escluso se la pendenza supera venti gradi |
| pixel sul bordo di una classe | attribuito in proporzione |

La terza riga esclude circa il quattro per cento della superficie, e il quaderno dell'albedo annota che quelle aree vengono attribuite in proporzione alle classi circostanti.

| Superficie trattata | Frazione del pianeta |
|---|---|
| classificata direttamente | 0,87 |
| attribuita in proporzione | 0,09 |
| esclusa | 0,04 |
| totale | 1,00 |

La seconda riga introduce un'incertezza che il programma stima in 0,01 sulla frazione di ciascuna classe, e questa è la voce dominante dell'incertezza sulle aree.

## Il confronto fra due passaggi {#passaggi}

| Grandezza | Passaggio di giorno 95 | Di giorno 105 | Differenza |
|---|---|---|---|
| copertura scura | 0,088 | 0,091 | 0,003 |
| copertura intermedia | 0,136 | 0,139 | 0,003 |
| copertura pallida | 0,097 | 0,101 | 0,004 |
| totale | 0,321 | 0,331 | 0,010 |

L'ultima riga coincide con l'incertezza dichiarata, e il programma considera per questo attendibile una variazione misurata su più passaggi consecutivi invece che su due soli.

| Numero di passaggi mediati | Incertezza sulla copertura totale |
|---|---|
| 1 | 0,010 |
| 4 | 0,005 |
| 9 | 0,003 |
| 36, cioè una stagione intera | 0,002 |

L'ultima riga è l'incertezza con cui il programma riporta le coperture stagionali, e il quaderno dell'albedo annota che essa resta dominata dall'attribuzione dei pixel misti invece che dal rumore.

## La calibrazione sulle stazioni {#calibrazione}

| Stazione usata | Classe | Indice misurato dalle immagini | Indice atteso |
|---|---|---|---|
| terrazza orientale | scura | 0,68 | 0,69 |
| versante orientale | intermedia | 0,61 | 0,60 |
| conca settentrionale | pallida | 0,34 | 0,33 |
| piana occidentale | croste chiare | 0,05 | 0,04 |
| pianoro | basalto nudo | 0,10 | 0,09 |

Le due colonne finali differiscono al più di 0,01, e questo accordo è ciò che consente di usare le soglie fissate nella terza stagione senza ricalibrarle ogni volta.

| Verifica | Cadenza | Esito nella sesta stagione |
|---|---|---|
| confronto con le stazioni al suolo | ogni stagione | soglie confermate |
| controllo della risposta spettrale del sensore | ogni stagione | deriva inferiore all'uno per cento |
| confronto fra passaggi successivi | continuo | differenze entro 0,010 di copertura |

La seconda riga è la verifica che condizionerebbe tutte le altre, perché una deriva della risposta spostarebbe gli indici di tutte le classi insieme.

## Domande {#esercizi}

::: esercizio L'indice della copertura scura [base]
Calcola l'indice normalizzato della copertura scura dai valori della tabella.
>>> soluzione
$I=(0{,}44-0{,}08)/(0{,}44+0{,}08)=0{,}36/0{,}52=0{,}69$.
:::

::: esercizio La brina [medio]
Perché la brina ha indice negativo?
>>> soluzione
Perché riflette più nel rosso, 0,70, che nel vicino infrarosso, 0,61, dove il ghiaccio comincia ad assorbire: la differenza al numeratore è negativa e l'indice vale $(0{,}61-0{,}70)/(0{,}61+0{,}70)=-0{,}07$.
:::

::: esercizio Perché tre bande [avanzato]
Perché due bande non bastano a misurare l'albedo di {{pianeta}}?
>>> soluzione
Perché l'indice costruito su due bande separa le superfici viventi da quelle inerti senza distinguere fra le inerti. Le croste minerali chiare e il basalto nudo hanno entrambi indice prossimo a zero, 0,04 e 0,09, e albedo molto diverse, 0,51 e 0,11. Poiché le croste coprono il sette per cento della superficie, confonderle con il basalto sposterebbe l'albedo di superficie di $0{,}07\cdot(0{,}51-0{,}11)=0{,}028$, cioè quanto l'intera variazione stagionale. La terza banda, sensibile al contenuto d'acqua, separa le due superfici sul valore assoluto della riflettanza.
:::

## Fonti {#fonti}

Quaderno dell'albedo di {{colonia}}, manuale dello strumento, edizione della sesta stagione. J. W. Rouse et al., Monitoring vegetation systems in the Great Plains with ERTS, NASA SP-351, 1974. Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Strumenti.
