---
id: m03
titolo: Accettori alternativi, chemiosintesi e soglia energetica
sottotitolo: Respirare senza ossigeno, vivere di sostanze inorganiche e quanto basta per vivere
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: accettore finale di elettroni; respirazione anaerobica; chemiosintesi; chemiolitotrofia; quoziente di reazione; soglia energetica minima; ciclo dello zolfo; ciclo dell'azoto
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §25.3-25.4; B. Schink, Energetics of syntrophic cooperation, Microbiology and Molecular Biology Reviews, 1997; Libro della galassia, capitolo «Respirazione, fermentazione e chemiosintesi», sezione Quanta energia basta per vivere
c-gr: g/9.81
---

Il secondo container della base ospita le celle di prova a gas controllati, con cui il programma misura le rese dei metabolismi anaerobici.

## La scala degli accettori {#scala}

| Accettore | Prodotto | Potenziale |
|---|---|---|
| ossigeno | acqua | +0,82 volt |
| nitrato | azoto molecolare | +0,75 volt complessivi |
| ferro trivalente | ferro bivalente | +0,20 volt a pH 7 |
| solfato | idrogeno solforato | −0,22 volt |
| anidride carbonica | metano | −0,24 volt |

L'ordine delle righe è anche l'ordine in cui gli accettori vengono consumati in un sedimento o in una colonna d'acqua: ciascun gruppo di organismi esaurisce il proprio accettore prima che il successivo diventi conveniente.

| Zona di un sedimento | Accettore prevalente | Profondità tipica |
|---|---|---|
| superficie | ossigeno | primi millimetri |
| sotto | nitrato | centimetri |
| più in basso | ferro e manganese | decine di centimetri |
| più in basso ancora | solfato | metri |
| fondo | anidride carbonica | oltre |

La stratificazione delle cinque righe è una conseguenza diretta della termodinamica: l'organismo che usa l'accettore migliore ricava più energia, cresce più in fretta e consuma il donatore prima degli altri.

## La chemiosintesi {#chemiosintesi}

| Termine | Definizione |
|---|---|
| chemiolitotrofo | ricava energia ossidando sostanze inorganiche |
| chemiorganotrofo | la ricava ossidando sostanze organiche |
| autotrofo | fissa il carbonio dall'anidride carbonica |
| eterotrofo | usa carbonio organico preformato |

Le prime due righe riguardano la fonte di energia e le ultime due la fonte di carbonio, e le quattro combinazioni esistono tutte: i chemiolitoautotrofi sono gli organismi che interessano al programma, perché vivono di sole sostanze inorganiche.

| Metabolismo chemiolitotrofo | Donatore | Accettore |
|---|---|---|
| metanogenesi idrogenotrofa | idrogeno | anidride carbonica |
| solfato-riduzione | idrogeno | solfato |
| solfo-ossidazione | idrogeno solforato | ossigeno o nitrato |
| ferro-ossidazione | ferro bivalente | ossigeno |
| nitrificazione | ammoniaca | ossigeno |

Le prime due righe sono le sole praticabili nei fluidi dei camini di {{pianeta}}, perché le altre tre richiedono ossigeno o nitrato, assenti in quell'ambiente.

## Il quoziente di reazione {#quoziente}

L'energia disponibile in condizioni reali differisce da quella standard:

$$\Delta G=\Delta G^{\circ\prime}+RT\ln Q$$

dove $Q$ è il rapporto fra le attività dei prodotti e quelle dei reagenti, ciascuna elevata al proprio coefficiente.

| Caso | Effetto su $\Delta G$ |
|---|---|
| prodotti abbondanti rispetto ai reagenti | $Q$ grande, energia meno negativa |
| reagenti abbondanti | $Q$ piccolo, energia più negativa |
| condizioni standard | $Q=1$, nessuna correzione |

La prima riga descrive la situazione che limita i metabolismi anaerobici in natura, dove i prodotti si accumulano perché nulla li rimuove.

Per la metanogenesi da idrogeno e anidride carbonica,

$$Q=\frac{p_\mathrm{CH_4}}{p_\mathrm{H_2}^4\,p_\mathrm{CO_2}}$$

| Grandezza | Valore nei camini di {{pianeta}} |
|---|---|
| pressione parziale di idrogeno | 10⁻⁴ bar |
| pressione parziale di anidride carbonica | 0,1 bar |
| pressione parziale di metano | 0,1 bar |
| quoziente risultante | 10¹⁶ |

L'ultima riga discende dalle tre precedenti, e il suo logaritmo vale 36,8.

| Passaggio | Valore |
|---|---|
| energia standard della metanogenesi | −131 kilojoule per mole |
| correzione, $RT\ln Q$ a 320 kelvin | +98 kilojoule per mole |
| energia disponibile | −33 kilojoule per mole |

L'ultima riga è il risultato che il programma usa: la reazione resta favorevole, con un margine ridotto a un quarto del valore standard.

## La soglia energetica {#soglia}

| Grandezza | Valore |
|---|---|
| energia per sintetizzare un ATP in cellula | circa 50 kilojoule per mole |
| protoni necessari per un ATP | da 3 a 4 |
| energia minima per trasferire un protone | da 15 a 20 kilojoule per mole |
| soglia osservata per la crescita | da −15 a −20 kilojoule per mole |

L'ultima riga è il limite inferiore sotto cui nessun metabolismo noto sostiene la crescita, e deriva dalla terza riga: un organismo deve ricavare almeno l'energia necessaria a spostare un protone attraverso la membrana.

| Metabolismo nei camini | Energia disponibile | Sopra la soglia |
|---|---|---|
| metanogenesi | −33 kilojoule per mole | sì |
| solfato-riduzione | −18 | al limite |
| acetogenesi | −12 | no |

La terza riga cade sotto la soglia, quindi quel metabolismo non sarebbe sostenibile nei fluidi misurati, e il registro delle rese lo riporta fra i metabolismi esclusi per ragioni energetiche.

## I cicli degli elementi {#cicli}

| Ciclo | Processi che lo chiudono |
|---|---|
| carbonio | fissazione, respirazione, metanogenesi, metanotrofia |
| azoto | fissazione, nitrificazione, denitrificazione, ammonificazione |
| zolfo | solfato-riduzione, solfo-ossidazione |
| ferro | ferro-ossidazione, ferro-riduzione |

La seconda riga comprende il processo più costoso della biologia, la fissazione dell'azoto molecolare, che richiede sedici molecole di ATP per ogni due di ammoniaca prodotte.

$$\mathrm{N_2}+8\,\mathrm{H^+}+8\,e^-+16\,\mathrm{ATP}\longrightarrow 2\,\mathrm{NH_3}+\mathrm{H_2}+16\,\mathrm{ADP}+16\,\mathrm P_i$$

| Grandezza | Valore |
|---|---|
| ATP per molecola di ammoniaca | 8 |
| energia corrispondente | circa 400 kilojoule per mole |
| energia del legame triplo dell'azoto | 945 kilojoule per mole |

La terza riga spiega il costo: il legame triplo è fra i più stabili della chimica, e romperlo a temperatura ambiente richiede un enzima complesso e molta energia.

Valbuena annota nel registro delle rese che i cicli sono il modo in cui una biosfera si rende indipendente dalle riserve: un elemento riciclato basta in quantità molto minore di uno consumato una volta sola.

## La sintrofia {#sintrofia}

| Situazione | Contenuto |
|---|---|
| un metabolismo sotto la soglia | non sostiene la crescita |
| rimozione continua dei prodotti | abbassa il quoziente di reazione |
| conseguenza | l'energia disponibile torna sopra la soglia |

La terza riga descrive il meccanismo della sintrofia: due organismi cooperano perché il secondo consuma il prodotto del primo, e il consumo rende possibile la reazione del primo.

| Coppia sintrofica | Primo organismo | Secondo |
|---|---|---|
| ossidazione del propionato | produce idrogeno e acetato | consuma idrogeno |
| ossidazione del butirrato | produce idrogeno | consuma idrogeno |
| ossidazione dell'etanolo | produce idrogeno e acetato | consuma idrogeno |

Tutte e tre le righe hanno lo stesso secondo organismo, un metanogeno o un solfato-riduttore, e la ragione è la stessa: soltanto il consumo dell'idrogeno mantiene la sua pressione parziale abbastanza bassa.

| Pressione parziale dell'idrogeno | Energia dell'ossidazione del propionato |
|---|---|
| 10⁻² bar | +25 kilojoule per mole, impossibile |
| 10⁻⁴ bar | −10, sotto la soglia |
| 10⁻⁶ bar | −45, possibile |

L'ultima riga indica l'intervallo in cui i consumatori di idrogeno mantengono il sistema, e il registro delle rese annota che quelle pressioni sono fra le più basse misurabili in natura.

## Le fonti di energia a confronto {#fonti}

| Fonte | Potenza disponibile su un pianeta |
|---|---|
| luce stellare | grande, limitata alla superficie illuminata |
| energia chimica da riduttori geologici | piccola, disponibile ovunque in profondità |
| energia da decadimento radioattivo | molto piccola, ovunque |

La seconda riga è la fonte che interessa al programma, e la sua entità dipende dal flusso di riduttori che il pianeta produce invece che dalla radiazione che riceve.

| Grandezza su {{pianeta}} | Valore |
|---|---|
| flusso di idrogeno dai camini del campo settentrionale | 13 chilogrammi al giorno locale |
| energia corrispondente con metanogenesi | 5,3×10⁷ joule al giorno locale |
| potenza media | 416 watt |
| confronto con la potenza solare assorbita sul campo | 4,1×10⁹ watt |

L'ultima riga eccede la precedente di sette ordini di grandezza, e il confronto mostra perché le biosfere chemiosintetiche siano ovunque piccole rispetto a quelle fotosintetiche.

| Conseguenza | Contenuto |
|---|---|
| biomassa sostenibile dai camini | stimata in pochi chilogrammi al giorno locale |
| biomassa sostenibile dalla fotosintesi sulla stessa area | tonnellate al giorno locale |
| rapporto | circa diecimila |

L'ultima riga è il numero che il registro delle rese riporta quando qualcuno propone di cercare nei camini una biosfera estesa: l'energia disponibile fissa un tetto, e quel tetto è basso.

## Che cosa il programma misura nelle celle {#celle}

| Cella | Gas controllati | Metabolismo studiato |
|---|---|---|
| C-1 | idrogeno e anidride carbonica | metanogenesi |
| C-2 | idrogeno, solfato in soluzione | solfato-riduzione |
| C-3 | idrogeno solforato e nitrato | solfo-ossidazione |

La terza riga studia un metabolismo che nei camini non sarebbe possibile per mancanza di nitrato, e il programma lo misura comunque perché il reattore R-2 lo impiega nel trattamento dei reflui.

| Grandezza misurata | C-1 | C-2 |
|---|---|---|
| consumo di idrogeno | 0,8 millimoli al giorno locale | 1,4 |
| crescita cellulare | misurabile | misurabile |
| energia disponibile calcolata | −33 kilojoule per mole | −18 |
| biomassa per mole di idrogeno | 1,9 grammi | 0,7 |

L'ultima riga segue l'energia disponibile, e il rapporto fra le due colonne è prossimo al rapporto fra le energie, il che conferma per via sperimentale il legame fra resa energetica e resa in biomassa.

## I numeri dei camini {#numeri}

| Grandezza del campo settentrionale | Valore |
|---|---|
| camini attivi censiti | 142 |
| temperatura all'uscita | da 80 a 140 gradi |
| portata complessiva stimata | 18 litri al secondo |
| profondità del circuito idrotermale | stimata in 2-4 chilometri |

L'ultima riga è ricavata dalla temperatura e dal gradiente geotermico misurato nei pozzi, e indica la zona in cui i fluidi acquisiscono i riduttori reagendo con le rocce.

| Reazione che produce idrogeno | Contenuto |
|---|---|
| serpentinizzazione dell'olivina | acqua e minerali ferrosi danno idrogeno |
| temperatura favorevole | da 200 a 300 gradi |
| prodotto secondario | magnetite e serpentino |

La seconda riga colloca la reazione più in profondità del punto in cui i fluidi emergono, coerentemente con la stima del circuito, e il programma considera questo il meccanismo più probabile per l'idrogeno misurato.

## Le vie di fissazione del carbonio {#fissazione}

| Via | Costo in ATP per carbonio fissato | Diffusione |
|---|---|---|
| ciclo di Calvin | 9 | piante, alghe, molti batteri |
| ciclo inverso dell'acido citrico | 5 | batteri verdi sulfurei |
| via dell'acetil-CoA | 1, più equivalenti riducenti | metanogeni, acetogeni |
| ciclo dell'idrossipropionato | 7 | alcuni batteri termofili |

La terza riga è la via più economica, e la sua presenza nei metanogeni è coerente con l'esiguità dell'energia disponibile a quel metabolismo: un organismo che ricava trentatré kilojoule per mole non può permettersi di spenderne nove per ogni carbonio.

| Confronto | Valore |
|---|---|
| ATP ricavabili dalla metanogenesi per mole di metano | meno di uno |
| ATP richiesti dal ciclo di Calvin per carbonio | 9 |
| ATP richiesti dalla via dell'acetil-CoA | 1 |

L'ultima riga rende sostenibile la combinazione, e il registro delle rese annota che nessun metanogeno noto usa il ciclo di Calvin, in accordo con questo vincolo energetico.

## Domande {#esercizi}

::: esercizio L'ordine degli accettori [base]
Perché gli accettori si consumano in un ordine definito nei sedimenti?
>>> soluzione
Perché chi usa l'accettore con il potenziale più alto ricava più energia, cresce più in fretta e consuma il donatore prima degli altri: ciascun gruppo prevale finché il proprio accettore è disponibile.
:::

::: esercizio La correzione del quoziente [medio]
Perché nei camini la metanogenesi rende un quarto del valore standard?
>>> soluzione
Perché il quoziente di reazione vale 10¹⁶, dato che l'idrogeno è presente a 10⁻⁴ bar mentre il metano è già abbondante: la correzione $RT\ln Q$ aggiunge 98 kilojoule per mole al valore standard di −131, lasciando −33.
:::

::: esercizio Da dove viene la soglia [avanzato]
Perché la soglia energetica per la crescita si colloca intorno a 20 kilojoule per mole?
>>> soluzione
Perché l'unità minima di energia che una cellula può conservare è il trasferimento di un protone attraverso la membrana, che costa fra 15 e 20 kilojoule per mole. Una reazione che renda meno non consente di spostare neppure un protone, quindi la sua energia si dissipa come calore senza che nulla venga conservato: la crescita richiede che ogni reazione fruttuosa superi quell'unità.
:::
