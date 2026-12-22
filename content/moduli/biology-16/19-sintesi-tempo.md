---
id: m19
titolo: Sintesi del capitolo
sottotitolo: Dagli orologi nucleari ai criteri per riconoscere una traccia di vita
tipo: sintesi
livello: base
minuti: 40
luogo: raro:inselberg
concetti: decadimento radioattivo; tempo di dimezzamento; costante di decadimento; nuclide padre; nuclide figlio; datazione radiometrica; isocrona; sistema chiuso; zircone; scala dei tempi geologici; rapporto isotopico; frazionamento isotopico; delta carbonio tredici; processo abiotico; stromatolite; microfossile; biomarcatore; contaminazione; criterio di biogenicità; contesto geologico
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.6; Libro della galassia, capitolo «Le prime tracce della vita e il tempo geologico», sezione Sintesi
c-gr: g/9.81
c-albp: 100*albedo
---

L'inselberg che emerge dalla pianura a ovest offre il punto da cui si vede l'intera successione del settore, e la sintesi del capitolo viene letta lì alla fine di ogni ciclo.

## Gli orologi {#orologi}

| Grandezza | Relazione |
|---|---|
| legge del decadimento | $P(t)=P_0\mathrm e^{-\lambda t}$ |
| tempo di dimezzamento | $t_{1/2}=\ln 2/\lambda$ |
| età da padre e figlio | $t=(t_{1/2}/\ln 2)\ln(1+D/P)$ |
| pendenza dell'isocrona | $m=\mathrm e^{\lambda t}-1$ |

La terza riga richiede che il figlio iniziale sia assente, e la quarta elimina quella richiesta misurando il rapporto iniziale dall'intercetta.

| Sistema | Tempo di dimezzamento | Intervallo d'uso |
|---|---|---|
| carbonio-14 | 5 730 anni | fino a 50 000 anni |
| uranio-torio | 75 400 anni | fino a 500 000 anni |
| potassio-argon | 1,25 Ga | da 100 000 anni in su |
| uranio-piombo | 0,704 e 4,47 Ga | oltre 1 milione di anni |
| rubidio-stronzio | 49,6 Ga | rocce antiche, con isocrone |

La quarta riga comprende due sistemi nello stesso minerale, e la loro concordanza è il controllo interno più affidabile della geocronologia.

::: figura libro-eta
{"w":740,"h":305,"items":[{"t":"axes","o":[80,270],"x":[640,"rapporto figli/padri D/P"],"y":[250,"età, miliardi di anni"],"sx":230,"sy":30,"xt":[[0,"0"],[0.5,"0,5"],[1,"1"],[1.5,"1,5"],[2,"2"]],"yt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"],[7,"7"]]},{"t":"plot","o":[80,270],"sx":230,"sy":30,"pts":[[0.0,0.0],[0.01,0.0641394],[0.02,0.127647],[0.03,0.1905349],[0.04,0.2528152],[0.05,0.3144995],[0.06,0.3755991],[0.07,0.436125],[0.08,0.4960879],[0.09,0.5554981],[0.1,0.6143657],[0.11,0.6727006],[0.12,0.7305123],[0.13,0.7878101],[0.14,0.8446031],[0.15,0.9009001],[0.16,0.9567096],[0.17,1.0120401],[0.18,1.0668997],[0.19,1.1212963],[0.2,1.1752377],[0.21,1.2287315],[0.22,1.281785],[0.23,1.3344054],[0.24,1.3865997],[0.25,1.4383747],[0.26,1.4897372],[0.27,1.5406937],[0.28,1.5912505],[0.29,1.6414139],[0.3,1.6911899],[0.31,1.7405845],[0.32,1.7896035],[0.33,1.8382525],[0.34,1.886537],[0.35,1.9344626],[0.36,1.9820345],[0.37,2.0292579],[0.38,2.0761378],[0.39,2.1226793],[0.4,2.1688871],[0.41,2.214766],[0.42,2.2603207],[0.43,2.3055557],[0.44,2.3504755],[0.45,2.3950844],[0.46,2.4393867],[0.47,2.4833866],[0.48,2.5270882],[0.49,2.5704955],[0.5,2.6136125],[0.51,2.6564429],[0.52,2.6989907],[0.53,2.7412594],[0.54,2.7832528],[0.55,2.8249744],[0.56,2.8664277],[0.57,2.9076161],[0.58,2.9485429],[0.59,2.9892116],[0.6,3.0296253],[0.61,3.0697872],[0.62,3.1097004],[0.63,3.1493679],[0.64,3.1887929],[0.65,3.2279782],[0.66,3.2669267],[0.67,3.3056413],[0.68,3.3441248],[0.69,3.3823799],[0.7,3.4204092],[0.71,3.4582156],[0.72,3.4958015],[0.73,3.5331695],[0.74,3.5703221],[0.75,3.6072618],[0.76,3.643991],[0.77,3.6805121],[0.78,3.7168275],[0.79,3.7529394],[0.8,3.7888502],[0.81,3.824562],[0.82,3.860077],[0.83,3.8953974],[0.84,3.9305254],[0.85,3.9654629],[0.86,4.0002121],[0.87,4.034775],[0.88,4.0691535],[0.89,4.1033497],[0.9,4.1373654],[0.91,4.1712025],[0.92,4.204863],[0.93,4.2383486],[0.94,4.2716611],[0.95,4.3048024],[0.96,4.3377741],[0.97,4.3705781],[0.98,4.4032159],[0.99,4.4356893],[1.0,4.468],[1.01,4.5001495],[1.02,4.5321394],[1.03,4.5639714],[1.04,4.595647],[1.05,4.6271676],[1.06,4.6585349],[1.07,4.6897503],[1.08,4.7208152],[1.09,4.7517311],[1.1,4.7824995],[1.11,4.8131217],[1.12,4.8435991],[1.13,4.8739331],[1.14,4.904125],[1.15,4.9341762],[1.16,4.9640879],[1.17,4.9938615],[1.18,5.0234981],[1.19,5.0529991],[1.2,5.0823657],[1.21,5.1115992],[1.22,5.1407006],[1.23,5.1696713],[1.24,5.1985123],[1.25,5.2272249],[1.26,5.2558101],[1.27,5.2842692],[1.28,5.3126031],[1.29,5.3408131],[1.3,5.3689001],[1.31,5.3968653],[1.32,5.4247096],[1.33,5.4524342],[1.34,5.4800401],[1.35,5.5075283],[1.36,5.5348997],[1.37,5.5621554],[1.38,5.5892963],[1.39,5.6163234],[1.4,5.6432377],[1.41,5.6700401],[1.42,5.6967315],[1.43,5.7233128],[1.44,5.749785],[1.45,5.7761489],[1.46,5.8024054],[1.47,5.8285553],[1.48,5.8545997],[1.49,5.8805392],[1.5,5.9063747],[1.51,5.9321071],[1.52,5.9577372],[1.53,5.9832658],[1.54,6.0086937],[1.55,6.0340217],[1.56,6.0592505],[1.57,6.084381],[1.58,6.1094139],[1.59,6.13435],[1.6,6.1591899],[1.61,6.1839345],[1.62,6.2085845],[1.63,6.2331406],[1.64,6.2576035],[1.65,6.2819739],[1.66,6.3062525],[1.67,6.33044],[1.68,6.354537],[1.69,6.3785444],[1.7,6.4024626],[1.71,6.4262925],[1.72,6.4500345],[1.73,6.4736894],[1.74,6.4972579],[1.75,6.5207405],[1.76,6.5441378],[1.77,6.5674505],[1.78,6.5906793],[1.79,6.6138246],[1.8,6.6368871],[1.81,6.6598673],[1.82,6.682766],[1.83,6.7055836],[1.84,6.7283207],[1.85,6.7509779],[1.86,6.7735557],[1.87,6.7960547],[1.88,6.8184755],[1.89,6.8408185],[1.9,6.8630844],[1.91,6.8852736],[1.92,6.9073867],[1.93,6.9294242],[1.94,6.9513866],[1.95,6.9732744],[1.96,6.9950882],[1.97,7.0168284],[1.98,7.0384955],[1.99,7.06009],[2.0,7.0816125]],"c":"force2","w":2.6},{"t":"line","p":[310,136.0,80,136.0],"c":"muted","w":1,"dash":true},{"t":"circle","p":[310,136.0,5],"c":"force2"},{"t":"plot","o":[80,270],"sx":230,"sy":30,"pts":[[0.0,0.0],[0.01,0.0101061],[0.02,0.0201127],[0.03,0.0300216],[0.04,0.0398348],[0.05,0.0495541],[0.06,0.0591812],[0.07,0.068718],[0.08,0.078166],[0.09,0.087527],[0.1,0.0968025],[0.11,0.105994],[0.12,0.1151031],[0.13,0.1241312],[0.14,0.1330798],[0.15,0.1419502],[0.16,0.1507439],[0.17,0.159462],[0.18,0.1681059],[0.19,0.1766769],[0.2,0.1851762],[0.21,0.193605],[0.22,0.2019643],[0.23,0.2102555],[0.24,0.2184794],[0.25,0.2266374],[0.26,0.2347303],[0.27,0.2427593],[0.28,0.2507252],[0.29,0.2586292],[0.3,0.2664722],[0.31,0.274255],[0.32,0.2819787],[0.33,0.2896441],[0.34,0.297252],[0.35,0.3048034],[0.36,0.3122991],[0.37,0.3197398],[0.38,0.3271265],[0.39,0.3344598],[0.4,0.3417405],[0.41,0.3489694],[0.42,0.3561472],[0.43,0.3632747],[0.44,0.3703524],[0.45,0.3773812],[0.46,0.3843617],[0.47,0.3912946],[0.48,0.3981804],[0.49,0.4050199],[0.5,0.4118136],[0.51,0.4185622],[0.52,0.4252662],[0.53,0.4319263],[0.54,0.438543],[0.55,0.4451168],[0.56,0.4516484],[0.57,0.4581382],[0.58,0.4645869],[0.59,0.4709948],[0.6,0.4773626],[0.61,0.4836907],[0.62,0.4899796],[0.63,0.4962299],[0.64,0.5024419],[0.65,0.5086161],[0.66,0.514753],[0.67,0.5208531],[0.68,0.5269167],[0.69,0.5329444],[0.7,0.5389365],[0.71,0.5448934],[0.72,0.5508156],[0.73,0.5567035],[0.74,0.5625575],[0.75,0.5683779],[0.76,0.5741651],[0.77,0.5799195],[0.78,0.5856416],[0.79,0.5913315],[0.8,0.5969898],[0.81,0.6026167],[0.82,0.6082127],[0.83,0.6137779],[0.84,0.6193129],[0.85,0.6248178],[0.86,0.630293],[0.87,0.6357389],[0.88,0.6411558],[0.89,0.6465439],[0.9,0.6519036],[0.91,0.6572351],[0.92,0.6625388],[0.93,0.667815],[0.94,0.6730639],[0.95,0.6782858],[0.96,0.683481],[0.97,0.6886497],[0.98,0.6937923],[0.99,0.698909],[1.0,0.704],[1.01,0.7090656],[1.02,0.7141061],[1.03,0.7191217],[1.04,0.7241127],[1.05,0.7290792],[1.06,0.7340216],[1.07,0.7389401],[1.08,0.7438348],[1.09,0.7487061],[1.1,0.7535541],[1.11,0.7583791],[1.12,0.7631812],[1.13,0.7679608],[1.14,0.772718],[1.15,0.777453],[1.16,0.782166],[1.17,0.7868573],[1.18,0.791527],[1.19,0.7961753],[1.2,0.8008025],[1.21,0.8054086],[1.22,0.809994],[1.23,0.8145588],[1.24,0.8191031],[1.25,0.8236272],[1.26,0.8281312],[1.27,0.8326154],[1.28,0.8370798],[1.29,0.8415247],[1.3,0.8459502],[1.31,0.8503566],[1.32,0.8547439],[1.33,0.8591123],[1.34,0.863462],[1.35,0.8677932],[1.36,0.8721059],[1.37,0.8764005],[1.38,0.8806769],[1.39,0.8849355],[1.4,0.8891762],[1.41,0.8933993],[1.42,0.897605],[1.43,0.9017932],[1.44,0.9059643],[1.45,0.9101184],[1.46,0.9142555],[1.47,0.9183758],[1.48,0.9224794],[1.49,0.9265666],[1.5,0.9306374],[1.51,0.9346919],[1.52,0.9387303],[1.53,0.9427527],[1.54,0.9467593],[1.55,0.9507501],[1.56,0.9547252],[1.57,0.9586849],[1.58,0.9626292],[1.59,0.9665583],[1.6,0.9704722],[1.61,0.9743711],[1.62,0.978255],[1.63,0.9821242],[1.64,0.9859787],[1.65,0.9898186],[1.66,0.9936441],[1.67,0.9974552],[1.68,1.001252],[1.69,1.0050347],[1.7,1.0088034],[1.71,1.0125582],[1.72,1.0162991],[1.73,1.0200263],[1.74,1.0237398],[1.75,1.0274399],[1.76,1.0311265],[1.77,1.0347997],[1.78,1.0384598],[1.79,1.0421066],[1.8,1.0457405],[1.81,1.0493614],[1.82,1.0529694],[1.83,1.0565646],[1.84,1.0601472],[1.85,1.0637172],[1.86,1.0672747],[1.87,1.0708197],[1.88,1.0743524],[1.89,1.0778729],[1.9,1.0813812],[1.91,1.0848775],[1.92,1.0883617],[1.93,1.0918341],[1.94,1.0952946],[1.95,1.0987433],[1.96,1.1021804],[1.97,1.1056059],[1.98,1.1090199],[1.99,1.1124224],[2.0,1.1158136]],"c":"force","w":2.6},{"t":"line","p":[310,248.9,80,248.9],"c":"muted","w":1,"dash":true},{"t":"circle","p":[310,248.9,5],"c":"force"},{"t":"line","p":[310,270,310,136.0],"c":"muted","w":1,"dash":true},{"t":"text","p":[318,128.0],"s":"t = 4,47","c":"force2","size":11,"a":"start"},{"t":"text","p":[318,238.9],"s":"t = 0,70","c":"force","size":11,"a":"start"},{"t":"text","p":[534,45.6],"s":"uranio-238","c":"force2","size":12,"a":"end"},{"t":"text","p":[534,224.5],"s":"uranio-235","c":"force","size":12,"a":"end"}]}
---
Età di un campione in funzione del rapporto fra figli e padri, per l'uranio-235 e per l'uranio-238. A parità di rapporto, l'età è proporzionale al tempo di dimezzamento; il punto in cui il rapporto vale $1$ corrisponde a un tempo di dimezzamento.
:::

## Le condizioni {#condizioni}

| Condizione | Verifica |
|---|---|
| sistema chiuso | concordanza fra sistemi, allineamento dell'isocrona |
| figlio iniziale noto | intercetta dell'isocrona |
| evento datato dichiarato | rilevamento geologico |
| campione non alterato | esame in sezione sottile |

La terza riga è la condizione che il quaderno delle età richiama più spesso, perché la sua assenza produce numeri corretti riferiti a eventi sbagliati.

## Le tracce {#tracce}

| Criterio di biogenicità | Domanda |
|---|---|
| contesto | l'ambiente era abitabile |
| sinngenicità | la traccia si è formata con la roccia |
| biogenicità | occorre un organismo per spiegarla |
| riproducibilità | compare in campioni indipendenti |
| esclusione dell'abiotico | nessun processo chimico la produce |

La quinta riga è diventata la più difficile da soddisfare dopo che i modelli di precipitazione hanno riprodotto le morfologie laminate, e per questo il peso si è spostato dalla forma alla materia organica e ai microfossili.

| Firma | Intervallo | Ambiguità |
|---|---|---|
| $\delta^{13}\mathrm C$ della materia organica | da −35 a −20 ‰ | processi idrotermali danno valori simili |
| morfologia laminata | varie forme | riprodotta da modelli chimici |
| microfossili con parete organica | dimensioni cellulari | imitatori minerali, contaminazione |
| biomarcatori | molecole specifiche | mobili, si contaminano |

La terza riga resta la firma più stringente, perché richiede insieme forma, composizione e posizione nella roccia.

## I numeri del capitolo {#numeri}

| Grandezza | Valore |
|---|---|
| età del sistema planetario | 4,55 Ga |
| età più antica misurata su {{pianeta}} | 3,42 Ga |
| isocrona più antica da roccia in posto | 3,12 Ga |
| tracce di vita accettate più antiche, sulla Terra | 3,48 Ga |
| soglia di rilevazione del carbonio organico | 10 ppm |

La quarta riga è il riferimento con cui il programma confronta i propri esiti negativi, e la quinta è il limite che ogni esito negativo porta con sé.

| Grandezza di {{pianeta}} richiamata nel capitolo | Valore |
|---|---|
| gravità alla superficie | {{g|2}} metri al secondo quadrato |
| albedo | {{albp|0}} per cento |
| temperatura media | {{Tc|1}} gradi |
| durata dell'anno | {{year|1}} giorni terrestri |
| età stimata delle terrazze | 4,7×10⁵ anni terrestri |

L'ultima riga è il risultato del modulo della stima, e il suo rapporto con la prima riga della tabella precedente fissa la proporzione che il capitolo vuole fissare: il sistema idrotermale occupa un centomillesimo della storia del pianeta.

## Che cosa resta aperto {#aperto}

| Questione | Stato |
|---|---|
| esistenza di rocce antiche in posto | un solo caso, da estendere |
| età della base delle terrazze | da carotare |
| origine della grafite negli zirconi | attribuita a contaminazione, da riverificare |
| presenza di depositi idrotermali fossili | da cercare nei profili dell'altopiano |

L'ultima riga è la questione che il programma considera più promettente, perché un deposito idrotermale antico offrirebbe l'ambiente in cui, sulla Terra, le tracce più antiche accettate si sono conservate.

Mbeki chiude la lettura con la frase che il quaderno delle età riporta in apertura: una data senza il contesto della roccia da cui proviene è un numero invece di un'età.

## Le nozioni in ordine di dipendenza {#dipendenza}

| Nozione | Presuppone |
|---|---|
| legge del decadimento | indipendenza dei decadimenti |
| età da padre e figlio | legge del decadimento e sistema chiuso |
| isocrona | età da padre e figlio, più minerali coetanei |
| scala assoluta dei tempi | età su rocce collocate stratigraficamente |
| criteri di biogenicità | scala dei tempi e contesto geologico |

L'ultima riga chiude la catena nel punto in cui il capitolo arriva: giudicare una traccia richiede di sapere quando e dove si è formata, quindi la geocronologia precede la ricerca delle tracce invece di affiancarla.

| Livello raggiunto | Che cosa si può affermare |
|---|---|
| fino all'età di un minerale | quando quel cristallo si è formato |
| fino all'età di una roccia in posto | quando quell'unità si è formata |
| fino alla scala stratigrafica | in quale ordine gli eventi si sono succeduti |
| fino ai criteri di biogenicità | se una traccia sia opera di organismi |

La seconda riga è il livello che il programma ha raggiunto in un solo caso, con l'isocrona a 3,12 miliardi di anni, e la terza quello che la spedizione nove ha reso possibile per il settore orientale.

## Le abitudini che il capitolo prescrive {#abitudini}

| Abitudine | Motivo |
|---|---|
| dichiarare l'evento datato | un'età senza evento è un numero |
| usare due sistemi sulle rocce antiche | la concordanza verifica il sistema chiuso |
| esaminare il campione prima di misurarlo | l'alterazione falsa l'età |
| dichiarare la soglia dietro ogni esito negativo | misura quanto è stato cercato |
| dichiarare l'osservazione che smentirebbe | rende la conclusione verificabile |

Le ultime due righe sono nate dalla discussione sulle strutture del fiume caldo e si applicano ormai a tutto il lavoro del programma, incluse le relazioni di sola geocronologia.

## Il filo del capitolo {#filo}

| Passaggio | Contenuto |
|---|---|
| dal nucleo all'orologio | la probabilità di decadimento è costante |
| dall'orologio all'età | il rapporto fra figlio e padre misura il tempo |
| dall'età all'evento | il rilevamento dice che cosa è stato datato |
| dall'evento alla storia | la stratigrafia ordina gli eventi |
| dalla storia alla traccia | i criteri giudicano se sia opera di organismi |

La terza riga è il passaggio che il capitolo tratta come il più fragile, perché dipende dal lavoro sul terreno invece che dalla misura, e gli errori raccolti nel modulo dedicato vi si concentrano tutti.

## Domande {#esercizi}

::: esercizio Che cosa elimina l'isocrona [base]
Quale richiesta della formula diretta l'isocrona elimina?
>>> soluzione
Che il nuclide figlio fosse assente all'inizio: l'intercetta fornisce il rapporto iniziale, misurato invece che assunto.
:::

::: esercizio La firma più stringente [medio]
Perché i microfossili con parete organica sono la firma più stringente?
>>> soluzione
Perché richiedono insieme tre elementi: una forma di dimensioni cellulari, una composizione organica accertata in posto e una posizione nella roccia che ne dimostri la formazione contemporanea, mentre ciascuna delle altre firme può essere imitata da un processo chimico o da una contaminazione.
:::

::: esercizio Il peso spostato [avanzato]
Perché il peso probatorio si è spostato dalla morfologia alla materia organica?
>>> soluzione
Perché i modelli di precipitazione chimica riproducono le morfologie laminate, comprese convessità e ramificazione: una caratteristica ottenibile senza organismi smette di distinguere fra le due origini. Restano invece esclusive della vita la materia organica con la sua firma isotopica e i microfossili con parete organica, che nessun processo di precipitazione produce.
:::
