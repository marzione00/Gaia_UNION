---
id: m02
titolo: Le fasi di una coltura e i modi di contarla
sottotitolo: Latenza, crescita, stazionarietà, morte e la grande anomalia del conteggio
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: fase di latenza; fase esponenziale; fase stazionaria; fase di morte; conteggio su piastra; unità formanti colonia; torbidità; grande anomalia del conteggio su piastra; scala semilogaritmica
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §46.1; J. T. Staley, A. Konopka, Measurement of in situ activities of nonphotosynthetic microorganisms, Annual Review of Microbiology, 1985; Libro della galassia, capitolo «Crescita delle popolazioni microbiche», sezione Le fasi di una coltura
c-gr: g/9.81
---

La base di campionamento sul margine del pianoro ospita i banchi dove il programma allestisce le colture discontinue, e questo modulo descrive il loro andamento tipico.

## Le quattro fasi {#quattro}

| Fase | Andamento del numero di cellule vive | Causa |
|---|---|---|
| latenza | quasi costante | adattamento al nuovo terreno |
| esponenziale | retta crescente in scala logaritmica | divisione al ritmo massimo |
| stazionaria | costante | esaurimento del nutrimento o accumulo di prodotti |
| morte | retta decrescente | perdita di vitalità |

La quarta riga ha di solito pendenza minore in valore assoluto della seconda, perché la morte procede più lentamente della crescita, e una frazione delle cellule sopravvive a lungo nutrendosi dei resti.

| Fase | Durata tipica nel reattore | Numero di cellule all'uscita dalla fase |
|---|---|---|
| latenza | 45 minuti | 1,0×10⁴ |
| esponenziale | 20 ore | 9,4×10⁶ |
| stazionaria | da 2 a 4 giorni terrestri | 9,0×10⁶ |
| morte | settimane | decresce di un ordine di grandezza al mese |

La seconda riga contiene l'unico intervallo in cui si misurano tasso e tempo di raddoppio, e il registro delle colture prescrive di ricavarli soltanto da lì.

::: figura libro-fasi
{"w":780,"h":285,"items":[{"t":"axes","o":[70,250],"x":[680,"tempo, ore"],"y":[225,"log₁₀ cellule vive per mL"],"sx":24,"sy":45,"xt":[[0,"0"],[4,"4"],[8,"8"],[12,"12"],[16,"16"],[20,"20"],[24,"24"]],"yt":[[0,"5"],[1,"6"],[2,"7"],[3,"8"],[4,"9"]]},{"t":"plot","o":[70,250],"sx":24,"sy":45,"pts":[[0.0,1.0],[0.1,1.0],[0.2,1.0],[0.3,1.0],[0.4,1.0],[0.5,1.0],[0.6,1.0],[0.7,1.0],[0.8,1.0],[0.9,1.0],[1.0,1.0],[1.1,1.0],[1.2,1.0],[1.3,1.0026471],[1.4,1.0079412],[1.5,1.0158824],[1.6,1.0264706],[1.7,1.0397059],[1.8,1.0555882],[1.9,1.0741176],[2.0,1.0952941],[2.1,1.1191176],[2.2,1.1455882],[2.3,1.1747059],[2.4,1.2064706],[2.5,1.2408824],[2.6,1.2779412],[2.7,1.3176471],[2.8,1.36],[2.9,1.405],[3.0,1.45],[3.1,1.495],[3.2,1.54],[3.3,1.585],[3.4,1.63],[3.5,1.675],[3.6,1.72],[3.7,1.765],[3.8,1.81],[3.9,1.855],[4.0,1.9],[4.1,1.945],[4.2,1.99],[4.3,2.035],[4.4,2.08],[4.5,2.125],[4.6,2.17],[4.7,2.215],[4.8,2.26],[4.9,2.305],[5.0,2.35],[5.1,2.395],[5.2,2.44],[5.3,2.485],[5.4,2.53],[5.5,2.575],[5.6,2.62],[5.7,2.665],[5.8,2.71],[5.9,2.755],[6.0,2.8],[6.1,2.845],[6.2,2.89],[6.3,2.935],[6.4,2.98],[6.5,3.025],[6.6,3.07],[6.7,3.115],[6.8,3.16],[6.9,3.205],[7.0,3.25],[7.1,3.295],[7.2,3.34],[7.3,3.3840323],[7.4,3.426937],[7.5,3.4685697],[7.6,3.5087993],[7.7,3.5475076],[7.8,3.5845874],[7.9,3.6199418],[8.0,3.653483],[8.1,3.6851318],[8.2,3.7148163],[8.3,3.7424715],[8.4,3.7680386],[8.5,3.7914645],[8.6,3.8127011],[8.7,3.8317047],[8.8,3.8484359],[8.9,3.8628591],[9.0,3.8759098],[9.1,3.8877185],[9.2,3.8984035],[9.3,3.9080717],[9.4,3.9168199],[9.5,3.9247355],[9.6,3.9318979],[9.7,3.9383786],[9.8,3.9442427],[9.9,3.9495487],[10.0,3.9543498],[10.1,3.958694],[10.2,3.9626248],[10.3,3.9661815],[10.4,3.9693997],[10.5,3.9723117],[10.6,3.9749466],[10.7,3.9773308],[10.8,3.979488],[10.9,3.98144],[11.0,3.9832062],[11.1,3.9848044],[11.2,3.9862504],[11.3,3.9875589],[11.4,3.9887428],[11.5,3.9898141],[11.6,3.9907834],[11.7,3.9916605],[11.8,3.9924541],[11.9,3.9931722],[12.0,3.9938219],[12.1,3.9944098],[12.2,3.9949418],[12.3,3.9954232],[12.4,3.9958587],[12.5,3.9962528],[12.6,3.9966094],[12.7,3.9969321],[12.8,3.997224],[12.9,3.9974882],[13.0,3.9977272],[13.1,3.9979435],[13.2,3.9981392],[13.3,3.9976062],[13.4,3.9963468],[13.5,3.9943628],[13.6,3.991656],[13.7,3.9882281],[13.8,3.9840804],[13.9,3.9792144],[14.0,3.9736312],[14.1,3.9673319],[14.2,3.9603174],[14.3,3.9525887],[14.4,3.9441464],[14.5,3.9349915],[14.6,3.9251244],[14.7,3.9145459],[14.8,3.9032564],[14.9,3.8912564],[15.0,3.8792564],[15.1,3.8672564],[15.2,3.8552564],[15.3,3.8432564],[15.4,3.8312564],[15.5,3.8192564],[15.6,3.8072564],[15.7,3.7952564],[15.8,3.7832564],[15.9,3.7712564],[16.0,3.7592564],[16.1,3.7472564],[16.2,3.7352564],[16.3,3.7232564],[16.4,3.7112564],[16.5,3.6992564],[16.6,3.6872564],[16.7,3.6752564],[16.8,3.6632564],[16.9,3.6512564],[17.0,3.6392564],[17.1,3.6272564],[17.2,3.6152564],[17.3,3.6032564],[17.4,3.5912564],[17.5,3.5792564],[17.6,3.5672564],[17.7,3.5552564],[17.8,3.5432564],[17.9,3.5312564],[18.0,3.5192564],[18.1,3.5072564],[18.2,3.4952564],[18.3,3.4832564],[18.4,3.4712564],[18.5,3.4592564],[18.6,3.4472564],[18.7,3.4352564],[18.8,3.4232564],[18.9,3.4112564],[19.0,3.3992564],[19.1,3.3872564],[19.2,3.3752564],[19.3,3.3632564],[19.4,3.3512564],[19.5,3.3392564],[19.6,3.3272564],[19.7,3.3152564],[19.8,3.3032564],[19.9,3.2912564],[20.0,3.2792564],[20.1,3.2672564],[20.2,3.2552564],[20.3,3.2432564],[20.4,3.2312564],[20.5,3.2192564],[20.6,3.2072564],[20.7,3.1952564],[20.8,3.1832564],[20.9,3.1712564],[21.0,3.1592564],[21.1,3.1472564],[21.2,3.1352564],[21.3,3.1232564],[21.4,3.1112564],[21.5,3.0992564],[21.6,3.0872564],[21.7,3.0752564],[21.8,3.0632564],[21.9,3.0512564],[22.0,3.0392564],[22.1,3.0272564],[22.2,3.0152564],[22.3,3.0032564],[22.4,2.9912564],[22.5,2.9792564],[22.6,2.9672564],[22.7,2.9552564],[22.8,2.9432564],[22.9,2.9312564],[23.0,2.9192564],[23.1,2.9072564],[23.2,2.8952564],[23.3,2.8839623],[23.4,2.873374],[23.5,2.8634917],[23.6,2.8543152],[23.7,2.8458446],[23.8,2.8380799],[23.9,2.8310211],[24.0,2.8246681]],"c":"force2","w":2.8},{"t":"line","p":[118,250,118,47.5],"c":"muted","w":1,"dash":true},{"t":"line","p":[262,250,262,47.5],"c":"muted","w":1,"dash":true},{"t":"line","p":[406,250,406,47.5],"c":"muted","w":1,"dash":true},{"t":"text","p":[94,238.8],"s":"latenza","c":"ax","size":11},{"t":"text","p":[190,238.8],"s":"esponenziale","c":"ax","size":11},{"t":"text","p":[334,238.8],"s":"stazionaria","c":"ax","size":11},{"t":"text","p":[526,238.8],"s":"morte","c":"ax","size":11}]}
---
Le quattro fasi di una coltura discontinua, con il logaritmo del numero di cellule vive per millilitro in funzione del tempo: latenza, crescita esponenziale, fase stazionaria e fase di morte. La pendenza della fase esponenziale dà il tempo di raddoppio.
:::

## La latenza {#latenza}

| Origine dell'inoculo | Durata della latenza |
|---|---|
| coltura in crescita nello stesso terreno | sotto 15 minuti |
| coltura in fase stazionaria | da 40 a 70 minuti |
| coltura conservata al freddo per un mese | da 3 a 6 ore |
| campione di galleria | da 12 a 40 giorni terrestri |

L'ultima riga appartiene ai campioni della miniera, dove le cellule provengono da anni di attività minima, e il programma la considera il dato più significativo del proprio archivio.

| Operazione che riduce la latenza | Effetto misurato |
|---|---|
| preadattamento in terreno diluito | riduzione del sessanta per cento |
| inoculo più abbondante | nessun effetto sulla durata |
| aggiunta di estratto della coltura precedente | riduzione del trenta per cento |

La seconda riga smentisce un'aspettativa comune, perché un inoculo maggiore anticipa il raggiungimento di una data densità senza accorciare l'adattamento delle singole cellule.

## Contare l'invisibile {#contare}

| Metodo | Unità del risultato | Vede le cellule morte |
|---|---|---|
| conteggio su piastra | unità formanti colonia per millilitro | no |
| conteggio al microscopio | cellule per millilitro | sì |
| torbidità | assorbanza, convertita in biomassa | sì |
| citometria a flusso | cellule per millilitro, distinte per stato | in parte |

La prima riga introduce l'unità che il programma usa nei verbali, e il nome ricorda che una colonia può nascere anche da un gruppo di cellule unite invece che da una sola.

| Passo della diluizione seriale | Fattore | Concentrazione risultante |
|---|---|---|
| campione tal quale | 1 | 1,5×10⁹ |
| dopo tre passaggi | 10⁻³ | 1,5×10⁶ |
| dopo sei passaggi | 10⁻⁶ | 1,5×10³ |
| volume steso sulla piastra | 0,1 millilitri | 150 colonie attese |

L'ultima riga rientra nell'intervallo utile, perché una piastra con meno di trenta colonie dà un risultato affetto da forte incertezza statistica e una con più di trecento diventa difficile da contare.

## La grande anomalia {#anomalia}

| Tipo di campione | Cellule al microscopio | Unità formanti colonia | Rapporto |
|---|---|---|---|
| coltura di laboratorio | 1,2×10⁸ | 9,4×10⁷ | 1,3 |
| refluo del reattore | 4,4×10⁶ | 1,1×10⁶ | 4,0 |
| acqua della galleria allagata | 2,8×10⁵ | 1,1×10² | 2 500 |
| polvere di superficie | 3,1×10³ | nessuna colonia | non calcolabile |

La terza riga riproduce su {{pianeta}} il fenomeno che la letteratura terrestre chiama grande anomalia del conteggio su piastra, con un rapporto di due ordini di grandezza e mezzo.

| Spiegazione proposta | Verificata nei campioni locali |
|---|---|
| cellule vive che crescono troppo lentamente per il tempo di incubazione | sì, con incubazioni di sei mesi compaiono altre colonie |
| cellule che richiedono nutrienti assenti dal terreno | in parte |
| cellule che richiedono la presenza di altre specie | non verificata |
| cellule morte ma integre | sì, il venti per cento del totale |

La prima riga ha ricevuto la conferma più chiara: prolungando l'incubazione da due giorni a sei mesi il conteggio della galleria è salito da 1,1×10² a 3,4×10³, cioè di un fattore trenta.

## La conseguenza per la ricerca di vita {#conseguenza}

| Approccio | Che cosa rileva | Limite |
|---|---|---|
| coltura in terreno definito | organismi che crescono in quel terreno | esclude la maggior parte delle specie |
| conteggio al microscopio | tutte le cellule | non distingue vive e morte |
| analisi del materiale genetico | presenza di sequenze | non dimostra attività |
| misura di attività metabolica | consumo o produzione di sostanze | richiede strumenti dedicati |

La prima riga descrive il metodo delle sonde che hanno cercato vita su altri corpi del sistema solare con terreni di coltura, e il programma di {{colonia}} ne registra il limite: l'assenza di colonie dice poco sull'assenza di vita.

| Esito nei campioni di superficie | Numero di campioni | Risultato |
|---|---|---|
| colture in terreno ricco | 86 | nessuna crescita |
| conteggio al microscopio | 86 | da 10² a 10⁴ cellule per grammo |
| analisi genetica | 24 | sequenze attribuibili alle attrezzature della spedizione |

La terza riga chiarisce l'origine delle cellule trovate in superficie, e il programma le considera materiale introdotto invece che vita autoctona, perché le sequenze coincidono con quelle dei bioreattori.

## Leggere una curva sconosciuta {#leggere}

| Osservazione sul grafico | Interpretazione |
|---|---|
| tratto iniziale piatto, poi retta | latenza seguita da crescita |
| due tratti rettilinei di pendenza diversa | due substrati consumati in successione |
| retta che si incurva verso l'alto | errore di conteggio o aggregazione cellulare |
| plateau seguito da nuova salita | comparsa di una popolazione secondaria |

La seconda riga descrive il fenomeno che la letteratura chiama diauxia, osservato in origine con due zuccheri, e il programma lo incontra nei reflui misti, dove un componente viene consumato prima dell'altro.

| Caso osservato nei reattori | Pendenza nel primo tratto | Pendenza nel secondo |
|---|---|---|
| refluo delle serre | 0,35 all'ora | 0,19 |
| refluo dei bagni | 0,31 | 0,22 |
| miscela dei due | 0,34 | 0,21 |

Le tre righe mostrano un rapporto costante fra le due pendenze, e il registro delle colture lo interpreta come il passaggio dai composti più facilmente degradabili a quelli residui.

## Il conteggio e la decisione {#decisione}

| Decisione operativa | Metodo di conteggio adeguato |
|---|---|
| quando scaricare il reattore | torbidità, misurata ogni ora |
| se un campione contiene cellule vitali | conteggio su piastra |
| quante cellule totali in un campione povero | microscopio su filtro |
| se una popolazione è attiva | misura di consumo del substrato |

L'ultima riga richiede uno strumento diverso dal conteggio, e il programma la esegue con la camera respirometrica, perché la presenza di cellule non implica che stiano facendo qualcosa.

## La fase stazionaria come stato attivo {#stazionaria}

| Cambiamento nelle cellule | Contenuto |
|---|---|
| rallentamento del metabolismo | consumo ridotto di dieci volte |
| rinforzo della parete | maggiore resistenza meccanica |
| sintesi di proteine di protezione | resistenza a calore e disidratazione |
| formazione di spore | in alcune specie soltanto |

La terza riga ha una conseguenza pratica per {{colonia}}, perché le cellule in fase stazionaria resistono alle operazioni di pulizia molto più di quelle in crescita.

| Trattamento | Riduzione sulle cellule in crescita | In fase stazionaria |
|---|---|---|
| calore a 70 gradi per dieci minuti | fattore 10⁶ | 10³ |
| disidratazione per ventiquattro ore | fattore 10⁴ | 10 |
| radiazione ultravioletta della superficie | fattore 10⁵ | 10³ |

Le tre righe mostrano differenze di due o tre ordini di grandezza, e il programma ne tiene conto stabilendo che le procedure di decontaminazione si applichino alle colture nel loro stato più resistente invece che in quello più favorevole.

## Cellule vive e cellule contate {#vive}

| Caso | Microscopio | Piastra | Interpretazione |
|---|---|---|---|
| coltura in piena crescita | 1,2×10⁸ | 9,4×10⁷ | accordo accettabile |
| coltura dopo un mese | 1,1×10⁸ | 2,0×10⁵ | cellule morte ma integre |
| campione sterilizzato con calore | 9,8×10⁷ | nessuna colonia | tutte morte, tutte visibili |

L'ultima riga è il controllo che chiarisce la differenza: una cellula uccisa dal calore resta intatta e continua a comparire al microscopio e nella torbidità, quindi una curva di morte misurata con quei metodi appare piatta.

## La diluizione come operazione {#diluizione}

| Errore ricorrente | Effetto sul risultato |
|---|---|
| pipetta non risciacquata fra i passaggi | sovrastima progressiva |
| campione non omogeneizzato | varianza elevata fra repliche |
| tempo eccessivo fra diluizione e semina | sottostima per morte cellulare |
| scelta di una piastra con poche colonie | incertezza statistica ampia |

L'ultima riga ha un effetto calcolabile, perché il conteggio di colonie segue una distribuzione di Poisson e l'incertezza relativa vale l'inverso della radice del numero contato.

| Colonie contate | Incertezza relativa |
|---|---|
| 10 | 32 per cento |
| 30 | 18 |
| 100 | 10 |
| 300 | 6 |

Le quattro righe giustificano l'intervallo utile fra trenta e trecento colonie, perché sotto il limite inferiore l'incertezza statistica supera quella di tutte le altre fonti messe insieme.

## La fase di morte nei campioni conservati {#morte}

| Tempo dalla fine della fase esponenziale | Cellule vitali | Cellule totali |
|---|---|---|
| 0 | 1,01×10⁹ | 1,05×10⁹ |
| 2 giorni terrestri | 9,6×10⁸ | 1,1×10⁹ |
| 20 | 1,4×10⁸ | 1,1×10⁹ |
| 90 | 6,2×10⁶ | 9,8×10⁸ |

Le quattro righe mostrano una colonna che scende di oltre due ordini di grandezza e una che resta quasi costante, e il confronto misura la frazione di cellule morte e integre.

| Grandezza | Valore |
|---|---|
| tempo di dimezzamento delle cellule vitali | circa 6 giorni terrestri |
| frazione vitale dopo novanta giorni | 0,006 |
| cellule vitali residue | 6,2×10⁶ per millilitro |

L'ultima riga resta sufficiente a inoculare un nuovo ciclo, e il registro delle colture di {{colonia}} annota che una coltura dimenticata per tre mesi rimane utilizzabile, con una latenza di alcune ore.

## Domande {#esercizi}

::: esercizio La fase utile [base]
In quale fase si misurano tasso e tempo di raddoppio?
>>> soluzione
Nella fase esponenziale, dove il grafico semilogaritmico è una retta e le cellule si dividono al ritmo massimo consentito dal terreno e dalla temperatura.
:::

::: esercizio Inoculo e latenza [medio]
Perché un inoculo più abbondante non riduce la durata della latenza?
>>> soluzione
Perché la latenza è il tempo che ogni cellula impiega ad adattarsi al nuovo terreno, sintetizzando gli enzimi necessari: aumentare il numero di cellule anticipa il raggiungimento di una data densità senza accelerare l'adattamento di ciascuna.
:::

::: esercizio L'anomalia e la ricerca di vita [avanzato]
Quali conseguenze ha la grande anomalia per la ricerca di vita con terreni di coltura?
>>> soluzione
Comporta che un esito negativo sia poco informativo. Nei campioni della galleria il conteggio su piastra sottostima la popolazione di un fattore 2 500, e prolungando l'incubazione a sei mesi il valore sale di trenta volte. Un terreno di coltura seleziona gli organismi che crescono in quelle condizioni e in quel tempo, quindi l'assenza di colonie indica che nessun organismo presente cresce così, invece che l'assenza di organismi. Un esito positivo resta invece informativo, perché una colonia cresciuta dimostra una popolazione attiva.
:::
