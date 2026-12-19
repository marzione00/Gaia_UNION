---
id: m11
titolo: Lo spettrografo in transito
sottotitolo: Come si cerca un'atmosfera a quaranta anni luce
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: perdita atmosferica; radiazione ultravioletta; attività stellare; nana rossa; campo magnetico planetario
fonti: manuale degli strumenti di {{colonia}}; M. Gillon et al., Seven temperate terrestrial planets around the nearby ultracool dwarf star TRAPPIST-1, Nature, 2017; Libro della galassia, capitolo «Abitabilità attorno alle nane rosse», sezione Con o senza atmosfera
c-gr: g/9.81
---

L'avamposto sulla cresta settentrionale ospita lo spettrografo principale, collocato lì per ridurre la lunghezza dei cavi verso il telescopio da quattro metri.

## Il principio {#principio}

| Passo | Contenuto |
|---|---|
| 1 | si misura lo spettro della stella fuori dal transito |
| 2 | si misura lo spettro durante il transito |
| 3 | si prende il rapporto fra i due |
| 4 | l'atmosfera del pianeta compare come assorbimento aggiuntivo |

Il terzo passo è l'operazione che rende la misura possibile, perché la maggior parte degli effetti strumentali e stellari si elide nel rapporto.

| Grandezza | Valore per il pianeta e di TRAPPIST-1 |
|---|---|
| profondità del transito | 0,49 per cento |
| contributo atteso di un'atmosfera di un bar | 0,0021 per cento |
| rapporto fra i due | 233 |
| transiti necessari per rilevarlo | oltre 60 |

L'ultima riga discende dal rapporto fra segnale e rumore, e il registro delle nane annota che sessanta transiti corrispondono a circa un anno terrestre di osservazione per un solo pianeta.

## Che cosa falsa la misura {#falsa}

| Problema | Effetto | Rimedio |
|---|---|---|
| macchie stellari non coperte dal pianeta | assorbimento spurio | modello della superficie stellare |
| brillamento durante il transito | spettro alterato | esclusione del transito |
| variazione della quantità di vapore nel percorso | nessuna, senza atmosfera locale | non applicabile |
| deriva della risposta spettrale | spostamento del continuo | riferimento interno a ogni esposizione |

La prima riga è il problema dominante nelle nane rosse, e il manuale degli strumenti annota che le macchie coprono dall'uno al dieci per cento del disco di queste stelle.

| Copertura delle macchie | Segnale spurio equivalente a un'atmosfera di |
|---|---|
| 1 per cento | 0,3 bar |
| 3 | 0,9 |
| 10 | 3,1 |

L'ultima riga eccede di molto il segnale cercato, e il programma affronta il problema osservando la stella anche fuori dai transiti per ricostruire la distribuzione delle macchie.

## Il vantaggio di un pianeta senz'aria {#senzaria}

| Grandezza | Da {{pianeta}} | Dalla superficie terrestre |
|---|---|---|
| assorbimento atmosferico locale nel visibile | nessuno | dal 10 al 30 per cento |
| assorbimento nell'ultravioletto | nessuno | totale |
| turbolenza | nessuna | limita la risoluzione |
| righe telluriche nello spettro | nessuna | numerose, da rimuovere |

L'ultima riga è il vantaggio che il programma considera decisivo per la ricerca di vapore acqueo, perché le righe dell'acqua terrestre cadono esattamente dove si cercano quelle del pianeta osservato.

| Grandezza | Valore |
|---|---|
| risoluzione spettrale dello strumento | 85 000 |
| intervallo coperto | da 380 a 2 400 nanometri |
| efficienza complessiva | 0,22 |
| tempo di esposizione tipico | 300 secondi |

La terza riga comprende telescopio, spettrografo e rivelatore, e il manuale annota che senza atmosfera locale l'efficienza non dipende dall'altezza del bersaglio sull'orizzonte.

## La taratura {#taratura}

| Operazione | Frequenza |
|---|---|
| lampada a righe per la scala delle lunghezze d'onda | a ogni esposizione |
| lampada continua per la risposta spettrale | a ogni notte locale |
| sorgente di riferimento interna | a ogni esposizione |
| verifica del fuoco | a ogni variazione di temperatura di due gradi |

L'ultima riga è la più frequente in pratica, perché il giorno di {{dayH|2}} ore produce escursioni termiche rapide sulla struttura del telescopio.

| Deriva misurata in una stagione | Valore |
|---|---|
| scala delle lunghezze d'onda | meno di 2 metri al secondo |
| risposta spettrale | meno 3,1 per cento |
| fuoco | corretto 412 volte |

L'ultima riga è il numero di interventi automatici registrati in un anno locale, e Mazzaferro annota nel manuale degli strumenti che la stabilità termica è il problema principale di un osservatorio su un pianeta senza atmosfera.

## Il conto del segnale {#segnale}

| Passo | Contenuto | Valore |
|---|---|---|
| area dell'anello atmosferico | $2\pi R_p H$, con $H$ scala di altezza | per un bar, circa 8 chilometri |
| rapporto con il disco stellare | area dell'anello su area del disco | 0,0021 per cento |
| rumore fotonico per transito | dalla statistica dei fotoni raccolti | 0,0034 per cento |
| transiti necessari | dal rapporto al quadrato | oltre 60 |

La quarta riga discende dal fatto che il rumore cala come la radice del numero di transiti, e il registro delle nane annota che sessanta transiti corrispondono a un anno terrestre per un solo pianeta.

| Numero di transiti | Rumore residuo | Rapporto con il segnale |
|---|---|---|
| 1 | 0,0034 per cento | 0,6 |
| 10 | 0,0011 | 2,0 |
| 60 | 0,00044 | 4,8 |
| 240 | 0,00022 | 9,6 |

L'ultima riga richiederebbe quattro anni terrestri, e il programma la riserva ai due bersagli con atmosfera già rilevata, per caratterizzarne la composizione.

## La calibrazione dello strumento {#calibrazione}

| Operazione | Frequenza | Durata |
|---|---|---|
| lampada al tungsteno per la risposta spettrale | ogni notte locale | 12 minuti |
| lampada a catodo cavo per la scala delle lunghezze d'onda | ogni notte locale | 8 |
| immagini di buio per la corrente di oscurità | ogni notte locale | 20 |
| stella di riferimento senza righe | ogni dieci notti | 40 |

La quarta riga serve a eliminare le righe prodotte dallo strumento invece che dalla stella, e senza di essa un'atmosfera verrebbe attribuita a un pianeta che non ne ha.

| Fonte di errore residuo | Contributo alla profondità misurata |
|---|---|
| scala delle lunghezze d'onda | 0,00003 per cento |
| risposta spettrale | 0,00008 |
| corrente di oscurità | 0,00005 |
| righe strumentali | 0,00011 |
| somma in quadratura | 0,00015 |

L'ultima riga va confrontata con il rumore fotonico di 0,0034 per cento su un singolo transito, e il registro delle nane annota che gli errori sistematici diventano dominanti oltre cinquecento transiti.

## Il limite ultimo {#limite}

| Numero di transiti | Rumore fotonico | Errore sistematico | Totale |
|---|---|---|---|
| 60 | 0,00044 per cento | 0,00015 | 0,00047 |
| 240 | 0,00022 | 0,00015 | 0,00027 |
| 1 000 | 0,00011 | 0,00015 | 0,00019 |
| 10 000 | 0,00003 | 0,00015 | 0,00015 |

L'ultima riga mostra che oltre mille transiti il guadagno si ferma, e il programma ha fissato a duecentoquaranta il massimo impiego per un singolo bersaglio.

## Le bande osservate {#bande}

| Banda | Intervallo | Specie diagnostiche |
|---|---|---|
| vicino infrarosso | da 1,0 a 1,7 micrometri | vapore acqueo, metano |
| infrarosso intermedio | da 2,0 a 5,0 | anidride carbonica, monossido di carbonio |
| infrarosso termico | da 5,0 a 14 | ozono, anidride carbonica |

La terza riga contiene la riga dell'ozono a 9,6 micrometri, e il registro delle nane annota che è la sola firma biologica accessibile allo strumento attuale.

| Grandezza nella banda termica | Valore |
|---|---|
| flusso stellare, rispetto al vicino infrarosso | molto minore |
| contrasto fra pianeta e stella | molto maggiore |
| rumore termico dello strumento | dominante sopra 8 micrometri |
| temperatura di esercizio del rivelatore | 38 kelvin |

L'ultima riga è la ragione del criostato, e la relazione della sesta stagione annota che senza raffreddamento la banda termica sarebbe inutilizzabile.

## Domande {#esercizi}

::: esercizio Il rapporto fra gli spettri [base]
Perché si prende il rapporto fra lo spettro in transito e quello fuori transito?
>>> soluzione
Perché la maggior parte degli effetti strumentali e delle righe della stella si elide, lasciando l'assorbimento aggiuntivo dovuto all'atmosfera del pianeta.
:::

::: esercizio Le macchie stellari [medio]
Perché le macchie sono il problema dominante nelle nane rosse?
>>> soluzione
Perché coprono dall'uno al dieci per cento del disco e producono un segnale spurio equivalente a un'atmosfera da 0,3 a 3,1 bar, cioè molto maggiore del segnale cercato, che per un bar di atmosfera vale lo 0,0021 per cento del flusso.
:::

::: esercizio Le righe telluriche [avanzato]
Perché l'assenza di atmosfera locale è decisiva per cercare vapore acqueo?
>>> soluzione
Perché il vapore acqueo dell'atmosfera terrestre assorbe esattamente alle lunghezze d'onda in cui si cerca quello del pianeta osservato. Da terra quelle righe vanno rimosse modellando la colonna d'acqua sopra il telescopio, che cambia di ora in ora, e il residuo della rimozione resta confrontabile con il segnale cercato. Su {{pianeta}} non esiste alcuna colonna d'acqua, quindi lo spettro misurato contiene solo le righe della stella e del pianeta osservato, e il rapporto fra gli spettri le separa senza alcun modello intermedio.
:::
