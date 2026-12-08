---
id: m10
titolo: Il navigatore iperbolico del relitto
sottotitolo: Nella cabina di un corriere precipitato resta un ricevitore di radionavigazione che localizza la nave misurando la differenza dei tempi di arrivo di due segnali; ogni misura colloca il ricevitore su un ramo di iperbole, e due misure lo fissano in un punto
tipo: strumento
livello: applica
minuti: 30
luogo: sito:relitto
concetti: iperbole e asintoti; luogo geometrico; distanza fra due punti; classificazione delle coniche; coordinate cartesiane
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Iperbole: differenza di distanze costante» ed «Equazioni di luoghi e appartenenza»; documentazione storica sui sistemi LORAN e Decca
c-ve: vesc
---
## Il relitto e il ricevitore {#relitto}

Il Naufragium Tenri è un corriere della stessa classe di quelli che servono ancora il sistema. È precipitato venticinque anni fa durante la discesa verso {{colonia}}, per un guasto ai motori di frenata; l'aria densa, {{pBar|2}} bar al suolo, ha frenato la caduta, e lo scafo è arrivato a terra spezzato in due ma riconoscibile. Per riportarlo in orbita bisognerebbe superare la velocità di fuga del pianeta, {{ve|1}} km/s, e nessuno lo ha mai tentato.

Ercole Canossa e Fulvio Gherardesca visitano il relitto per recuperare il ricevitore di navigazione, che il museo della colonia vuole esporre. È una scatola con uno schermo su cui compaiono famiglie di curve, e Fulvio le riconosce: sono rami di iperbole. Ercole spiega che il ricevitore usava due coppie di fari radio a terra, e che ogni coppia collocava la nave su una curva.

## La differenza dei tempi {#tempi}

Due trasmettitori, $A$ e $B$, emettono impulsi radio nello stesso istante. Il ricevitore della nave misura quanto tempo passa fra l'arrivo dell'impulso di $A$ e quello di $B$. Le onde radio viaggiano alla velocità della luce, circa 300 000 chilometri al secondo, e un ritardo di un microsecondo corrisponde a 300 metri di strada in più. Se l'impulso di $B$ arriva 40 microsecondi dopo quello di $A$, la nave dista da $B$ 12 chilometri più che da $A$.

Il ricevitore ignora le due distanze e conosce soltanto la loro differenza. L'insieme dei punti la cui distanza da $B$ supera di 12 chilometri la distanza da $A$ è un luogo geometrico: un ramo di iperbole con i fuochi nei due trasmettitori. Ogni ritardo misurato corrisponde a un ramo diverso, e lo schermo del ricevitore ne mostrava una famiglia, con il numero del ritardo accanto a ciascuna curva.

## L'equazione della curva {#equazione}

Ercole mette i due trasmettitori sull'asse $x$, a 40 chilometri l'uno dall'altro, simmetrici rispetto all'origine: $A(20,0)$ e $B(-20,0)$. La distanza fra i fuochi è $2c=40$, quindi $c=20$. La differenza delle distanze è $2a=12$, quindi $a=6$. Il terzo parametro è $b^2=c^2-a^2=400-36=364$. I punti con differenza costante stanno sull'iperbole
$$\frac{x^2}{36}-\frac{y^2}{364}=1,$$
e precisamente sul ramo destro, quello più vicino ad $A$, perché la nave dista meno da $A$ che da $B$. Il vertice del ramo è $(6,0)$: un punto dell'asse che dista 14 chilometri da $A$ e 26 da $B$, con una differenza proprio di 12.

Fulvio controlla un altro punto. Con $x=10$ l'equazione dà $y^2=364\cdot(100/36-1)=364\cdot\tfrac{64}{36}\approx647$, cioè $y\approx25{,}4$. Il punto $(10;25{,}4)$ dista da $A$ circa $\sqrt{100+647}\approx27{,}3$ chilometri e da $B$ circa $\sqrt{900+647}\approx39{,}3$: la differenza è 12, come deve essere.

## Gli asintoti e la precisione {#asintoti}

Lontano dai trasmettitori, i rami dell'iperbole si avvicinano alle rette $y=\pm\tfrac ba\,x$, gli asintoti, con pendenza $\pm\sqrt{364}/6\approx\pm3{,}18$. Una nave lontana, quindi, sta quasi su una retta che esce dal punto medio fra i due trasmettitori: la misura del ritardo le dice in quale direzione si trova, più che a quale distanza. Per questo un solo ritardo non basta.

Il ricevitore usava una seconda coppia di trasmettitori, con un'altra linea di base. La seconda misura colloca la nave su un ramo di un'altra iperbole, e la posizione è l'intersezione dei due rami. Due iperboli possono incontrarsi in più di un punto, e il ricevitore sceglieva quello compatibile con la rotta stimata.

La precisione dipende dall'angolo con cui le due curve si incrociano. Se si tagliano quasi ad angolo retto, un piccolo errore sui ritardi sposta poco l'intersezione; se si tagliano con un angolo piccolo, come due rette quasi parallele, lo stesso errore sposta l'intersezione di molto. È lo stesso fenomeno dei sistemi mal condizionati, visto con le curve.

## Quanto si sposta la curva {#spostamento}

Fulvio vuole un numero per l'effetto dell'angolo. Un errore di un microsecondo sul ritardo cambia la differenza delle distanze di 300 metri, cioè $2a$ di 0,3 chilometri e $a$ di 0,15. Sull'asse, fra i due trasmettitori, il vertice del ramo si sposta di 150 metri: in quella zona le curve della famiglia sono quasi perpendicolari alla linea di base e fitte, e la misura è precisa.

Oltre il trasmettitore $A$, sul prolungamento della linea di base, la situazione cambia. Per ogni punto dell'asse con $x>20$ la differenza delle distanze vale esattamente 40 chilometri, la distanza fra i trasmettitori: con $2a=2c$ l'iperbole degenera nella semiretta che parte da $A$. Basta un ritardo leggermente minore per ottenere un ramo molto stretto. Con $2a=39{,}7$ chilometri, cioè un microsecondo in meno, si ha $a=19{,}85$ e $b^2=400-394{,}02\approx5{,}98$; nel punto del ramo con $x=25$ risulta $y^2=5{,}98\cdot(625/394{,}02-1)\approx3{,}50$, quindi $y\approx1{,}87$ chilometri. Lo stesso microsecondo che fra i trasmettitori sposta la curva di 150 metri, qui la sposta di quasi due chilometri.

Fulvio controlla il punto $(25;1{,}87)$: le distanze da $B$ e da $A$ valgono circa $\sqrt{45^2+3{,}50}\approx45{,}04$ e $\sqrt{5^2+3{,}50}\approx5{,}34$ chilometri, con differenza 39,70. Ercole spiega che i navigatori conoscevano bene questo difetto: vicino al prolungamento delle linee di base le carte segnalavano zone in cui la posizione non andava ricavata da quella coppia di trasmettitori.

## Una storia del Novecento {#storia}

La radionavigazione iperbolica fu sviluppata durante la Seconda guerra mondiale. Negli Stati Uniti nacque il sistema LORAN, nel Regno Unito il sistema Decca, usato per guidare le navi nello sbarco in Normandia del 1944. Per mezzo secolo navi e aerei hanno trovato la loro posizione su carte nautiche stampate con famiglie di iperboli. I satelliti di navigazione li hanno poi sostituiti con un principio diverso: invece della differenza dei tempi da due trasmettitori, il ricevitore misura i tempi da molti satelliti, e la posizione è l'intersezione di sfere invece che di iperboli. Negli Stati Uniti le stazioni dell'ultimo sistema LORAN sono state spente nel 2010.

Ercole aggiunge un dettaglio legato al pianeta. Nell'aria densa della colonia le onde radio viaggiano un poco più lente che nel vuoto, di circa un millesimo e mezzo; su 12 chilometri l'errore è di una ventina di metri, trascurabile per una nave e rilevante per un rilievo topografico. Il ricevitore del relitto conteneva una correzione per questo effetto.

## Che cosa resta {#bilancio}

Un ricevitore che misura la differenza dei tempi di arrivo di due segnali conosce la differenza delle distanze da due punti, e quindi si trova su un ramo di iperbole con i fuochi nei trasmettitori. I parametri dell'iperbole si ricavano dalla distanza fra i trasmettitori e dalla differenza misurata; gli asintoti mostrano che lontano dai fuochi la misura dà soprattutto una direzione. Due coppie di trasmettitori danno due rami, e la posizione è la loro intersezione, tanto più precisa quanto più le curve si tagliano ad angolo retto. Il ricevitore del relitto, ripulito, è oggi esposto nella sala centrale, con lo schermo acceso su una famiglia di iperboli.

## Domande di controllo {#controllo}

::: esercizio Un altro ritardo [medio]
Con gli stessi trasmettitori, a 40 chilometri di distanza, il ricevitore misura un ritardo di 100 microsecondi. Quanto vale la differenza delle distanze? Scrivi l'equazione dell'iperbole.
>>> soluzione
La differenza è $100\cdot0{,}3=30$ km, quindi $a=15$. Con $c=20$, $b^2=400-225=175$, e l'iperbole è $x^2/225-y^2/175=1$.
:::

::: esercizio Un ritardo impossibile [medio]
Perché un ritardo di 150 microsecondi, con trasmettitori a 40 chilometri, indica un errore di misura?
>>> soluzione
La differenza delle distanze sarebbe 45 km, maggiore della distanza fra i trasmettitori. Per la disuguaglianza triangolare, la differenza delle distanze di un punto da due fuochi è al più uguale alla distanza fra i fuochi, quindi nessun punto del piano la realizza.
:::

::: esercizio Ritardo nullo [medio]
Che cosa descrive il luogo dei punti con ritardo nullo? È ancora un'iperbole?
>>> soluzione
Con ritardo nullo i punti sono equidistanti dai due trasmettitori: il luogo è l'asse del segmento $AB$, la retta $x=0$. È il caso limite della famiglia, con $a=0$, e in quel caso la curva degenera in una retta.
:::

::: esercizio Un microsecondo in più [medio]
Sull'asse fra i due trasmettitori, di quanto si sposta il vertice del ramo se il ritardo passa da 40 a 41 microsecondi?
>>> soluzione
La differenza delle distanze passa da 12 a 12,3 chilometri, e $a$ da 6 a 6,15. Il vertice passa da $(6,0)$ a $(6{,}15;0)$: si sposta di 150 metri verso $A$, perché una differenza maggiore indica un punto più vicino ad $A$.
:::
