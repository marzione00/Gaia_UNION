---
id: m18
titolo: I limiti dei modelli di crescita
sottotitolo: Che cosa logistico e Monod non descrivono
tipo: limiti
livello: approfondisci
minuti: 45
luogo: minore:grotta
concetti: crescita logistica; capacità portante; equazione di Monod; rendimento di crescita; fase stazionaria; vita al rallentatore
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §46.2; registro delle colture di {{colonia}}; Libro della galassia, capitolo «Crescita delle popolazioni microbiche», sezione Risorse limitate
c-gr: g/9.81
---

La grotta di scorrimento lavico sotto il pianoro ospita le colture di confronto a temperatura costante, e il programma vi conduce le prove che mettono alla prova i modelli.

## Che cosa il modello logistico contiene {#contiene}

| Elemento | Presente nel modello |
|---|---|
| crescita proporzionale alla popolazione | sì |
| saturazione a un valore massimo | sì |
| forma a esse con flesso a metà capacità | sì |
| fase di latenza | no |
| fase di morte | no |
| dipendenza dalla temperatura | no |
| struttura per età delle cellule | no |
| ritardo nella risposta alla densità | no |

Le cinque righe negative descrivono l'estensione del problema, e il registro delle colture annota che la prima di esse si aggira traslando l'origine dei tempi invece di modificare il modello.

| Correzione applicata dal programma | Contenuto |
|---|---|
| origine dei tempi alla fine della latenza | compensa la prima lacuna |
| modello abbandonato dopo il plateau | compensa la seconda |
| ritaratura a ogni temperatura di esercizio | compensa la terza |
| nessuna correzione per età e ritardo | lacune accettate |

L'ultima riga comporta uno scarto residuo, che nei cicli dei reattori di {{colonia}} vale il nove per cento sul massimo raggiunto.

## La capacità portante che cambia {#cambia}

| Ipotesi del modello | Realtà nei reattori |
|---|---|
| capacità portante costante | cambia con il refluo in ingresso |
| arresto definitivo della crescita | le cellule morte alimentano le superstiti |
| popolazione stabile al plateau | diminuisce lentamente |

La seconda riga descrive il fenomeno che prolunga la fase stazionaria, perché i resti delle cellule morte costituiscono un nutrimento residuo.

| Grandezza al plateau | Valore |
|---|---|
| popolazione massima | 1,09×10⁹ |
| popolazione dopo due giorni terrestri | 9,6×10⁸ |
| dopo cinque giorni | 6,2×10⁸ |
| dopo venti giorni | 1,4×10⁸ |

Le quattro righe descrivono una diminuzione che il modello logistico non prevede, e la pendenza corrisponde a un tempo di dimezzamento di circa sei giorni terrestri.

## I limiti dell'equazione di Monod {#monod}

| Ipotesi | Verificata |
|---|---|
| un solo nutrimento limitante | solo nei terreni definiti |
| parametri costanti | cambiano con la storia della coltura |
| nessun effetto dei prodotti del metabolismo | solo a basse densità |
| rendimento costante | cala nella scarsità |

La quarta riga produce l'errore più grave nelle previsioni a lungo termine, perché il rendimento nei reattori scende da 0,42 a 0,24 passando dall'abbondanza alla scarsità.

| Concentrazione del substrato | Tasso previsto | Tasso misurato |
|---|---|---|
| 30 milligrammi per litro | 0,381 all'ora | 0,375 |
| 10 | 0,321 | 0,310 |
| 3,1 | 0,210 | 0,204 |
| 1,0 | 0,102 | 0,082 |
| 0,3 | 0,037 | 0,019 |

Le ultime due righe mostrano scarti del venti e del quarantanove per cento, e il registro delle colture li attribuisce al consumo di mantenimento, che il modello di Monod non contiene.

## Il mantenimento {#mantenimento}

| Elemento | Contenuto |
|---|---|
| definizione | energia spesa per restare vivi senza crescere |
| effetto sul tasso osservato | lo riduce di una quantità quasi costante |
| rilevanza | trascurabile nell'abbondanza, dominante nella scarsità |
| forma corretta | sottrazione di un termine costante dal tasso |

La quarta riga descrive la correzione che riporta il modello in accordo con i dati, e il valore del termine nei reattori di {{colonia}} vale 0,018 all'ora.

| Concentrazione | Tasso di Monod | Meno il mantenimento | Misurato |
|---|---|---|---|
| 1,0 milligrammi per litro | 0,102 | 0,084 | 0,082 |
| 0,3 | 0,037 | 0,019 | 0,019 |
| 0,1 | 0,013 | meno 0,005 | nessuna crescita |

L'ultima riga descrive la condizione in cui il mantenimento eccede la produzione, e la popolazione diminuisce invece di crescere: il modello corretto lo prevede, quello originale no.

## La galleria come caso estremo {#galleria}

| Grandezza | Reattore | Galleria |
|---|---|---|
| concentrazione del substrato | 15,6 milligrammi per litro | sotto 0,05 |
| tasso di crescita | 0,35 all'ora | sotto 0,002 al giorno |
| rendimento | 0,41 | ignoto, presumibilmente minimo |
| modello applicabile | Monod con mantenimento | nessuno verificato |

L'ultima riga è la conclusione del modulo: nella galleria di {{pianeta}} la concentrazione è quasi due ordini di grandezza sotto la costante di semisaturazione, e in quel regime nessuno dei modelli disponibili è stato verificato.

| Difficoltà | Contenuto |
|---|---|
| il mantenimento domina | la crescita è la piccola differenza fra due termini grandi |
| i tempi superano la durata delle osservazioni | sedicimila giorni terrestri |
| il nutrimento proviene dalle rocce | flusso invece di riserva |

L'ultima riga comporta che la galleria somigli più a una coltura continua che a una discontinua, e il programma sta valutando se descriverla con quel formalismo.

## La struttura per età {#eta}

| Stato della cellula | Frazione in fase esponenziale | In fase stazionaria |
|---|---|---|
| in divisione attiva | 0,74 | 0,03 |
| in preparazione alla divisione | 0,21 | 0,11 |
| in attesa | 0,04 | 0,71 |
| morta ma integra | 0,01 | 0,15 |

Le quattro righe descrivono due popolazioni molto diverse con lo stesso numero di cellule, e nessuno dei modelli considerati distingue fra questi stati.

| Conseguenza della struttura trascurata | Contenuto |
|---|---|
| un inoculo prelevato in fase stazionaria cresce più tardi | spiegato dalla frazione in attesa |
| la torbidità sovrastima le cellule vitali | spiegato dalla frazione morta |
| il tasso misurato dipende dalla storia della coltura | spiegato da entrambe |

L'ultima riga è il motivo per cui il registro delle colture di {{colonia}} impone di annotare l'origine di ogni inoculo accanto al tasso misurato.

## Le prove nella grotta {#prove}

| Prova | Modifica rispetto al reattore | Esito |
|---|---|---|
| temperatura costante a 18 gradi | nessun riscaldamento | tasso 0,21 all'ora |
| substrato diluito dieci volte | 41 milligrammi per litro | capacità portante ridotta di dieci volte |
| ritardo artificiale nella diluizione | sei ore | oscillazioni per quattro cicli |
| substrato aggiunto in continuo | flusso costante | popolazione stabile |

La quarta riga riproduce in piccolo la condizione della galleria, dove il nutrimento arriva come flusso, e il programma la usa per verificare se un formalismo di coltura continua ne descriva l'andamento.

| Grandezza nella prova a flusso costante | Valore |
|---|---|
| apporto di substrato | 0,4 milligrammi per litro al giorno |
| popolazione stabile raggiunta | 9,1×10⁵ per millilitro |
| tempo per raggiungerla | 62 giorni terrestri |
| confronto con la galleria | popolazione dello stesso ordine |

L'ultima riga è il risultato che incoraggia il programma a proseguire su questa via, perché la prova riproduce l'ordine di grandezza osservato nella galleria di {{pianeta}} partendo da un flusso simile.

## Che cosa servirebbe per la galleria {#servirebbe}

| Elemento del modello | Disponibile |
|---|---|
| flusso di nutrimento in ingresso | stimato, 0,006 milligrammi per litro all'anno terrestre |
| volume d'acqua | stimato entro un fattore due |
| tasso di mantenimento della popolazione | ignoto |
| rendimento di crescita | ignoto |
| perdita di cellule per sedimentazione | ignota |

Le ultime tre righe mancano tutte, e il registro delle colture annota che un modello con tre parametri liberi e tre misure si adatterebbe a qualunque andamento senza dimostrare nulla.

| Misura proposta | Parametro che fisserebbe |
|---|---|
| consumo di solfato nell'acqua | tasso di mantenimento |
| biomassa per unità di nutrimento in coltura a flusso | rendimento |
| conteggio nel sedimento rispetto all'acqua | perdita per sedimentazione |

La seconda riga è l'unica eseguibile con gli strumenti presenti, e il programma la sta conducendo nella grotta con la prova a flusso costante.

## Domande {#esercizi}

::: esercizio La lacuna aggirata [base]
Come il programma compensa l'assenza della latenza nel modello logistico?
>>> soluzione
Traslando l'origine dei tempi alla fine della latenza, invece di modificare il modello.
:::

::: esercizio Il mantenimento [medio]
Perché il consumo di mantenimento conta solo nella scarsità?
>>> soluzione
Perché è una quantità quasi costante, pari a 0,018 all'ora nei reattori: sottratta a un tasso di 0,38 incide del cinque per cento, sottratta a un tasso di 0,037 lo dimezza, e a tassi ancora inferiori lo rende negativo.
:::

::: esercizio Il regime della galleria [avanzato]
Perché nella galleria nessuno dei modelli disponibili è verificato?
>>> soluzione
Perché il regime è estremo sotto tre aspetti insieme. La concentrazione del substrato resta quasi due ordini di grandezza sotto la costante di semisaturazione, dove il tasso di Monod diventa la piccola differenza fra due termini grandi e la correzione di mantenimento domina il risultato. I tempi di raddoppio superano di molto la durata delle osservazioni, quindi la verifica richiederebbe decenni. Il nutrimento arriva come flusso dall'alterazione delle rocce invece che come riserva iniziale, condizione per la quale il modello logistico non è concepito.
:::
