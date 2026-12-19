---
id: m11
titolo: Gli strumenti che non scaldano il campione
sottotitolo: SHERLOC, PIXL e il problema di analizzare senza distruggere
tipo: strumento
livello: applica
minuti: 55
luogo: sito:sonda
concetti: molecole organiche; biofirma potenziale; contaminazione; esperimento di controllo
fonti: registro delle tracce di {{colonia}}, manuale degli strumenti; S. Sharma et al., Diverse organic-mineral associations in Jezero crater, Nature, 2023; Libro della galassia, capitolo «Cercare la vita su Marte», sezione Perseverance e i campioni di Jezero
c-albp: 100*albedo
---

La sonda ferma sul pianoro orientale porta una copia di prova degli strumenti marziani, e il programma la usa per tarare le proprie analisi sui campioni locali.

## Il problema da risolvere {#problema}

| Metodo | Vantaggio | Svantaggio |
|---|---|---|
| riscaldamento del campione | libera molecole analizzabili | le distrugge in presenza di perclorati |
| estrazione con solventi | conserva le molecole | richiede reagenti di bordo |
| analisi a contatto senza scaldare | nessuna alterazione | nessuna separazione delle molecole |

La terza riga è la strada scelta da Perseverance, e il manuale precisa che il suo limite è di riconoscere famiglie di molecole invece di identificarne singole specie.

| Strumento | Principio | Grandezza misurata |
|---|---|---|
| SHERLOC | laser ultravioletto, fluorescenza e spettro Raman | anelli aromatici delle molecole organiche |
| PIXL | fluorescenza di raggi X | composizione chimica elementare |
| risoluzione di PIXL | punti di frazioni di millimetro | mappe di composizione |

La terza riga è la caratteristica che conta, perché le macchie di Cheyava Falls sono larghe pochi millimetri e una misura mediata su tutta la roccia non le distinguerebbe.

## Come lavora SHERLOC {#sherloc}

| Passo | Contenuto |
|---|---|
| illuminazione | laser ultravioletto a 248,6 nanometri |
| prima risposta | fluorescenza, sensibile agli anelli aromatici |
| seconda risposta | spettro Raman, sensibile ai legami dei minerali |
| mappatura | griglia di punti sulla superficie della roccia |
| risultato | associazione fra molecole organiche e minerali |

L'ultima riga è il risultato specifico che nessun altro metodo fornisce, perché scaldare il campione distruggerebbe l'informazione sulla posizione.

| Risultato di Sharma e collaboratori, 2023 | Contenuto |
|---|---|
| segnali di fluorescenza compatibili con molecole organiche aromatiche | in diverse rocce del fondo del cratere |
| associazione | con minerali formati in acqua |
| livello raggiunto | primo della scala di confidenza |
| limite | la fluorescenza non identifica la molecola |

L'ultima riga è il motivo per cui il risultato resta al primo livello, perché parecchie sostanze inorganiche producono fluorescenza nella stessa regione.

## Come lavora PIXL {#pixl}

| Grandezza | Valore |
|---|---|
| dimensione del punto analizzato | 120 micrometri |
| elementi rilevabili | dal sodio in poi nella tavola periodica |
| tempo per una mappa | alcune ore |
| numero di punti per mappa | alcune migliaia |

La prima riga permette di distinguere il bordo di una macchia dal suo interno, e questa è l'informazione che ha portato all'identificazione della vivianite.

| Minerale identificato a Cheyava Falls | Composizione | Posizione |
|---|---|---|
| vivianite | fosfato di ferro ferroso | bordo delle macchie |
| greigite | solfuro di ferro | noduli interni |
| solfato di calcio | vene bianche | attraversa la roccia |

La distribuzione spaziale è l'elemento che ha suggerito un fronte di reazione, e il capitolo sulla scoperta ne discute l'interpretazione.

## I controlli di contaminazione {#controlli}

| Controllo | Contenuto |
|---|---|
| tubi testimone | tre tubi aperti e richiusi su Marte senza campione |
| inventario dei materiali del rover | elenco delle molecole presenti a bordo |
| bianchi degli strumenti | misure su bersagli di calibrazione |
| soglia di accettazione | segnale molto superiore al bianco |

La prima riga è il controllo più importante, perché registra la contaminazione effettivamente presente durante la missione invece di stimarla.

| Grandezza | Valore |
|---|---|
| tubi portati su Marte | 43 |
| tubi usati al luglio 2025 | 33 |
| di cui con carote di roccia | 27 |
| con regolite | 2 |
| con atmosfera | 1 |
| testimone | 3 |

L'ultima riga è il dieci per cento dei tubi usati, e il manuale annota che destinare tre tubi su trentatré a controlli di contaminazione è una scelta costosa e necessaria.

## Il confronto con gli strumenti che scaldano {#confronto}

| Caratteristica | SAM di Curiosity | SHERLOC e PIXL |
|---|---|---|
| alterazione del campione | sì, fino a centinaia di gradi | no |
| identificazione delle molecole | specifica | per famiglie |
| informazione sulla posizione | perduta | conservata |
| sensibilità | parti per miliardo | superiore per le mappe |

Le righe seconda e terza mostrano che i due approcci sono complementari, e il programma li usa insieme sui campioni locali.

| Analisi locale | Strumento usato | Risultato |
|---|---|---|
| carbonio organico totale | estrazione a freddo | da 8 a 34 parti per milione |
| lunghezze delle catene | gascromatografo con riscaldamento | da otto a diciotto atomi |
| posizione delle molecole nella roccia | copia di prova di SHERLOC | associate a vene minerali |

L'ultima riga è il risultato che la copia di prova fornisce, e il registro delle tracce annota che anche su {{pianeta}}, dove l'origine è abiotica per costruzione, le molecole organiche si trovano associate a minerali formati in presenza di ghiaccio.

## Le prove sulla copia locale {#prove}

| Prova | Bersaglio | Esito |
|---|---|---|
| fluorescenza su regolite | anelli aromatici | segnale debole, presente |
| fluorescenza su vene minerali | anelli aromatici | segnale più intenso |
| spettro Raman su carbonati locali | legami dei minerali | riconosciuti |
| mappa di composizione su una vena | elementi | zolfo e calcio prevalenti |

La seconda riga concorda con il risultato riportato su Marte nel 2023, dove i segnali organici erano associati a minerali formati in acqua.

| Grandezza | Regolite | Vene minerali |
|---|---|---|
| carbonio organico misurato | 8 parti per milione | 34 |
| intensità della fluorescenza | 1 | 3,8 |
| rapporto fra le due grandezze | non applicabile | coerente |

La terza riga mostra che la fluorescenza cresce con il contenuto organico misurato per via chimica, e questo è il controllo che rende interpretabile il segnale.

## I limiti della fluorescenza {#limiti}

| Fonte di fluorescenza | Presente su {{pianeta}} | Distinguibile dalle molecole organiche |
|---|---|---|
| anelli aromatici | sì | non applicabile |
| minerali di terre rare | in tracce | sì, dallo spettro |
| alcuni solfati | sì | in parte |
| difetti cristallini da radiazione | sì, diffusi | difficilmente |

L'ultima riga è il problema specifico di una superficie esposta da miliardi di anni, e il registro delle tracce annota che su Marte la dose è la metà e il problema resta.

| Controllo adottato | Contenuto |
|---|---|
| confronto con l'estrazione chimica | la fluorescenza deve crescere con il carbonio misurato |
| spettro Raman nello stesso punto | identifica il minerale che ospita il segnale |
| misura su bersagli di calibrazione | fornisce il fondo strumentale |

La prima riga è il controllo decisivo, e su Marte non è disponibile perché SHERLOC non può estrarre chimicamente il campione.

## Il confronto fra le soglie {#soglie}

| Strumento | Grandezza | Soglia |
|---|---|---|
| SHERLOC, fluorescenza | anelli aromatici | equivalente a poche parti per milione |
| SHERLOC, Raman | minerali e legami | frazioni percentuali |
| PIXL | elementi dal sodio in poi | centinaia di parti per milione |
| SAM di Curiosity | molecole organiche identificate | parti per miliardo |

L'ultima riga ha la soglia più bassa e richiede il riscaldamento, e questo è il compromesso che il capitolo descrive.

| Esigenza | Strumento adatto |
|---|---|
| trovare poche molecole in un campione povero | SAM, con riscaldamento |
| sapere dove si trovano nella roccia | SHERLOC e PIXL |
| identificare la specie chimica | SAM, oppure laboratorio terrestre |
| mappare la chimica di un fronte di reazione | PIXL |

L'ultima riga è ciò che ha permesso la scoperta di Cheyava Falls, e il registro delle tracce annota che nessuno degli altri tre strumenti l'avrebbe prodotta.

## Domande {#esercizi}

::: esercizio Il punto di PIXL [base]
Perché la dimensione del punto analizzato da PIXL è importante a Cheyava Falls?
>>> soluzione
Perché le macchie sono larghe pochi millimetri: con punti di 120 micrometri si distinguono il bordo e l'interno, mentre una misura mediata sull'intera roccia li confonderebbe.
:::

::: esercizio I tubi testimone [medio]
Perché tre tubi su trentatré sono stati destinati a testimoni?
>>> soluzione
Perché registrano la contaminazione effettivamente portata dal rover, misurata nelle stesse condizioni dei campioni: senza di essi il secondo livello della scala di confidenza, cioè l'esclusione della contaminazione, resterebbe inverificabile per tutti gli altri tubi.
:::

::: esercizio Il limite della fluorescenza [avanzato]
Perché un segnale di fluorescenza compatibile con molecole organiche resta al primo livello?
>>> soluzione
Perché la fluorescenza indica la presenza di anelli aromatici senza identificare la molecola che li contiene, e parecchie sostanze inorganiche emettono nella stessa regione spettrale, fra i minerali di terre rare e alcuni sali. Per salire di livello occorrerebbe identificare molecole specifiche, operazione che richiede la separazione di un gascromatografo e quindi il riscaldamento del campione, con il problema dei perclorati, oppure l'analisi in un laboratorio terrestre. La scelta di non scaldare conserva l'informazione sulla posizione e rinuncia all'identificazione: le due cose insieme richiedono il ritorno dei campioni.
:::

## Fonti {#fonti}

Registro delle tracce di {{colonia}}, manuale degli strumenti della quinta stagione. S. Sharma et al., Diverse organic-mineral associations in Jezero crater, Mars, Nature, 2023. Libro della galassia, capitolo «Cercare la vita su Marte», sezione Perseverance e i campioni di Jezero.
