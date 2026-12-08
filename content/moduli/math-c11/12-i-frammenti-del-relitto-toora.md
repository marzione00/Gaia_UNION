---
id: m12
titolo: I frammenti del relitto Toora
sottotitolo: Le posizioni di sei frammenti di un corriere precipitato, rilevate su una griglia, danno distanze con Pitagora, il baricentro dei tre pezzi maggiori con la media delle coordinate e con le mediane, l'area del triangolo che li unisce con la formula di Erone e per scomposizione, e il raggio della zona da recintare
tipo: dati
livello: applica
minuti: 35
luogo: sito:relitto
concetti: teorema di Pitagora; mediane e baricentro; formula di Erone; aree dei poligoni; circonferenza e cerchio
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Pitagora e teoremi di Euclide», «Quattro centri, quattro costruzioni» e «Aree: ricondurre a forme conosciute»; le posizioni e le masse dei frammenti sono di fantasia
---
## Il corriere e i suoi pezzi {#relitto}

Il Naufragium Toora è un corriere precipitato trentun anni fa durante la discesa verso {{colonia}}, per un guasto ai motori di frenata. Senza un'atmosfera che lo rallentasse, la discesa dipendeva tutta dai motori, e allo schianto lo scafo si è spezzato in due. Ottorino Pagliarini vuole recuperare i pannelli ancora utilizzabili, e prima di mandare i rover chiede di delimitare la zona dei frammenti, che resta pericolosa per le lamiere taglienti. Ersilia Mancuso affida alla classe il rilievo già fatto dai tecnici e chiede di trarne tutto ciò che si può.

## I dati {#dati}

I tecnici hanno piantato un picchetto accanto alla metà anteriore dello scafo e hanno misurato le posizioni dei frammenti principali su una griglia orientata con l'asse $x$ verso est e l'asse $y$ verso nord, in metri, stimando anche le masse.

| Frammento | $x$ (m) | $y$ (m) | Massa (t) |
|---|---|---|---|
| F1, metà anteriore dello scafo | 0 | 0 | 14 |
| F2, metà posteriore dello scafo | 60 | 25 | 16 |
| F3, blocco motori | 95 | $-10$ | 3 |
| F4, serbatoio | 30 | 70 | 1,5 |
| F5, antenna | $-20$ | 40 | 0,5 |
| F6, pannello di copertura | 75 | 55 | 1 |

Hanno anche misurato con la rotella le distanze fra i tre pezzi maggiori: F1–F2 65,0 m, F2–F3 49,5 m, F1–F3 95,5 m.

## Le distanze dalla griglia {#distanze}

Damiano Casadei controlla le misure della rotella con le coordinate. La distanza fra due punti della griglia è l'ipotenusa di un triangolo rettangolo con cateti uguali alle differenze delle coordinate. Fra F1 e F2 i cateti sono 60 e 25 m, e la distanza $\sqrt{3600+625}=\sqrt{4225}=65$ m. Fra F2 e F3 sono 35 e 35 m, e la distanza $\sqrt{2450}\approx49{,}5$ m. Fra F1 e F3 sono 95 e 10 m, e la distanza $\sqrt{9125}\approx95{,}5$ m. Le misure concordano al decimetro. Il triangolo dei tre pezzi maggiori rispetta la disuguaglianza triangolare con largo margine, $65+49{,}5=114{,}5>95{,}5$, e il lato maggiore, F1–F3, sta di fronte all'angolo in F2, il maggiore del triangolo.

## Il baricentro dei tre pezzi {#baricentro}

Il baricentro di un triangolo è il punto in cui si incontrano le tre mediane, i segmenti che uniscono ogni vertice al punto medio del lato opposto. In coordinate è la media delle coordinate dei vertici:
$$G=\left(\frac{0+60+95}{3},\ \frac{0+25-10}{3}\right)\approx(51{,}7;\ 5{,}0).$$
Damiano verifica con una mediana. Il punto medio del lato F2–F3 è $(77{,}5;\ 7{,}5)$. Il baricentro divide ogni mediana nel rapporto $2:1$ a partire dal vertice: partendo da F1 e percorrendo due terzi del segmento verso $(77{,}5;\ 7{,}5)$ si arriva a $(51{,}7;\ 5{,}0)$, lo stesso punto.

Il baricentro del triangolo è il punto di equilibrio di una lamina triangolare omogenea, e coincide con il punto di equilibrio di tre masse uguali poste nei vertici. I tre frammenti, però, hanno masse diverse. Ersilia mostra che la media delle coordinate pesata con le masse dà il centro di massa dei sei frammenti: con una massa totale di 36 t,
$$\bar x=\frac{14\cdot0+16\cdot60+3\cdot95+1{,}5\cdot30+0{,}5\cdot(-20)+1\cdot75}{36}\approx37{,}6\ \text{m},$$
e analogamente $\bar y\approx15{,}3$ m. Le due metà dello scafo, che da sole fanno 30 t, tirano il punto verso il segmento F1–F2.

## L'area del triangolo, in due modi {#area}

Per stimare la superficie da ripulire, la classe calcola l'area del triangolo dei tre pezzi maggiori. Con la formula di Erone, dai tre lati misurati con la rotella: il semiperimetro è $s=(65{,}0+49{,}5+95{,}5)/2=105{,}0$ m, e
$$K=\sqrt{105{,}0\cdot40{,}0\cdot55{,}5\cdot9{,}5}\approx1488\ \text{m}^2.$$

Damiano calcola l'area anche dalle coordinate, riconducendola a forme note. Il triangolo sta dentro il rettangolo con $x$ fra 0 e 95 e $y$ fra $-10$ e 25, di area $95\cdot35=3325$ m². Fra il triangolo e il rettangolo restano tre triangoli rettangoli: uno con cateti 25 e 60 m, in alto a sinistra, di area 750 m²; uno con cateti 35 e 35 m, in alto a destra, di area 612,5 m²; uno con cateti 10 e 95 m, in basso, di area 475 m². Togliendoli, l'area del triangolo è $3325-1837{,}5=1487{,}5$ m². I due metodi concordano entro un metro quadrato, e la piccola differenza viene dagli arrotondamenti delle distanze.

## La zona da recintare {#zona}

Ottorino vuole una recinzione circolare che contenga tutti i frammenti, con il centro nel baricentro dei tre pezzi maggiori, dove i rover verranno parcheggiati. La classe calcola la distanza di ogni frammento da $G$ con Pitagora: F2 21,7 m, F3 45,9 m, F1 51,9 m, F6 55,2 m, F4 68,5 m, F5 79,8 m. Il frammento più lontano è l'antenna, e con un margine di 10 m il raggio della recinzione è 90 m. L'area recintata vale $\pi\cdot90^2\approx25\,400$ m², più di sedici volte l'area del triangolo: i frammenti leggeri sono volati lontano dalle due metà dello scafo.

Damiano osserva che la circonferenza più piccola che contiene tutti i frammenti avrebbe un altro centro. Il baricentro è una scelta comoda per i rover, e lascia vuote zone ampie a sud-est; una recinzione più stretta richiederebbe di cercare il centro che rende minima la distanza dal frammento più lontano.

## Che cosa i dati non dicono {#limiti}

Damiano vorrebbe ricostruire da quale direzione arrivava il corriere. I tre pezzi maggiori sono allineati circa da ovest a est-sud-est, e i frammenti leggeri stanno sparsi a nord. La disposizione suggerisce un moto verso est, ma per affermarlo mancano dati essenziali, a cominciare dal punto del primo contatto con il suolo, e senza atmosfera i frammenti leggeri sono volati in linea retta in tutte le direzioni dopo l'urto, guidati soltanto dalla velocità che avevano al momento della rottura. Per ricostruire la traiettoria servirebbero il cratere dello schianto e l'orientamento dei solchi nel terreno. Ersilia fa notare che riconoscere quando i dati non bastano è parte del lavoro, quanto il calcolo.

## Che cosa dicono i dati {#bilancio}

Le distanze fra punti di una griglia si calcolano con Pitagora, e controllano le misure fatte a mano. Il baricentro di un triangolo è la media delle coordinate dei vertici, e divide ogni mediana nel rapporto $2:1$; con masse diverse, la media pesata dà il centro di massa. L'area di un triangolo si ottiene dai lati con la formula di Erone, o dalle coordinate sottraendo a un rettangolo i triangoli rettangoli che avanzano, e i due metodi si controllano a vicenda. La zona dei frammenti è molto più ampia del triangolo dei pezzi maggiori, e Ottorino manda i rover con una recinzione di 90 metri.

## Domande di controllo {#controllo}

::: esercizio Il baricentro di tre punti [medio]
Calcola il baricentro del triangolo con vertici $(0;0)$, $(6;0)$ e $(0;8)$, e verifica che dista dal vertice $(0;0)$ due terzi della mediana che parte da quel vertice.
>>> soluzione
$G=(2;\ 8/3)$. La mediana da $(0;0)$ va al punto medio $(3;4)$, lunga 5; la distanza di $G$ dall'origine è $\sqrt{4+64/9}=\sqrt{100/9}=10/3$, cioè due terzi di 5.
:::

::: esercizio Erone e i cateti [medio]
Verifica con la formula di Erone l'area del triangolo di lati 6, 8 e 10, e confrontala con il semiprodotto dei cateti.
>>> soluzione
$s=12$, $K=\sqrt{12\cdot6\cdot4\cdot2}=\sqrt{576}=24$, come $6\cdot8/2$.
:::

::: esercizio Un triangolo dalle coordinate [medio]
Calcola l'area del triangolo con vertici F2, F4 e F6 per scomposizione nel rettangolo che lo contiene.
>>> soluzione
F2 $(60;25)$, F4 $(30;70)$, F6 $(75;55)$. Il rettangolo con $x$ fra 30 e 75 e $y$ fra 25 e 70 ha area $45\cdot45=2025$ m², e F2 sta sul lato inferiore, F4 nell'angolo in alto a sinistra, F6 sul lato destro. Restano fuori tre triangoli rettangoli: in basso a sinistra, con cateti 30 e 45 m, area 675 m²; in alto a destra, con cateti 45 e 15 m, area 337,5 m²; in basso a destra, con cateti 15 e 30 m, area 225 m². L'area cercata è $2025-1237{,}5=787{,}5$ m².
:::
