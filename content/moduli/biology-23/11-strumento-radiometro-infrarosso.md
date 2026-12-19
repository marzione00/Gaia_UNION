---
id: m11
titolo: Il radiometro infrarosso a bande
sottotitolo: Come si misura una profondità ottica dal suolo
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: profondità ottica; legge di Beer e Lambert; emissività; livello di emissione; bilancio radiativo
fonti: manuale degli strumenti di {{colonia}}; quaderno del clima di {{colonia}}; Libro della galassia, capitolo «Atmosfere, effetto serra e clima», sezione Perché alcuni gas trattengono il calore
c-gr: g/9.81
---

L'avamposto sulla cresta orientale ospita il radiometro infrarosso a bande, collocato lì per avere orizzonte libero verso lo zenit e verso il suolo.

## Il principio {#principio}

| Componente | Funzione |
|---|---|
| specchio rotante | alterna la vista fra il cielo, il suolo e un corpo nero di riferimento |
| filtri a banda | selezionano l'intervallo da 13 a 17 micrometri e quello da 8 a 12 |
| rivelatore piroelettrico raffreddato | misura il flusso in ciascuna banda |
| corpo nero di riferimento | fornisce la scala assoluta |

La prima riga è l'elemento che rende la misura differenziale, perché confronta tre sorgenti nello stesso cammino ottico invece di affidarsi a una taratura conservata.

| Banda | Intervallo | Che cosa misura |
|---|---|---|
| banda dell'anidride carbonica | da 13 a 17 micrometri | emissione dell'atmosfera |
| finestra | da 8 a 12 micrometri | emissione del suolo |
| rapporto fra le due | non applicabile | profondità ottica nella banda |

La seconda riga è la banda in cui l'atmosfera locale è quasi trasparente, e il confronto con la prima separa il contributo atmosferico da quello superficiale.

## Le due misure {#misure}

| Grandezza | Valore medio su {{pianeta}} |
|---|---|
| radianza del cielo nella banda dell'anidride carbonica | 0,37 watt al metro quadrato per steradiante |
| radianza del cielo nella finestra | 0,021 |
| radianza del suolo nella finestra | 1,82 |
| rapporto fra cielo e suolo nella banda | 0,187 |

L'ultima riga è la grandezza che fornisce la profondità ottica, perché per uno strato isotermo il rapporto fra la radianza emessa e quella del suolo vale $1-e^{-\tau}$, che per $\tau=0{,}207$ dà appunto 0,187.

| Approssimazione | Validità | Errore su {{pianeta}} |
|---|---|---|
| rapporto uguale alla profondità ottica | per $\tau$ molto minore di uno | 10 per cento |
| rapporto uguale a $1-e^{-\tau}$ | sempre, per strato isotermo | sotto lo 0,5 per cento |
| correzione per la temperatura dello strato | necessaria | inclusa |

La seconda riga è la relazione che il manuale prescrive, e la terza ricorda che lo strato emette alla propria temperatura invece che a quella del suolo.

## Che cosa falsa la misura {#falsa}

| Problema | Effetto | Rimedio |
|---|---|---|
| nubi di ghiaccio sottili | aumentano la radianza del cielo | esclusione dei profili con cielo non limpido |
| polvere in sospensione | emissione aggiuntiva nella finestra | verifica con la banda a 11 micrometri |
| brina sulla finestra dello strumento | emissione dallo strumento stesso | riscaldamento della finestra |
| deriva del corpo nero di riferimento | errore di scala | verifica mensile con il punto triplo dell'acqua |

La terza riga è il problema dominante su {{pianeta}}, dove la temperatura di {{Tc|1}} gradi porta l'anidride carbonica vicino al punto di brinamento sulle superfici fredde.

| Giorni dall'ultimo sbrinamento | Sovrastima della radianza del cielo |
|---|---|
| 1 | sotto l'1 per cento |
| 3 | 4 |
| 7 | 11 |
| 15 | 26 |

L'ultima riga corrisponde a un errore sulla profondità ottica del ventisei per cento, e il manuale prescrive per questo motivo lo sbrinamento ogni due giorni locali.

## La taratura {#taratura}

| Operazione | Frequenza |
|---|---|
| confronto con il corpo nero interno | a ogni ciclo dello specchio |
| verifica del corpo nero con il punto triplo dell'acqua | mensile |
| controllo della trasmissione dei filtri | stagionale |
| confronto con il radiometro dei sondaggi | a ogni lancio |

La prima riga avviene trenta volte al minuto, ed è ciò che rende la misura indipendente dalla deriva del rivelatore.

| Deriva misurata in sei stagioni | Valore |
|---|---|
| sensibilità del rivelatore | meno 6,2 per cento |
| temperatura del corpo nero di riferimento | invariata entro 0,1 kelvin |
| trasmissione dei filtri | meno 1,4 per cento |
| profondità ottica misurata | invariata entro il 3 per cento |

L'ultima riga è la ragione per cui lo strumento resta affidabile: la deriva del rivelatore si elide nel confronto continuo con il corpo nero, e resta solo quella dei filtri.

## Il confronto con i sondaggi {#sondaggi}

| Grandezza | Dal radiometro al suolo | Dal radiometro dei palloni |
|---|---|---|
| profondità ottica totale | 0,21 | 0,207 |
| radianza del cielo nella banda | 0,37 watt al metro quadrato per steradiante | non misurabile dal pallone |
| trasmittanza cumulata per quote | non misurabile dal suolo | sì |
| quota del livello di emissione | non misurabile dal suolo | 0,61 chilometri |

Le due colonne misurano grandezze complementari, e il quaderno del clima annota che nessuna delle due basta da sola a verificare il modello.

| Grandezza | Fornita dal suolo | Dal pallone |
|---|---|---|
| profondità ottica totale | sì | sì |
| distribuzione verticale dell'opacità | no | sì |
| serie continua nel tempo | sì, ogni dieci minuti | no, dodici profili per stagione |
| indipendenza dalle condizioni di lancio | sì | no |

La terza riga è il vantaggio decisivo della misura dal suolo, perché consente di seguire variazioni rapide che dodici profili per stagione non coglierebbero.

## La misura della radianza del suolo {#suolo}

| Grandezza | Valore |
|---|---|
| radianza del suolo nella finestra | 1,82 watt al metro quadrato per steradiante |
| temperatura corrispondente per un corpo nero | 226,6 kelvin |
| temperatura misurata dalle sonde | 225,2 |
| emissività implicata | 0,976 |

L'ultima riga discende dal rapporto fra le due temperature elevato alla quarta, e concorda con il valore di letteratura per il ghiaccio d'acqua entro il due per cento.

| Superficie | Emissività nell'infrarosso |
|---|---|
| ghiaccio d'acqua | 0,96 |
| neve fresca | 0,99 |
| basalto | 0,94 |
| polvere chiara | 0,91 |

Le quattro righe differiscono poco, e il quaderno del clima annota che l'emissività infrarossa delle superfici naturali è quasi sempre vicina all'unità: è l'albedo nel visibile a variare molto.

## Domande {#esercizi}

::: esercizio Le due bande [base]
Perché lo strumento misura in due bande invece che in una?
>>> soluzione
Perché la banda da 13 a 17 micrometri misura l'emissione dell'atmosfera e quella da 8 a 12, dove l'atmosfera è quasi trasparente, misura l'emissione del suolo: il rapporto fra le due fornisce la profondità ottica.
:::

::: esercizio Lo sbrinamento [medio]
Perché la finestra dello strumento va sbrinata ogni due giorni locali?
>>> soluzione
Perché la brina emette nell'infrarosso e si somma alla radianza del cielo: dopo sette giorni la sovrastima raggiunge l'undici per cento e dopo quindici il ventisei, cioè molto oltre l'incertezza della misura.
:::

::: esercizio La deriva che si elide [avanzato]
Perché la profondità ottica resta affidabile nonostante la deriva del rivelatore?
>>> soluzione
Perché lo specchio rotante confronta cielo, suolo e corpo nero di riferimento nello stesso cammino ottico trenta volte al minuto. Una perdita di sensibilità del rivelatore riduce i tre segnali nella stessa proporzione, quindi il loro rapporto resta invariato: in sei stagioni la sensibilità è calata del 6,2 per cento e la profondità ottica misurata del 3. Il residuo proviene dalla trasmissione dei filtri, che agisce su una banda sola e non si elide, e per questo il manuale ne prescrive il controllo stagionale.
:::
