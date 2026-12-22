---
id: m16
titolo: Glossario della crescita microbica
sottotitolo: Le parole del registro delle colture, con i valori di {{colonia}}
tipo: glossario
livello: base
minuti: 35
luogo: minore:attrezzatura
concetti: scissione binaria; tempo di raddoppio; tasso specifico di crescita; fase di latenza; fase esponenziale; fase stazionaria; fase di morte; unità formanti colonia; capacità portante; equazione di Monod; costante di semisaturazione; rendimento di crescita; oligotrofo; protezione planetaria
fonti: registro delle colture di {{colonia}}; J. R. Morris et al., Biology: How Life Works, 2ª ed., §46.1-46.2; Libro della galassia, capitolo «Crescita delle popolazioni microbiche», sezione Glossario
c-gr: g/9.81
---

Il deposito dell'attrezzatura di laboratorio conserva gli strumenti citati in queste voci, e il glossario riporta per ciascuna il valore misurato su {{pianeta}}.

## Le grandezze della crescita {#grandezze}

| Termine | Definizione | Valore nei reattori |
|---|---|---|
| scissione binaria | divisione di una cellula in due figlie | modo di riproduzione del ceppo |
| tempo di generazione | intervallo fra due divisioni successive | 2,0 ore |
| tempo di raddoppio | tempo in cui la popolazione raddoppia | 2,0 ore |
| tasso specifico di crescita | aumento relativo per unità di tempo | 0,35 all'ora |
| velocità di crescita | aumento assoluto per unità di tempo | dipende dalla popolazione |

Le righe seconda e terza coincidono per una popolazione in crescita esponenziale, e il registro delle colture annota che la seconda riguarda la singola cellula mentre la terza riguarda la popolazione.

| Termine | Definizione |
|---|---|
| crescita esponenziale | aumento proporzionale alla popolazione presente |
| scala semilogaritmica | rappresentazione con il logaritmo in ordinata |
| coltura discontinua | volume fisso, nutrimento non reintegrato |
| coltura continua | flusso costante in ingresso e in uscita |

L'ultima riga descrive la modalità di esercizio attuale dei reattori di {{colonia}}, in cui la diluizione costante mantiene la popolazione a un valore fisso.

## Le fasi {#fasi}

| Termine | Definizione | Durata tipica |
|---|---|---|
| fase di latenza | adattamento prima della crescita | 41 minuti |
| fase esponenziale | divisione al ritmo massimo | 20 ore |
| fase stazionaria | popolazione costante | da 2 a 4 giorni terrestri |
| fase di morte | diminuzione delle cellule vitali | settimane |
| diauxia | arresto temporaneo fra due substrati | 90 minuti |

L'ultima riga appartiene al refluo miscelato, e il valore è quello misurato nei cicli che hanno condotto alla scoperta del fenomeno nei reattori.

## I metodi di conteggio {#conteggio}

| Termine | Che cosa conta | Intervallo utile |
|---|---|---|
| conteggio su piastra | cellule capaci di formare colonie | da 10 a 10⁹ |
| unità formanti colonia | unità del conteggio su piastra | non applicabile |
| conteggio al microscopio | tutte le cellule | sopra 2×10⁶ |
| filtro fluorescente | tutte le cellule, su volume concentrato | sopra 2×10³ |
| torbidità | biomassa complessiva | sopra 10⁷ |
| grande anomalia del conteggio su piastra | divario fra microscopio e piastra nei campioni naturali | fino a 2 500 volte |

L'ultima riga porta il valore misurato nell'acqua della galleria, dove il microscopio conta 2,8×10⁵ cellule per millilitro e la piastra 1,1×10².

## I parametri dei modelli {#parametri}

| Termine | Definizione | Valore |
|---|---|---|
| capacità portante | popolazione massima sostenibile | 1,0×10⁹ per millilitro |
| crescita logistica | modello con limite proporzionale al margine disponibile | usato per i cicli discontinui |
| punto di flesso | popolazione a metà della capacità | 5,0×10⁸ |
| equazione di Monod | dipendenza del tasso dalla concentrazione del nutrimento | usata per la modalità continua |
| tasso massimo di crescita | valore a nutrimento abbondante | 0,42 all'ora |
| costante di semisaturazione | concentrazione che dà metà del tasso massimo | 3,1 milligrammi per litro |
| rendimento di crescita | biomassa per unità di nutrimento consumato | 0,41 |

La sesta riga è la grandezza che distingue un organismo adattato alla scarsità, e nella galleria di {{pianeta}} il valore scende sotto 0,05 milligrammi per litro.

::: figura libro-monod
{"w":760,"h":280,"items":[{"t":"axes","o":[70,250],"x":[660,"nutrimento S, mg/L"],"y":[215,"tasso di crescita μ, 1/h"],"sx":16,"sy":250,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"],[30,"30"]],"yt":[[0,"0"],[0.2,"0,2"],[0.4,"0,4"],[0.6,"0,6"],[0.8,"0,8"]]},{"t":"line","p":[70,50.0,550,50.0],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[550,42.0],"s":"μ massimo = 0,8","c":"muted","size":10,"a":"end"},{"t":"plot","o":[70,250],"sx":16,"sy":250,"pts":[[0.0,0.0],[0.1,0.0380952],[0.2,0.0727273],[0.3,0.1043478],[0.4,0.1333333],[0.5,0.16],[0.6,0.1846154],[0.7,0.2074074],[0.8,0.2285714],[0.9,0.2482759],[1.0,0.2666667],[1.1,0.283871],[1.2,0.3],[1.3,0.3151515],[1.4,0.3294118],[1.5,0.3428571],[1.6,0.3555556],[1.7,0.3675676],[1.8,0.3789474],[1.9,0.3897436],[2.0,0.4],[2.1,0.4097561],[2.2,0.4190476],[2.3,0.427907],[2.4,0.4363636],[2.5,0.4444444],[2.6,0.4521739],[2.7,0.4595745],[2.8,0.4666667],[2.9,0.4734694],[3.0,0.48],[3.1,0.4862745],[3.2,0.4923077],[3.3,0.4981132],[3.4,0.5037037],[3.5,0.5090909],[3.6,0.5142857],[3.7,0.5192982],[3.8,0.5241379],[3.9,0.5288136],[4.0,0.5333333],[4.1,0.5377049],[4.2,0.5419355],[4.3,0.5460317],[4.4,0.55],[4.5,0.5538462],[4.6,0.5575758],[4.7,0.561194],[4.8,0.5647059],[4.9,0.5681159],[5.0,0.5714286],[5.1,0.5746479],[5.2,0.5777778],[5.3,0.5808219],[5.4,0.5837838],[5.5,0.5866667],[5.6,0.5894737],[5.7,0.5922078],[5.8,0.5948718],[5.9,0.5974684],[6.0,0.6],[6.1,0.6024691],[6.2,0.604878],[6.3,0.6072289],[6.4,0.6095238],[6.5,0.6117647],[6.6,0.6139535],[6.7,0.616092],[6.8,0.6181818],[6.9,0.6202247],[7.0,0.6222222],[7.1,0.6241758],[7.2,0.626087],[7.3,0.627957],[7.4,0.6297872],[7.5,0.6315789],[7.6,0.6333333],[7.7,0.6350515],[7.8,0.6367347],[7.9,0.6383838],[8.0,0.64],[8.1,0.6415842],[8.2,0.6431373],[8.3,0.6446602],[8.4,0.6461538],[8.5,0.647619],[8.6,0.6490566],[8.7,0.6504673],[8.8,0.6518519],[8.9,0.653211],[9.0,0.6545455],[9.1,0.6558559],[9.2,0.6571429],[9.3,0.6584071],[9.4,0.6596491],[9.5,0.6608696],[9.6,0.662069],[9.7,0.6632479],[9.8,0.6644068],[9.9,0.6655462],[10.0,0.6666667],[10.1,0.6677686],[10.2,0.6688525],[10.3,0.6699187],[10.4,0.6709677],[10.5,0.672],[10.6,0.6730159],[10.7,0.6740157],[10.8,0.675],[10.9,0.675969],[11.0,0.6769231],[11.1,0.6778626],[11.2,0.6787879],[11.3,0.6796992],[11.4,0.680597],[11.5,0.6814815],[11.6,0.6823529],[11.7,0.6832117],[11.8,0.684058],[11.9,0.6848921],[12.0,0.6857143],[12.1,0.6865248],[12.2,0.6873239],[12.3,0.6881119],[12.4,0.6888889],[12.5,0.6896552],[12.6,0.690411],[12.7,0.6911565],[12.8,0.6918919],[12.9,0.6926174],[13.0,0.6933333],[13.1,0.6940397],[13.2,0.6947368],[13.3,0.6954248],[13.4,0.6961039],[13.5,0.6967742],[13.6,0.6974359],[13.7,0.6980892],[13.8,0.6987342],[13.9,0.6993711],[14.0,0.7],[14.1,0.7006211],[14.2,0.7012346],[14.3,0.7018405],[14.4,0.702439],[14.5,0.7030303],[14.6,0.7036145],[14.7,0.7041916],[14.8,0.7047619],[14.9,0.7053254],[15.0,0.7058824],[15.1,0.7064327],[15.2,0.7069767],[15.3,0.7075145],[15.4,0.708046],[15.5,0.7085714],[15.6,0.7090909],[15.7,0.7096045],[15.8,0.7101124],[15.9,0.7106145],[16.0,0.7111111],[16.1,0.7116022],[16.2,0.7120879],[16.3,0.7125683],[16.4,0.7130435],[16.5,0.7135135],[16.6,0.7139785],[16.7,0.7144385],[16.8,0.7148936],[16.9,0.7153439],[17.0,0.7157895],[17.1,0.7162304],[17.2,0.7166667],[17.3,0.7170984],[17.4,0.7175258],[17.5,0.7179487],[17.6,0.7183673],[17.7,0.7187817],[17.8,0.7191919],[17.9,0.719598],[18.0,0.72],[18.1,0.720398],[18.2,0.7207921],[18.3,0.7211823],[18.4,0.7215686],[18.5,0.7219512],[18.6,0.7223301],[18.7,0.7227053],[18.8,0.7230769],[18.9,0.723445],[19.0,0.7238095],[19.1,0.7241706],[19.2,0.7245283],[19.3,0.7248826],[19.4,0.7252336],[19.5,0.7255814],[19.6,0.7259259],[19.7,0.7262673],[19.8,0.7266055],[19.9,0.7269406],[20.0,0.7272727],[20.1,0.7276018],[20.2,0.7279279],[20.3,0.7282511],[20.4,0.7285714],[20.5,0.7288889],[20.6,0.7292035],[20.7,0.7295154],[20.8,0.7298246],[20.9,0.730131],[21.0,0.7304348],[21.1,0.7307359],[21.2,0.7310345],[21.3,0.7313305],[21.4,0.7316239],[21.5,0.7319149],[21.6,0.7322034],[21.7,0.7324895],[21.8,0.7327731],[21.9,0.7330544],[22.0,0.7333333],[22.1,0.73361],[22.2,0.7338843],[22.3,0.7341564],[22.4,0.7344262],[22.5,0.7346939],[22.6,0.7349593],[22.7,0.7352227],[22.8,0.7354839],[22.9,0.735743],[23.0,0.736],[23.1,0.736255],[23.2,0.7365079],[23.3,0.7367589],[23.4,0.7370079],[23.5,0.7372549],[23.6,0.7375],[23.7,0.7377432],[23.8,0.7379845],[23.9,0.7382239],[24.0,0.7384615],[24.1,0.7386973],[24.2,0.7389313],[24.3,0.7391635],[24.4,0.7393939],[24.5,0.7396226],[24.6,0.7398496],[24.7,0.7400749],[24.8,0.7402985],[24.9,0.7405204],[25.0,0.7407407],[25.1,0.7409594],[25.2,0.7411765],[25.3,0.7413919],[25.4,0.7416058],[25.5,0.7418182],[25.6,0.742029],[25.7,0.7422383],[25.8,0.742446],[25.9,0.7426523],[26.0,0.7428571],[26.1,0.7430605],[26.2,0.7432624],[26.3,0.7434629],[26.4,0.743662],[26.5,0.7438596],[26.6,0.7440559],[26.7,0.7442509],[26.8,0.7444444],[26.9,0.7446367],[27.0,0.7448276],[27.1,0.7450172],[27.2,0.7452055],[27.3,0.7453925],[27.4,0.7455782],[27.5,0.7457627],[27.6,0.7459459],[27.7,0.7461279],[27.8,0.7463087],[27.9,0.7464883],[28.0,0.7466667],[28.1,0.7468439],[28.2,0.7470199],[28.3,0.7471947],[28.4,0.7473684],[28.5,0.747541],[28.6,0.7477124],[28.7,0.7478827],[28.8,0.7480519],[28.9,0.7482201],[29.0,0.7483871],[29.1,0.7485531],[29.2,0.7487179],[29.3,0.7488818],[29.4,0.7490446],[29.5,0.7492063],[29.6,0.7493671],[29.7,0.7495268],[29.8,0.7496855],[29.9,0.7498433],[30.0,0.75]],"c":"force2","w":2.8},{"t":"line","p":[102,250,102,150.0],"c":"ax","w":1,"dash":true},{"t":"line","p":[70,150.0,102,150.0],"c":"ax","w":1,"dash":true},{"t":"circle","p":[102,150.0,5],"c":"force2"},{"t":"text","p":[112,168.0],"s":"S = Ks: metà del massimo","c":"ax","size":11,"a":"start"}]}
---
Equazione di Monod con $\mu_\text{max}=0{,}8$ all'ora e $K_s=2$ mg/L. A basse concentrazioni il tasso cresce quasi in proporzione al nutrimento; ad alte concentrazioni si avvicina al massimo. Per $S=K_s$ il tasso è metà del massimo.
:::

## I termini dell'astrobiologia {#astrobiologia}

| Termine | Definizione | Applicazione locale |
|---|---|---|
| oligotrofo | organismo adattato a nutrimento scarsissimo | popolazione della galleria |
| vita al rallentatore | metabolismo con tempi di raddoppio in anni o secoli | galleria, 16 100 giorni terrestri |
| protezione planetaria | insieme di norme contro la contaminazione | galleria sotto procedura rafforzata |
| regione da proteggere | ambiente dove organismi terrestri potrebbero replicarsi | galleria, in via di accertamento |
| attività dell'acqua | disponibilità di acqua liquida per gli organismi | 0,99 nella galleria |

L'ultima riga porta la grandezza che il programma misura prima di ogni incubazione, perché nessun organismo noto cresce sotto il valore di 0,61.

| Grandezza | Galleria | Deposito del cratere | Superficie |
|---|---|---|---|
| attività dell'acqua | 0,99 | sotto 0,60 | non misurabile |
| temperatura | 18 gradi | meno 48 | escursione ampia |
| crescita possibile | sì | no | no |

L'ultima riga riassume la classificazione degli ambienti di {{pianeta}}, e il registro delle colture la aggiorna a ogni campagna di campionamento.

## Le unità e i loro significati {#unita}

| Unità | Che cosa esprime | Dove compare |
|---|---|---|
| cellule per millilitro | concentrazione di cellule | conteggi al microscopio |
| unità formanti colonia per millilitro | concentrazione di cellule vitali | conteggi su piastra |
| milligrammi di cellule per litro | biomassa | bilanci di rendimento |
| inverso dell'ora | tasso specifico di crescita | tutte le curve |
| milligrammi per litro | concentrazione di substrato | equazione di Monod |

La seconda riga differisce dalla prima per una proprietà invece che per un fattore di conversione, e il registro delle colture richiede di non convertire l'una nell'altra.

| Conversione | Lecita |
|---|---|
| da cellule per millilitro a biomassa, con massa cellulare nota | sì, approssimata |
| da unità formanti colonia a cellule totali | no |
| da torbidità a biomassa, con taratura | sì |
| da torbidità a cellule vitali | no |

Le due righe negative hanno la stessa causa: cambiano la grandezza misurata invece dell'unità, e il rapporto fra le due dipende dallo stato della popolazione.

## Gli strumenti citati {#strumenti}

| Strumento | Grandezza misurata | Incertezza |
|---|---|---|
| contatore di colonie | unità formanti colonia | 10 per cento |
| camera di conteggio | cellule per millilitro | 12 |
| filtro fluorescente con microscopio | cellule per millilitro | 15 |
| fotometro per torbidità | assorbanza | 3 |
| analizzatore di carbonio organico | milligrammi per litro | 6 |
| igrometro a specchio | attività dell'acqua | 0,01 in valore assoluto |

La quarta riga ha l'incertezza minore e la grandezza meno interpretabile, perché l'assorbanza richiede una taratura per diventare biomassa e non diventa mai un numero di cellule.

| Grandezza derivata | Strumenti necessari | Incertezza risultante |
|---|---|---|
| tasso specifico di crescita | fotometro e cronometro | 5 per cento |
| capacità portante | fotometro tarato | 8 |
| rendimento di crescita | fotometro e analizzatore di carbonio | 10 |
| frazione vitale | contatore e filtro | 18 |

L'ultima riga porta l'incertezza più ampia, perché nasce dal rapporto fra due misure indipendenti e ne somma gli errori in quadratura.

## Domande {#esercizi}

::: esercizio Generazione e raddoppio [base]
Perché tempo di generazione e tempo di raddoppio coincidono in fase esponenziale?
>>> soluzione
Perché ogni cellula si divide in due: se tutte le cellule hanno lo stesso tempo di generazione, la popolazione raddoppia nello stesso intervallo in cui ciascuna cellula si divide una volta.
:::

::: esercizio I due modelli [medio]
Perché il programma usa il modello logistico per i cicli discontinui e l'equazione di Monod per la modalità continua?
>>> soluzione
Perché rispondono a domande diverse: il logistico descrive come una popolazione si avvicina alla capacità portante in un volume chiuso, mentre Monod lega il tasso di crescita alla concentrazione del nutrimento, che nella modalità continua resta fissa a un valore di equilibrio.
:::

::: esercizio L'attività dell'acqua [avanzato]
Perché l'attività dell'acqua è un criterio migliore della temperatura?
>>> soluzione
Perché descrive direttamente la condizione necessaria alla crescita. Un ambiente freddo resta abitabile se contiene film di soluzione salina liquida, come il permafrost terrestre, dove si osservano divisioni cellulari fino a meno venti gradi. Un ambiente a temperatura favorevole è invece inabitabile se l'acqua è legata o congelata, perché il nutrimento non diffonde. Nel deposito del cratere di {{pianeta}} l'attività dell'acqua resta sotto 0,60, inferiore alla soglia di 0,61 richiesta da ogni organismo noto, e questo esclude la crescita quale che sia la temperatura.
:::
