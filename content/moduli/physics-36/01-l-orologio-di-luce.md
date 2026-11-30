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

## L'orologio di luce {#orologio}

La seconda conseguenza si vede con l'orologio più semplice che si possa immaginare. Due specchi paralleli, a distanza $D$, rimandano avanti e indietro un impulso di luce; ogni andata e ritorno è un ticchettio. Per chi vede l'orologio fermo, il ticchettio dura $\Delta t_0=2D/c$.

Ora l'orologio viaggia nella cabina della teleferica con velocità $v$, parallela agli specchi. Chi lo guarda dal suolo vede l'impulso percorrere un cammino a zig zag: mentre la luce va da uno specchio all'altro, gli specchi si spostano. In mezzo ticchettio, di durata $\Delta t/2$, la luce percorre l'ipotenusa di un triangolo rettangolo, con un cateto $D$ e l'altro $v\Delta t/2$. Poiché anche per chi sta a terra la luce viaggia a $c$, il teorema di Pitagora dà

$$\left(\frac{c\,\Delta t}{2}\right)^2=D^2+\left(\frac{v\,\Delta t}{2}\right)^2,$$

e risolvendo

$$\Delta t=\frac{\Delta t_0}{\sqrt{1-v^2/c^2}}=\gamma\,\Delta t_0.$$

Il **tempo proprio** $\Delta t_0$ è l'intervallo misurato nel sistema in cui l'orologio è fermo; chi vede l'orologio muoversi misura un intervallo più lungo, di un fattore $\gamma$, il **fattore di Lorentz**. È la **dilatazione dei tempi**. Velio insiste su un punto: il ragionamento vale per qualunque orologio, perché un orologio meccanico chiuso nella stessa cabina deve restare d'accordo con quello di luce, altrimenti il passeggero potrebbe accorgersi del moto confrontandoli, contro il primo postulato. Rallenta il tempo stesso, con tutti i processi che vi si svolgono.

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
