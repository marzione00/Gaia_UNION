---
id: m03
titolo: Disequilibrio, falsi positivi e falsi negativi
sottotitolo: Combinazioni di gas, processi che le imitano e biosfere invisibili
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: base
concetti: disequilibrio chimico; energia di Gibbs disponibile; anti-biofirma; falso positivo; falso negativo; dimero; ozono
fonti: quaderno dei bacini di {{colonia}}, modulo del disequilibrio; J. Krissansen-Totton, D. S. Bergsman, D. C. Catling, On detecting biospheres from chemical thermodynamic disequilibrium, Astrobiology, 2016; Libro della galassia, capitolo «Biofirme e falsi positivi», sezioni Il disequilibrio chimico, Falsi positivi e Falsi negativi
c-albp: 100*albedo
c-co2p: 100*co2
---

La seconda base delle analisi ospita il calcolatore termodinamico del programma, e vi si tiene la sessione sul disequilibrio chimico.

## L'idea del disequilibrio {#idea}

Un pianeta abitato modifica la propria atmosfera e la mantiene lontana dall'equilibrio chimico, perché il metabolismo produce in continuo sostanze che reagirebbero fra loro. L'esempio classico è la coesistenza di ossigeno e metano nell'aria terrestre: i due gas reagiscono liberando circa ottocentodiciotto kilojoule per mole di metano, e all'equilibrio con l'ossigeno attuale l'abbondanza del metano sarebbe inferiore a una parte su dieci alla centocinquanta, cioè nell'intera atmosfera non resterebbe una molecola. La Terra ne contiene invece quasi due parti per milione.

$$\mathrm{CH_4}+2\,\mathrm{O_2}\longrightarrow\mathrm{CO_2}+2\,\mathrm{H_2O}$$

La coesistenza indica che qualcosa rinnova i due gas più in fretta di quanto essi reagiscano, e l'idea risale al 1965, quando James Lovelock propose di cercare la vita nella chimica delle atmosfere.

## La misura del disequilibrio {#misura}

Nel 2016 Joshua Krissansen-Totton, David Bergsman e David Catling proposero di quantificare il disequilibrio con una grandezza unica: l'energia di Gibbs disponibile, cioè la differenza fra l'energia di Gibbs dell'atmosfera osservata e quella che avrebbe se tutti i suoi gas reagissero fino all'equilibrio, per mole di atmosfera.

| Corpo | Energia di Gibbs disponibile |
|---|---|
| Terra, sola atmosfera | circa 1,5 joule per mole |
| Marte | circa 136 |
| Terra, atmosfera con l'oceano | circa 2 300 |

Il risultato sorprese in parte: la sola atmosfera terrestre risulta meno in disequilibrio di quella marziana, e il primato terrestre emerge soltanto includendo l'oceano.

Il contributo principale al disequilibrio terrestre viene dall'azoto e dall'ossigeno in presenza di acqua liquida, che all'equilibrio dovrebbero combinarsi in nitrati disciolti: già nel 1923 il chimico Gilbert Lewis osservava che aria e acqua dovrebbero reagire formando acido nitrico, e si augurava che la natura non trovasse mai un catalizzatore per quella reazione. Il contributo della coppia metano e ossigeno risulta invece piccolo in questa misura, perché il metano è poco abbondante: il disequilibrio misurato in energia per mole pesa le quantità oltre alle differenze di energia.

Il disequilibrio di Marte, dovuto al monossido di carbonio e all'ossigeno prodotti dalla fotolisi dell'anidride carbonica, mostra inoltre che la fotochimica produce disequilibri senza vita. La grandezza da sola non distingue perciò un pianeta abitato, e richiede di sapere quali gas lo producano.

::: figura libro-disequilibrio
{"w":760,"h":256,"items":[{"t":"text","p":[286,40],"s":"Terra, atmosfera e oceano","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,29,382.0,14],"c":"force3","r":3},{"t":"text","p":[690.0,40],"s":"2326 J/mol","c":"force3","size":10,"a":"start"},{"t":"text","p":[286,74],"s":"Marte","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,63,308.0,14],"c":"force4","r":3},{"t":"text","p":[616.0,74],"s":"136 J/mol","c":"force4","size":10,"a":"start"},{"t":"text","p":[286,108],"s":"Terra, solo atmosfera","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,97,190.6,14],"c":"force2","r":3},{"t":"text","p":[498.6,108],"s":"1,5 J/mol","c":"force2","size":10,"a":"start"},{"t":"text","p":[286,142],"s":"Venere","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,131,106.7,14],"c":"force","r":3},{"t":"text","p":[414.7,142],"s":"0,06 J/mol","c":"force","size":10,"a":"start"},{"t":"text","p":[286,176],"s":"Giove","c":"ax","size":11,"a":"end"},{"t":"rect","p":[300,165,3,14],"c":"muted","r":3},{"t":"text","p":[311,176],"s":"0,001 J/mol","c":"muted","size":10,"a":"start"},{"t":"line","p":[300,206,720,206],"c":"ax","w":1.2},{"t":"line","p":[300.0,202,300.0,210],"c":"ax","w":1.2},{"t":"text","p":[300.0,224],"s":"10⁻³","c":"muted","size":10},{"t":"line","p":[360.0,202,360.0,210],"c":"ax","w":1.2},{"t":"text","p":[360.0,224],"s":"10⁻²","c":"muted","size":10},{"t":"line","p":[420.0,202,420.0,210],"c":"ax","w":1.2},{"t":"text","p":[420.0,224],"s":"10⁻¹","c":"muted","size":10},{"t":"line","p":[480.0,202,480.0,210],"c":"ax","w":1.2},{"t":"text","p":[480.0,224],"s":"10⁰","c":"muted","size":10},{"t":"line","p":[540.0,202,540.0,210],"c":"ax","w":1.2},{"t":"text","p":[540.0,224],"s":"10¹","c":"muted","size":10},{"t":"line","p":[600.0,202,600.0,210],"c":"ax","w":1.2},{"t":"text","p":[600.0,224],"s":"10²","c":"muted","size":10},{"t":"line","p":[660.0,202,660.0,210],"c":"ax","w":1.2},{"t":"text","p":[660.0,224],"s":"10³","c":"muted","size":10},{"t":"line","p":[720.0,202,720.0,210],"c":"ax","w":1.2},{"t":"text","p":[720.0,224],"s":"10⁴","c":"muted","size":10},{"t":"text","p":[510.0,244],"s":"energia di Gibbs disponibile, J/mol, scala logaritmica","c":"muted","size":11}]}
---
Energia di Gibbs disponibile, in joule per mole di atmosfera e in scala logaritmica, per alcuni corpi del sistema solare, secondo J. Krissansen-Totton, D. S. Bergsman e D. C. Catling (2016). Il disequilibrio della Terra con il suo oceano supera di circa diciassette volte quello di Marte, secondo per grandezza; la sola atmosfera terrestre è meno in disequilibrio di quella marziana.
:::

## Le anti-biofirme {#anti}

Nel 2020 Nicholas Wogan e David Catling hanno proposto di considerare un disequilibrio sfruttabile dai microrganismi come indizio contrario alla vita. Il ragionamento è semplice: se un'atmosfera contiene molto monossido di carbonio e idrogeno, due gas da cui il metabolismo ricava energia con facilità, la loro sopravvivenza suggerisce che nessuno li stia consumando.

| Situazione | Lettura |
|---|---|
| monossido di carbonio e idrogeno abbondanti | nessun consumatore, indizio contrario alla vita |
| monossido di carbonio scarso con metano abbondante | consumo in corso, indizio favorevole |
| disequilibrio fotochimico senza gas commestibili | neutro |

La seconda riga descrive la situazione di {{pianeta}}, dove il monossido di carbonio resta a 0,9 parti per milione malgrado la fotolisi dell'anidride carbonica ne produca in continuo, e il modulo sui dati riporta il bilancio.

## I falsi positivi dell'ossigeno {#falsi}

| Meccanismo | Condizioni | Traccia riconoscibile |
|---|---|---|
| fuga dell'idrogeno dopo un effetto serra incontrollato | pianeti delle nane rosse, fase giovanile luminosa | bande dei dimeri dell'ossigeno |
| fotolisi dell'anidride carbonica | pianeti secchi e freddi | molto monossido di carbonio, poca acqua |
| perdita del vapore acqueo in atmosfere con poco azoto | pianeti con atmosfera sottile | assenza dei dimeri dell'azoto, pressione bassa |

I tre meccanismi condividono la sorgente, cioè la fotolisi di molecole contenenti ossigeno, e la perdita dell'idrogeno nello spazio che impedisce la ricombinazione.

Il primo meccanismo riguarda da vicino i pianeti delle nane rosse, perché queste stelle restano assai luminose per centinaia di milioni di anni dopo la formazione. Un pianeta che in seguito si troverà nella zona abitabile può attraversare una fase con l'oceano evaporato, durante la quale la luce ultravioletta scinde il vapore acqueo e l'idrogeno sfugge: Rodrigo Luger e Rory Barnes stimarono nel 2015 che in questo modo si possono accumulare centinaia o migliaia di bar di ossigeno.

I dimeri forniscono la traccia decisiva. Due molecole di ossigeno che collidono acquistano temporaneamente un momento di dipolo e assorbono, e l'intensità di quell'assorbimento cresce con il quadrato della pressione invece che in proporzione: diventa perciò vistosa soltanto quando l'ossigeno è moltissimo. Un'atmosfera con centinaia di bar di ossigeno mostra i dimeri, una con l'abbondanza terrestre no.

::: figura libro-falsi
{"w":760,"h":305,"items":[{"t":"poly","pts":[[20,40],[250,40],[250,240],[20,240]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[135,62],"s":"perdita d'acqua","c":"force2","size":12},{"t":"text","p":[135,88],"s":"stella giovane molto luminosa","c":"ax","size":10.5},{"t":"text","p":[135,105],"s":"effetto serra incontrollato","c":"ax","size":10.5},{"t":"text","p":[135,122],"s":"fotolisi del vapore acqueo","c":"ax","size":10.5},{"t":"text","p":[135,139],"s":"fuga dell'idrogeno","c":"ax","size":10.5},{"t":"line","p":[40,164,230,164],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[135,182],"s":"tracce","c":"force4","size":10.5},{"t":"text","p":[135,200],"s":"moltissimo O₂: dimeri O₂-O₂","c":"force4","size":10.5},{"t":"text","p":[135,216],"s":"poca acqua","c":"force4","size":10.5},{"t":"poly","pts":[[265,40],[495,40],[495,240],[265,240]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[380,62],"s":"pianeta secco","c":"force2","size":12},{"t":"text","p":[380,88],"s":"fotolisi della CO₂","c":"ax","size":10.5},{"t":"text","p":[380,105],"s":"manca l'acqua che fornisce","c":"ax","size":10.5},{"t":"text","p":[380,122],"s":"i radicali per ricombinare","c":"ax","size":10.5},{"t":"text","p":[380,139],"s":"CO e O₂","c":"ax","size":10.5},{"t":"line","p":[285,164,475,164],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[380,182],"s":"tracce","c":"force4","size":10.5},{"t":"text","p":[380,200],"s":"molto CO","c":"force4","size":10.5},{"t":"text","p":[380,216],"s":"poca acqua","c":"force4","size":10.5},{"t":"poly","pts":[[510,40],[740,40],[740,240],[510,240]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[625,62],"s":"poco azoto","c":"force2","size":12},{"t":"text","p":[625,88],"s":"tropopausa poco fredda","c":"ax","size":10.5},{"t":"text","p":[625,105],"s":"vapore nella stratosfera","c":"ax","size":10.5},{"t":"text","p":[625,122],"s":"fotolisi del vapore","c":"ax","size":10.5},{"t":"text","p":[625,139],"s":"fuga dell'idrogeno","c":"ax","size":10.5},{"t":"line","p":[530,164,720,164],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[625,182],"s":"tracce","c":"force4","size":10.5},{"t":"text","p":[625,200],"s":"assenza dei dimeri N₂-N₂","c":"force4","size":10.5},{"t":"text","p":[625,216],"s":"pressione bassa","c":"force4","size":10.5},{"t":"arrow","p":[380,282,380,248],"c":"force","w":1.6,"head":7},{"t":"text","p":[380,296],"s":"luce ultravioletta della stella","c":"force","size":10.5}]}
---
Tre modi di produrre ossigeno senza vita e le tracce che permettono di riconoscerli. In tutti i casi la sorgente è la luce ultravioletta che spezza molecole contenenti ossigeno, e la perdita di idrogeno nello spazio impedisce la ricombinazione.
:::

## I falsi negativi {#negativi}

| Causa | Esempio |
|---|---|
| biosfera piccola o sepolta | oceani sotto il ghiaccio di Europa ed Encelado |
| gas consumati prima di accumularsi | ossigeno dell'Archeano assorbito dal ferro disciolto |
| nubi che nascondono le bande | spettri piatti dei pianeti con foschie |
| distruzione rapida da parte della stella | gas con tempi di vita brevi attorno a stelle attive |
| metabolismi che non producono gas accumulabili | biosfere senza fotosintesi ossigenica |

L'ultima riga descrive {{pianeta}}, i cui tappeti microbici producono metano e nessun ossigeno, quindi nessun ozono.

La Terra fornisce il caso storico: per oltre un miliardo di anni fu abitata senza ossigeno apprezzabile, e anche dopo la grande ossidazione l'abbondanza restò bassa per un lungo intervallo. Secondo le stime di Christopher Reinhard e collaboratori avrebbe mostrato ossigeno rilevabile da lontano soltanto per una parte della propria storia, e un osservatore che l'avesse studiata nel Proterozoico avrebbe visto forse soltanto una debole traccia di ozono.

Ne segue una regola di interpretazione che il programma adotta: l'assenza di biofirme rende la vita meno probabile soltanto per un pianeta il cui contesto sia ben compreso. Su un pianeta di cui si ignorano la storia della stella, l'inventario dei volatili e la chimica della superficie, l'assenza di segnali non sostiene alcuna conclusione.

## Come si calcola l'energia di Gibbs disponibile {#calcolo}

Il calcolo procede in tre passi e richiede soltanto le abbondanze dei gas e le energie di formazione tabulate. Il primo passo consiste nel determinare lo stato di equilibrio: data la composizione elementare dell'atmosfera, si cerca la combinazione di specie che minimizza l'energia di Gibbs totale, con il vincolo della conservazione degli atomi. Il secondo consiste nel calcolare l'energia di Gibbs dello stato osservato, con le stesse abbondanze misurate. Il terzo consiste nel sottrarre il primo valore dal secondo e dividere per il numero di moli.

| Passo | Operazione | Difficoltà |
|---|---|---|
| 1 | minimizzare l'energia di Gibbs a composizione elementare fissata | richiede un calcolatore |
| 2 | calcolare l'energia dello stato osservato | immediato |
| 3 | sottrarre e normalizzare per mole | immediato |

Il primo passo richiede il calcolo numerico, e il suo esito dipende dall'elenco delle specie considerate, perché includere una specie in più può abbassare il minimo e quindi aumentare il disequilibrio calcolato.

Per {{pianeta}} il calcolo dà un valore modesto. L'atmosfera contiene anidride carbonica al {{co2p|1}} per cento, azoto per il resto, dodici parti per milione di metano e 0,9 di monossido di carbonio, e l'acqua liquida dei bacini copre una frazione minima della superficie. All'equilibrio il metano e il monossido di carbonio dovrebbero ossidarsi, e la quantità di ossidante disponibile è però piccola: il disequilibrio risultante vale circa quattro joule per mole di atmosfera, dello stesso ordine di quello della sola atmosfera terrestre.

| Atmosfera | Energia di Gibbs disponibile | Contributo principale |
|---|---|---|
| Terra, sola atmosfera | circa 1,5 joule per mole | metano con ossigeno |
| {{pianeta}} | circa 4 | metano con anidride carbonica e acqua |
| Marte | circa 136 | monossido di carbonio con ossigeno |
| Terra con l'oceano | circa 2 300 | azoto e ossigeno con acqua liquida |

La seconda riga mostra che un pianeta abitato può avere un disequilibrio assai minore di uno disabitato, perché la grandezza pesa le quantità oltre alle differenze di energia: Marte supera {{pianeta}} di trentaquattro volte senza ospitare alcuna biosfera nota.

## Domande {#esercizi}

::: esercizio La coppia ossigeno e metano [base]
Perché la coesistenza di ossigeno e metano indica un rifornimento continuo?
>>> soluzione
Perché i due gas reagiscono fra loro liberando energia, e all'equilibrio con l'ossigeno terrestre il metano sarebbe presente in quantità inferiore a una molecola nell'intera atmosfera.
:::

::: esercizio Il disequilibrio marziano [medio]
Perché l'atmosfera di Marte risulta più in disequilibrio di quella terrestre?
>>> soluzione
Perché la fotolisi dell'anidride carbonica vi produce monossido di carbonio e ossigeno, che restano separati senza ricombinarsi: il disequilibrio terrestre supera quello marziano soltanto includendo l'oceano, dove azoto e ossigeno dovrebbero formare nitrati.
:::

::: esercizio I dimeri come prova [avanzato]
Perché i dimeri dell'ossigeno distinguono un ossigeno di origine abiotica?
>>> soluzione
Perché il loro assorbimento cresce con il quadrato della pressione parziale invece che in proporzione a essa. Due molecole che collidono acquistano un momento di dipolo temporaneo e assorbono, e la frequenza delle collisioni fra due molecole di ossigeno cresce con il quadrato della loro densità: l'assorbimento diventa quindi vistoso soltanto a pressioni parziali di molte decine di bar. Lo scenario in cui la fuga dell'idrogeno dopo un effetto serra incontrollato accumula centinaia di bar di ossigeno produce perciò bande dei dimeri evidenti, mentre un'atmosfera con l'abbondanza terrestre, cioè circa 0,2 bar di ossigeno, ne resta priva. La presenza dei dimeri costituisce quindi un indizio a favore dell'origine abiotica, e la loro assenza lascia aperte entrambe le possibilità.
:::

## Fonti {#fonti}

Quaderno dei bacini di {{colonia}}, modulo del disequilibrio. J. Krissansen-Totton, D. S. Bergsman, D. C. Catling, On detecting biospheres from chemical thermodynamic disequilibrium, Astrobiology, 2016. Libro della galassia, capitolo «Biofirme e falsi positivi», sezioni Il disequilibrio chimico, Falsi positivi e Falsi negativi.
