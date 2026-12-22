---
id: m01
titolo: L'orologio di luce
sottotitolo: Capitolo di scuola nella colonia fra gli alberi, dove una cabina della teleferica e un orologio fatto di due specchi bastano per capire i due postulati di Einstein, perché due lampi simultanei per un passeggero non lo sono per chi sta a terra e di quanto rallenta il tempo di chi si muove
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: postulati della relatività; relatività della simultaneità; dilatazione dei tempi
fonti: Libro della galassia, capitolo «Relatività ristretta», paragrafi «Prima di cominciare», «I postulati di Einstein», «La relatività della simultaneità» e «La dilatazione dei tempi»
c-vo: 2*pi*a*1.496e11/(year*86400)/1000
c-dg: (vo*1000/299792458)^2/2
c-dg9: dg*1e9
c-lag: dg*year*86400
c-vrot: 2*pi*R*1000/(dayH*3600)
c-drot: (vrot/299792458)^2/2*86400*1e9
---
## Una domanda sotto le eclissi {#domanda}

Nella scuola di {{colonia}}, una sala rotonda costruita attorno al tronco di un grande albero a palma, Velio Gherardini tiene ogni mese una lezione sugli strumenti che cura: gli orologi atomici e i satelliti della rete di navigazione. Questa volta comincia con una domanda di Ivano Calamai, uno degli studenti. Durante l'ultima eclissi, quando una delle due lune ha coperto la stella, Ivano ha calcolato che il pianeta corre attorno alla stella a circa {{vo|1}} chilometri al secondo. Se la luce viaggiasse in un mezzo fermo rispetto alla stella, misurata nel verso del moto del pianeta dovrebbe sembrare più lenta, e misurata nel verso opposto più veloce. Si può misurare la differenza?

Velio risponde che sulla Terra qualcuno ci ha provato, con grande cura, e che il risultato ha cambiato il modo di pensare il tempo.

## Il vento che mancava {#vento}

Alla fine dell'Ottocento la luce era considerata un'onda che si propaga in un mezzo invisibile, l'etere, come il suono nell'aria. La Terra, che corre attorno al Sole a circa 30 chilometri al secondo, avrebbe dovuto sentire un vento d'etere. Nel 1887 Albert Michelson ed Edward Morley lo cercarono con un interferometro montato su una lastra di pietra che galleggiava nel mercurio, così da poterla ruotare dolcemente. Un raggio di luce viaggiava lungo il moto della Terra, l'altro perpendicolarmente; ruotando lo strumento, un vento d'etere avrebbe spostato le frange d'interferenza di circa quattro decimi di frangia. Lo spostamento misurato fu inferiore a un ventesimo, e probabilmente a un quarantesimo.

L'esperimento fu ripetuto in molte varianti, in stagioni diverse, in montagna e in laboratorio, sempre con lo stesso esito. Le versioni moderne confrontano le frequenze di due cavità ottiche perpendicolari montate su una piattaforma che ruota, e hanno escluso differenze della velocità della luce con la direzione più grandi di circa una parte su $10^{17}$. Ivano conclude che sul suo pianeta, che corre a una velocità simile a quella della Terra, il risultato sarebbe lo stesso.

## Due postulati {#postulati}

Nel 1905 Albert Einstein trasformò il risultato in un principio e costruì una teoria su due postulati. Il primo, il **principio di relatività**, afferma che le leggi della fisica hanno la stessa forma in tutti i sistemi di riferimento inerziali, quelli in cui un corpo libero si muove di moto rettilineo uniforme: nessun esperimento chiuso in una cabina che viaggia senza scosse può dire se la cabina è ferma o in moto. Galileo lo aveva già affermato per la meccanica; Einstein lo estese all'elettromagnetismo e alla luce. Il secondo postulato afferma che la **velocità della luce** nel vuoto vale $c=299\,792\,458$ metri al secondo per tutti gli osservatori inerziali, qualunque sia il moto della sorgente e di chi la misura.

Il secondo postulato contraddice l'esperienza quotidiana. Un passeggero che cammina in avanti su un veicolo ha, rispetto al suolo, la somma della sua velocità e di quella del veicolo; un raggio di luce acceso da un veicolo in corsa, invece, viaggia a $c$ sia rispetto al veicolo sia rispetto al suolo. Per conciliare i due postulati, spiega Velio, bisogna rinunciare all'idea che il tempo scorra allo stesso modo per tutti. Da allora la velocità della luce è diventata il fondamento delle misure: dal 1983 il metro è la distanza percorsa dalla luce nel vuoto in $1/299\,792\,458$ di secondo.

## Il lampo nella cabina {#simultaneita}

Per mostrare la prima conseguenza, Velio usa la teleferica che collega le piattaforme alte della colonia. Si immagini una cabina lunga, che viaggia a velocità costante lungo il cavo, con una lampadina esattamente al centro. Quando la lampadina si accende, la luce corre verso le due pareti. Per un passeggero, la cabina è ferma, la luce percorre la stessa distanza nei due versi alla stessa velocità e arriva alle due pareti nello stesso istante. Per chi guarda dal suolo, la luce viaggia ancora a $c$ in entrambi i versi, ma la parete posteriore le va incontro e quella anteriore si allontana: la luce arriva prima alla parete posteriore.

Nessuno dei due osservatori sbaglia. Due eventi lontani che sono simultanei in un sistema di riferimento, in generale, avvengono in istanti diversi in un sistema che si muove rispetto al primo. È la **relatività della simultaneità**. Restano invece uguali per tutti la coincidenza di due eventi nello stesso punto e l'ordine di due eventi che possono influenzarsi, cioè tali che un segnale abbia il tempo di andare dall'uno all'altro.

::: figura libro-simultaneita
{"w":760,"h":260,"items":[{"t":"rect","p":[40,110,300,70],"c":"muted","r":2},{"t":"circle","p":[190,145,7],"c":"force"},{"t":"arrow","p":[190,145,70,145],"c":"force","w":2,"head":8},{"t":"arrow","p":[190,145,310,145],"c":"force","w":2,"head":8},{"t":"text","p":[40,205],"s":"insieme","c":"force4","size":10,"a":"start"},{"t":"text","p":[340,205],"s":"insieme","c":"force2","size":10,"a":"end"},{"t":"text","p":[190,240],"s":"sistema del vagone","c":"ax","size":11},{"t":"rect","p":[410,110,300,70],"c":"muted","r":2},{"t":"circle","p":[560,145,7],"c":"force"},{"t":"arrow","p":[530,95,590,95],"c":"ax","w":1.8,"head":8},{"t":"text","p":[560,86],"s":"v","c":"ax","size":11},{"t":"arrow","p":[560,145,470,145],"c":"force","w":2,"head":8},{"t":"arrow","p":[560,145,660,145],"c":"force","w":2,"head":8},{"t":"line","p":[440,110,440,180],"c":"force4","w":3},{"t":"line","p":[710,110,710,180],"c":"force2","w":3},{"t":"text","p":[440,205],"s":"prima","c":"force4","size":10},{"t":"text","p":[710,205],"s":"dopo","c":"force2","size":10},{"t":"text","p":[560,240],"s":"sistema dei binari","c":"ax","size":11},{"t":"line","p":[410,190,710,190],"c":"ax","w":1.2}]}
---
Un lampo al centro di un vagone in moto. Nel sistema del vagone, a sinistra, la luce raggiunge le due pareti nello stesso istante. Nel sistema dei binari, a destra, la luce viaggia alla stessa velocità in entrambi i versi, ma la parete posteriore le va incontro: i due arrivi avvengono in istanti diversi.
:::

## L'orologio di luce {#orologio}

La seconda conseguenza si vede con l'orologio più semplice che si possa immaginare. Due specchi paralleli, a distanza $D$, rimandano avanti e indietro un impulso di luce; ogni andata e ritorno è un ticchettio. Per chi vede l'orologio fermo, il ticchettio dura $\Delta t_0=2D/c$.

Ora l'orologio viaggia nella cabina della teleferica con velocità $v$, parallela agli specchi. Chi lo guarda dal suolo vede l'impulso percorrere un cammino a zig zag: mentre la luce va da uno specchio all'altro, gli specchi si spostano. In mezzo ticchettio, di durata $\Delta t/2$, la luce percorre l'ipotenusa di un triangolo rettangolo, con un cateto $D$ e l'altro $v\Delta t/2$. Poiché anche per chi sta a terra la luce viaggia a $c$, il teorema di Pitagora dà

$$\left(\frac{c\,\Delta t}{2}\right)^2=D^2+\left(\frac{v\,\Delta t}{2}\right)^2,$$

e risolvendo

$$\Delta t=\frac{\Delta t_0}{\sqrt{1-v^2/c^2}}=\gamma\,\Delta t_0.$$

Il **tempo proprio** $\Delta t_0$ è l'intervallo misurato nel sistema in cui l'orologio è fermo; chi vede l'orologio muoversi misura un intervallo più lungo, di un fattore $\gamma$, il **fattore di Lorentz**. È la **dilatazione dei tempi**. Velio insiste su un punto: il ragionamento vale per qualunque orologio, perché un orologio meccanico chiuso nella stessa cabina deve restare d'accordo con quello di luce, altrimenti il passeggero potrebbe accorgersi del moto confrontandoli, contro il primo postulato. Rallenta il tempo stesso, con tutti i processi che vi si svolgono.

::: figura libro-gamma
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[650,"velocità v/c"],"y":[225,"tempo misurato, μs"],"sx":580,"sy":28,"xt":[[0,"0"],[0.25,"0,25"],[0.5,"0,5"],[0.75,"0,75"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"]]},{"t":"plot","o":[90,250],"sx":580,"sy":28,"pts":[[0.0,1.0],[0.005,1.0000125],[0.01,1.00005],[0.015,1.0001125],[0.02,1.0002001],[0.025,1.0003126],[0.03,1.0004503],[0.035,1.0006131],[0.04,1.000801],[0.045,1.001014],[0.05,1.0012523],[0.055,1.0015159],[0.06,1.0018049],[0.065,1.0021192],[0.07,1.002459],[0.075,1.0028244],[0.08,1.0032154],[0.085,1.0036322],[0.09,1.0040748],[0.095,1.0045433],[0.1,1.0050378],[0.105,1.0055585],[0.11,1.0061055],[0.115,1.0066788],[0.12,1.0072787],[0.125,1.0079053],[0.13,1.0085586],[0.135,1.009239],[0.14,1.0099465],[0.145,1.0106812],[0.15,1.0114435],[0.155,1.0122334],[0.16,1.0130511],[0.165,1.0138969],[0.17,1.0147709],[0.175,1.0156734],[0.18,1.0166046],[0.185,1.0175647],[0.19,1.0185539],[0.195,1.0195725],[0.2,1.0206207],[0.205,1.0216989],[0.21,1.0228072],[0.215,1.023946],[0.22,1.0251155],[0.225,1.026316],[0.23,1.0275479],[0.235,1.0288115],[0.24,1.0301071],[0.245,1.031435],[0.25,1.0327956],[0.255,1.0341892],[0.26,1.0356163],[0.265,1.0370772],[0.27,1.0385722],[0.275,1.0401019],[0.28,1.0416667],[0.285,1.0432669],[0.29,1.044903],[0.295,1.0465755],[0.3,1.0482848],[0.305,1.0500315],[0.31,1.0518161],[0.315,1.053639],[0.32,1.0555008],[0.325,1.0574021],[0.33,1.0593434],[0.335,1.0613254],[0.34,1.0633485],[0.345,1.0654135],[0.35,1.067521],[0.355,1.0696717],[0.36,1.0718662],[0.365,1.0741052],[0.37,1.0763895],[0.375,1.0787198],[0.38,1.0810969],[0.385,1.0835216],[0.39,1.0859946],[0.395,1.088517],[0.4,1.0910895],[0.405,1.093713],[0.41,1.0963884],[0.415,1.0991168],[0.42,1.1018991],[0.425,1.1047364],[0.43,1.1076296],[0.435,1.1105799],[0.44,1.1135885],[0.445,1.1166565],[0.45,1.119785],[0.455,1.1229754],[0.46,1.126229],[0.465,1.129547],[0.47,1.1329308],[0.475,1.136382],[0.48,1.1399019],[0.485,1.1434921],[0.49,1.1471541],[0.495,1.1508897],[0.5,1.1547005],[0.505,1.1585883],[0.51,1.1625549],[0.515,1.1666023],[0.52,1.1707323],[0.525,1.174947],[0.53,1.1792486],[0.535,1.1836392],[0.54,1.1881211],[0.545,1.1926968],[0.55,1.1973687],[0.555,1.2021393],[0.56,1.2070114],[0.565,1.2119877],[0.57,1.2170711],[0.575,1.2222647],[0.58,1.2275715],[0.585,1.232995],[0.59,1.2385385],[0.595,1.2442056],[0.6,1.25],[0.605,1.2559257],[0.61,1.2619866],[0.615,1.2681872],[0.62,1.2745319],[0.625,1.2810252],[0.63,1.2876722],[0.635,1.294478],[0.64,1.301448],[0.645,1.3085878],[0.65,1.3159034],[0.655,1.323401],[0.66,1.3310872],[0.665,1.3389689],[0.67,1.3470533],[0.675,1.3553483],[0.68,1.3638618],[0.685,1.3726025],[0.69,1.3815792],[0.695,1.3908018],[0.7,1.4002801],[0.705,1.410025],[0.71,1.4200477],[0.715,1.4303605],[0.72,1.440976],[0.725,1.451908],[0.73,1.4631709],[0.735,1.4747803],[0.74,1.4867526],[0.745,1.4991055],[0.75,1.5118579],[0.755,1.52503],[0.76,1.5386436],[0.765,1.552722],[0.77,1.5672903],[0.775,1.5823755],[0.78,1.5980069],[0.785,1.614216],[0.79,1.6310371],[0.795,1.6485072],[0.8,1.6666667],[0.805,1.6855595],[0.81,1.7052337],[0.815,1.7257418],[0.82,1.7471414],[0.825,1.7694958],[0.83,1.7928749],[0.835,1.8173559],[0.84,1.8430245],[0.845,1.8699757],[0.85,1.898316],[0.855,1.9281643],[0.86,1.9596545],[0.865,1.9929376],[0.87,2.0281848],[0.875,2.0655911],[0.88,2.1053798],[0.885,2.1478077],[0.89,2.1931723],[0.895,2.24182],[0.9,2.2941573],[0.905,2.3506648],[0.91,2.4119154],[0.915,2.4785983],[0.92,2.5515518],[0.925,2.6318068],[0.93,2.7206478],[0.935,2.8196996],[0.94,2.9310519],[0.945,3.0574464],[0.95,3.2025631],[0.955,3.3714782],[0.96,3.5714286],[0.965,3.8131571],[0.97,4.1134503],[0.975,4.5003516],[0.98,5.0251891],[0.985,5.7952759],[0.99,7.0888121]],"c":"force2","w":2.4},{"t":"text","p":[123.0,214],"s":"tempo proprio 1 μs","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":580,"sy":28,"pts":[[0.0,2.2],[0.005,2.2000275],[0.01,2.20011],[0.015,2.2002475],[0.02,2.2004401],[0.025,2.2006878],[0.03,2.2009907],[0.035,2.2013487],[0.04,2.2017621],[0.045,2.2022309],[0.05,2.2027552],[0.055,2.2033351],[0.06,2.2039707],[0.065,2.2046623],[0.07,2.2054099],[0.075,2.2062137],[0.08,2.207074],[0.085,2.2079908],[0.09,2.2089645],[0.095,2.2099952],[0.1,2.2110832],[0.105,2.2122287],[0.11,2.213432],[0.115,2.2146934],[0.12,2.2160132],[0.125,2.2173916],[0.13,2.218829],[0.135,2.2203258],[0.14,2.2218822],[0.145,2.2234987],[0.15,2.2251756],[0.155,2.2269134],[0.16,2.2287125],[0.165,2.2305732],[0.17,2.2324961],[0.175,2.2344816],[0.18,2.2365301],[0.185,2.2386423],[0.19,2.2408185],[0.195,2.2430595],[0.2,2.2453656],[0.205,2.2477375],[0.21,2.2501758],[0.215,2.2526811],[0.22,2.255254],[0.225,2.2578952],[0.23,2.2606054],[0.235,2.2633853],[0.24,2.2662355],[0.245,2.2691569],[0.25,2.2721502],[0.255,2.2752163],[0.26,2.2783558],[0.265,2.2815697],[0.27,2.2848589],[0.275,2.2882243],[0.28,2.2916667],[0.285,2.2951871],[0.29,2.2987866],[0.295,2.3024661],[0.3,2.3062266],[0.305,2.3100694],[0.31,2.3139954],[0.315,2.3180058],[0.32,2.3221018],[0.325,2.3262847],[0.33,2.3305555],[0.335,2.3349158],[0.34,2.3393668],[0.345,2.3439098],[0.35,2.3485463],[0.355,2.3532777],[0.36,2.3581055],[0.365,2.3630314],[0.37,2.3680568],[0.375,2.3731835],[0.38,2.3784131],[0.385,2.3837474],[0.39,2.3891882],[0.395,2.3947374],[0.4,2.4003968],[0.405,2.4061685],[0.41,2.4120545],[0.415,2.418057],[0.42,2.424178],[0.425,2.43042],[0.43,2.4367851],[0.435,2.4432759],[0.44,2.4498947],[0.445,2.4566442],[0.45,2.463527],[0.455,2.4705459],[0.46,2.4777037],[0.465,2.4850033],[0.47,2.4924478],[0.475,2.5000404],[0.48,2.5077841],[0.485,2.5156826],[0.49,2.5237391],[0.495,2.5319574],[0.5,2.5403412],[0.505,2.5488943],[0.51,2.5576209],[0.515,2.566525],[0.52,2.575611],[0.525,2.5848834],[0.53,2.5943468],[0.535,2.6040062],[0.54,2.6138665],[0.545,2.623933],[0.55,2.6342111],[0.555,2.6447065],[0.56,2.655425],[0.565,2.6663729],[0.57,2.6775564],[0.575,2.6889823],[0.58,2.7006574],[0.585,2.712589],[0.59,2.7247847],[0.595,2.7372523],[0.6,2.75],[0.605,2.7630365],[0.61,2.7763706],[0.615,2.7900119],[0.62,2.8039701],[0.625,2.8182555],[0.63,2.8328789],[0.635,2.8478517],[0.64,2.8631856],[0.645,2.8788932],[0.65,2.8949875],[0.655,2.9114822],[0.66,2.9283918],[0.665,2.9457315],[0.67,2.9635174],[0.675,2.9817662],[0.68,3.000496],[0.685,3.0197254],[0.69,3.0394743],[0.695,3.0597639],[0.7,3.0806162],[0.705,3.1020549],[0.71,3.124105],[0.715,3.1467931],[0.72,3.1701473],[0.725,3.1941976],[0.73,3.2189761],[0.735,3.2445166],[0.74,3.2708557],[0.745,3.2980321],[0.75,3.3260874],[0.755,3.3550661],[0.76,3.385016],[0.765,3.4159885],[0.77,3.4480387],[0.775,3.4812262],[0.78,3.5156152],[0.785,3.5512753],[0.79,3.5882816],[0.795,3.6267158],[0.8,3.6666667],[0.805,3.7082309],[0.81,3.7515142],[0.815,3.796632],[0.82,3.8437111],[0.825,3.8928908],[0.83,3.9443248],[0.835,3.9981831],[0.84,4.0546538],[0.845,4.1139466],[0.85,4.1762952],[0.855,4.2419615],[0.86,4.3112399],[0.865,4.3844627],[0.87,4.4620065],[0.875,4.5443005],[0.88,4.6318356],[0.885,4.725177],[0.89,4.8249791],[0.895,4.932004],[0.9,5.0471461],[0.905,5.1714626],[0.91,5.3062138],[0.915,5.4529163],[0.92,5.613414],[0.925,5.7899749],[0.93,5.9854252],[0.935,6.203339],[0.94,6.4483142],[0.945,6.7263821],[0.95,7.0456388],[0.955,7.4172521]],"c":"force","w":2.4},{"t":"text","p":[123.0,180.4],"s":"muone, 2,2 μs","c":"force","size":10,"a":"start"}]}
---
Intervallo di tempo misurato da un osservatore che vede muoversi un orologio, in funzione della velocità dell'orologio in unità di $c$, per un tempo proprio di $1$ μs e di $2{,}2$ μs, la vita media del muone. Fino a qualche decimo di $c$ l'effetto è piccolo; vicino a $c$ l'intervallo cresce senza limite.
:::

## Quanto vale gamma {#gamma}

A velocità ordinarie l'effetto è minuscolo. Per un aereo a 250 metri al secondo, $\gamma-1$ vale circa $3\times10^{-13}$. Per il pianeta di {{colonia}}, che corre a {{vo|1}} chilometri al secondo, vale circa {{dg9|1}} miliardesimi: un orologio portato con il pianeta, confrontato con uno fermo rispetto alla stella, resterebbe indietro di circa {{lag|2}} secondi in un anno del pianeta. Anche la rotazione del pianeta dà il suo contributo. Un orologio sull'equatore gira con il suolo a circa {{vrot|0}} metri al secondo, e rispetto a uno immobile al centro del pianeta perde circa {{drot|0}} nanosecondi al giorno: una quantità che nessun orologio da polso potrebbe mai rivelare, e che gli orologi atomici della colonia invece misurano. Per un oggetto a metà della velocità della luce $\gamma$ vale circa 1,15, a $0{,}9\,c$ circa 2,3, a $0{,}99\,c$ circa 7,1, e quando la velocità si avvicina a $c$ il fattore cresce senza limite.

## La prova dal cielo {#muoni}

Ivano chiede se qualcuno abbia mai visto il tempo rallentare. Velio risponde che la natura offre ogni minuto una prova. I raggi cosmici che colpiscono l'alta atmosfera producono particelle chiamate **muoni**, parenti pesanti dell'elettrone, che vivono in media 2,2 microsecondi e poi decadono. Anche alla velocità della luce, in 2,2 microsecondi un muone percorrerebbe poco più di 600 metri.

Nel 1963 David Frisch e James Smith misurarono il fenomeno sulla Terra. In cima al Mount Washington, nel New Hampshire, a 1907 metri di quota, contarono in un'ora 568 muoni con velocità vicine a $0{,}99\,c$. Senza dilatazione dei tempi, al livello del mare ne sarebbero dovuti arrivare 27; ne arrivarono 412. Per i muoni in volo il tempo era scorso circa nove volte più lentamente che per gli sperimentatori.

Velio aggiunge che sul loro pianeta la prova è più difficile, perché l'aria è molto più spessa, e che Ofelia Sperandio, all'avamposto di Vapa, conta i muoni che riescono comunque ad arrivare al suolo. Sarà il tema di un altro modulo.

## Riassunto {#riassunto}

Gli esperimenti del tipo di quello di Michelson e Morley mostrano che la velocità della luce è la stessa in tutte le direzioni, qualunque sia il moto del laboratorio. La relatività ristretta poggia su due postulati: le leggi della fisica sono le stesse in tutti i sistemi inerziali, e la velocità della luce nel vuoto vale $c$ per tutti. Ne segue che la simultaneità di eventi lontani dipende dal sistema di riferimento, e che un intervallo di tempo proprio $\Delta t_0$ è misurato come $\gamma\,\Delta t_0$ da chi vede l'orologio in moto, con $\gamma=1/\sqrt{1-v^2/c^2}$. L'effetto è minuscolo alle velocità ordinarie e grande vicino a $c$, come mostrano i muoni dei raggi cosmici.

## Domande di controllo {#controllo}

::: esercizio Il muone a sei decimi [base]
Quanto vale $\gamma$ per un oggetto a $0{,}60\,c$? Quanto dura, misurata da terra, la vita media di 2,2 μs di un muone a quella velocità?
>>> soluzione
$\gamma=1/\sqrt{1-0{,}36}=1/0{,}80=1{,}25$, e la vita media misurata vale $1{,}25\times2{,}2=2{,}75$ μs.
:::

::: esercizio Il pianeta in corsa [medio]
Per velocità piccole $\gamma-1\approx\beta^2/2$. Con la velocità orbitale del pianeta, {{vo|1}} km/s, quanto vale $\gamma-1$, e quanto resta indietro in un anno del pianeta, di {{year|1}} giorni, un orologio che viaggia con il pianeta?
>>> soluzione
$\beta^2/2$ vale circa {{dg9|1}} miliardesimi; moltiplicando per la durata dell'anno in secondi si ottengono circa {{lag|2}} s.
:::

::: esercizio I muoni del Mount Washington [avanzato]
I muoni di Frisch e Smith impiegavano circa 6,4 μs per scendere di 1907 m. Dei 568 contati in cima ne arrivarono 412. Supponendo il decadimento esponenziale con vita media $\gamma\times2{,}2$ μs, quanto valeva $\gamma$?
>>> soluzione
$412/568\approx0{,}725=e^{-6{,}4/(2{,}2\gamma)}$; quindi $6{,}4/(2{,}2\gamma)\approx0{,}32$ e $\gamma\approx9$.
:::
