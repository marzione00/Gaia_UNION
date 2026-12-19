---
id: m11
titolo: Gli analizzatori di gas dell'avamposto
sottotitolo: Come si misura una concentrazione di ossigeno e che cosa la falsa
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: serbatoio di ossigeno; sorgente e pozzo; stato stazionario; biosegnatura; respirazione aerobica
fonti: manuale degli analizzatori di {{colonia}}; J. R. Morris et al., Biology: How Life Works, 2ª ed., §23.2; Libro della galassia, capitolo «Ossigeno, endosimbiosi e cellule complesse», sezione Il serbatoio di ossigeno
c-gr: g/9.81
---

L'avamposto sul crinale ospita la seconda serie di analizzatori, usata come riferimento indipendente da quella dei moduli abitati.

## I tre principi di misura {#principi}

| Tipo di sensore | Principio | Uso |
|---|---|---|
| paramagnetico | l'ossigeno è attratto dal campo magnetico | riferimento di precisione |
| elettrochimico | corrente prodotta da una cella che consuma ossigeno | misura diffusa, economica |
| ottico a estinzione di fluorescenza | l'ossigeno spegne la fluorescenza di un colorante | sensori nei reattori |

La prima riga sfrutta una proprietà rara: fra i gas comuni soltanto l'ossigeno e l'ossido di azoto sono fortemente paramagnetici, quindi la misura è specifica senza bisogno di separazione.

| Grandezza | Paramagnetico | Elettrochimico | Ottico |
|---|---|---|---|
| precisione | 0,02 per cento | 0,2 per cento | 0,1 per cento |
| tempo di risposta | 10 secondi | 20 secondi | 2 secondi |
| vita utile | anni | 18 mesi | anni |
| consumo di ossigeno | nullo | sì, piccolo | nullo |

L'ultima riga è il motivo per cui i sensori elettrochimici sono esclusi dai reattori: consumano la grandezza che misurano, e in un volume chiuso l'effetto si somma su mesi.

## La taratura {#taratura}

| Operazione | Frequenza |
|---|---|
| azzeramento con azoto puro | settimanale |
| punto alto con miscela di riferimento | settimanale |
| verifica incrociata fra le due serie | mensile |
| sostituzione delle celle elettrochimiche | a 18 mesi |

La terza riga è il controllo che il registro del ciclo considera più informativo, perché due serie indipendenti installate in moduli diversi hanno derive scorrelate.

| Deriva misurata in quattro anni | Valore |
|---|---|
| paramagnetico dei moduli | 0,03 per cento all'anno |
| paramagnetico dell'avamposto | 0,04 per cento all'anno |
| scarto fra le due serie | sotto 0,1 per cento |

La terza riga resta entro l'incertezza di misura, e il registro la riporta come prova che i bilanci giornalieri poggiano su una base stabile.

## Che cosa falsa la misura {#falsa}

| Problema | Effetto | Rimedio |
|---|---|---|
| vapore acqueo nel campione | diluisce gli altri gas | essiccamento prima della cella |
| variazioni di pressione | cambia la densità del gas | compensazione o misura della pressione |
| anidride carbonica elevata | interferisce con alcuni sensori | misura separata e correzione |
| invecchiamento della cella elettrochimica | deriva verso il basso | taratura e sostituzione |

La prima riga è la più insidiosa nei moduli abitati, dove l'umidità varia con l'attività dell'equipaggio: una misura non essiccata segue l'umidità invece dell'ossigeno.

| Grandezza | Valore nei moduli |
|---|---|
| umidità relativa | da 35 a 60 per cento |
| effetto sulla lettura non essiccata | fino allo 0,8 per cento |
| effetto dopo essiccamento | sotto lo 0,05 per cento |

La seconda riga eccede di molto la precisione dei sensori, quindi l'essiccamento è parte della misura invece che un accorgimento accessorio.

## Il bilancio come controllo {#bilancio}

| Verifica | Procedura |
|---|---|
| chiusura del bilancio | la variazione del serbatoio deve eguagliare sorgente meno pozzi |
| scarto accettabile | 2 per cento su base settimanale |
| azione se lo scarto eccede | ricerca di perdite o di errori di taratura |

La prima riga è il controllo che il programma considera più potente, perché coinvolge insieme i sensori, i flussimetri e la conoscenza dei pozzi.

| Casi di scarto eccessivo in quattro anni | Causa individuata |
|---|---|
| 7 | perdita in un giunto |
| 3 | sensore fuori taratura |
| 2 | errore di registrazione dei consumi |
| 1 | causa mai individuata |

L'ultima riga è riportata nel registro senza spiegazione, e Ljungberg annota che un caso irrisolto su tredici è un risultato accettabile purché resti registrato invece di essere rimosso dalla serie.

## La misura dei flussi {#flussi}

Il bilancio richiede anche i flussi, misurati con strumenti diversi dai sensori di concentrazione.

| Flusso | Strumento | Precisione |
|---|---|---|
| produzione dei reattori | flussimetro termico sulla linea di uscita | 1,5 per cento |
| consumo dell'equipaggio | differenza sul ricircolo | 4 per cento |
| perdite verso l'esterno | prova di tenuta in pressione | 8 per cento |
| ossidazione dei materiali | stimata per differenza | 30 per cento |

L'ultima riga è la voce meno precisa del bilancio e insieme la più piccola, quindi la sua incertezza incide poco sul totale: trenta per cento di trecento grammi sono novanta grammi su diciotto chilogrammi.

| Contributo all'incertezza del bilancio | Valore |
|---|---|
| produzione | 0,27 chilogrammi al giorno locale |
| consumo dell'equipaggio | 0,38 |
| perdite | 0,15 |
| ossidazione | 0,09 |
| somma in quadratura | 0,50 |

L'ultima riga va confrontata con il margine di 1,2 chilogrammi al giorno locale: il margine supera l'incertezza di un fattore due e mezzo, quindi il suo segno positivo è stabilito con sicurezza.

## Che cosa gli analizzatori non misurano {#nonmisurano}

| Grandezza | Misurata |
|---|---|
| frazione di ossigeno nell'aria | sì |
| quantità totale di ossigeno | per calcolo, da volume e pressione |
| ossigeno disciolto nelle colture | con sensori ottici dedicati |
| ossigeno nelle bombole | dalla pressione |
| ossigeno legato chimicamente nei materiali | no |

L'ultima riga è la voce che il bilancio stima per differenza, ed è il motivo per cui la chiusura del bilancio funziona come controllo: l'unica voce non misurata è anche la più piccola, quindi uno scarto grande indica un problema altrove.

## Il marcatore isotopico {#marcatore}

| Elemento della prova | Contenuto |
|---|---|
| marcatore | ossigeno arricchito nell'isotopo 18 |
| quantità immessa | 40 grammi |
| punto di immissione | uscita del reattore tre |
| grandezza seguita | rapporto isotopico nei moduli |

La quarta riga fornisce una misura del tempo di residenza indipendente sia dal bilancio sia dallo spegnimento, perché segue il destino di molecole individuabili invece del contenuto complessivo.

| Giorno locale dall'immissione | Arricchimento residuo |
|---|---|
| 1 | 95 per cento |
| 5 | 76 per cento |
| 10 | 58 per cento |
| 20 | 34 per cento |

I valori seguono un decadimento esponenziale con costante di tempo di 18,4 giorni locali, in accordo con le altre due misure entro l'uno per cento, e il registro considera la prova il controllo più diretto fra i tre.

## Domande {#esercizi}

::: esercizio Il sensore paramagnetico [base]
Perché la misura paramagnetica è specifica per l'ossigeno?
>>> soluzione
Perché fra i gas comuni soltanto l'ossigeno è fortemente attratto da un campo magnetico, quindi il segnale dipende dalla sua concentrazione senza richiedere una separazione preliminare.
:::

::: esercizio Sensori nei reattori [medio]
Perché i sensori elettrochimici sono esclusi dai reattori?
>>> soluzione
Perché consumano ossigeno per produrre il proprio segnale: in un volume chiuso e misurato con precisione, quel consumo si somma nel tempo e altera la grandezza che il sensore dovrebbe misurare.
:::

::: esercizio L'umidità [avanzato]
Perché una misura non essiccata segue l'umidità invece dell'ossigeno?
>>> soluzione
Perché il vapore acqueo occupa una frazione del volume del campione e diluisce tutti gli altri gas: a umidità crescente la frazione di ossigeno misurata cala anche se la quantità assoluta resta invariata. Con escursioni dal trentacinque al sessanta per cento l'effetto raggiunge lo 0,8 per cento, sedici volte la precisione del sensore, quindi domina la lettura.
:::
