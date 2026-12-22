---
id: m09
titolo: Perché gli ibridi si allargano oltre novanta gradi
sottotitolo: La dimostrazione della relazione di Coulson fra l'angolo di due orbitali ibridi e il loro carattere s, con le conseguenze per l'acqua, per gli idruri pesanti e per l'anello teso del ciclopropano
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: orbitali ibridi; carattere s e relazione di Coulson; angolo del tetraedro; limiti del modello VSEPR; coppie solitarie e angoli di legame
fonti: C. A. Coulson, Valence, 2ª edizione, Oxford University Press, 1961, capitolo 8; C. A. Coulson, W. E. Moffitt, The properties of certain strained hydrocarbons, Philosophical Magazine 40 (1949) 1-35; H. A. Bent, An appraisal of valence-bond structures and hybridization in compounds of the first-row elements, Chemical Reviews 61 (1961) 275-311; Libro della galassia, capitolo «Geometria molecolare e VSEPR», riquadro «Il carattere s di un ibrido»
---
## Il problema {#problema}

In un vecchio prefabbricato abbandonato ai margini della regione vulcanica, che le squadre usano come riparo durante le tempeste di cenere, Lin Yuhan ha scritto su una lavagna rimasta appesa la relazione $\cos\theta = -1/\lambda$, e sotto la domanda che gli studenti più grandi di Tuulikki Saarinen le avevano fatto: da dove viene? Questo modulo ricostruisce la dimostrazione, che richiede soltanto due proprietà degli orbitali atomici e un prodotto scalare.

## Gli ingredienti {#ingredienti}

Servono due fatti. Il primo: gli orbitali $s$ e $p$ di uno stesso atomo sono ortogonali, cioè l'integrale del loro prodotto su tutto lo spazio è nullo, e ciascuno è normalizzato, con integrale del quadrato uguale a uno. Il secondo: un orbitale $p$ può puntare in qualunque direzione. Se $\mathbf{u}$ è un vettore unitario, l'orbitale $p_{\mathbf{u}} = u_x\,p_x + u_y\,p_y + u_z\,p_z$ è un orbitale $p$ diretto lungo $\mathbf{u}$, e l'integrale del prodotto di due orbitali $p$ diretti lungo $\mathbf{u}$ e $\mathbf{v}$ vale $\mathbf{u}\cdot\mathbf{v} = \cos\theta$, dove $\theta$ è l'angolo fra le due direzioni.

## L'ibrido {#ibrido}

Un ibrido diretto lungo $\mathbf{u}$ si scrive

$$h = N\,(s + \sqrt{\lambda}\,p_{\mathbf{u}}) ,$$

dove il numero $\lambda$ misura quanto pesa l'orbitale $p$ rispetto all'orbitale $s$. La normalizzazione richiede che l'integrale di $h^2$ valga uno. Poiché $s$ e $p_{\mathbf{u}}$ sono ortogonali e normalizzati, il doppio prodotto si annulla e resta

$$N^2\,(1 + \lambda) = 1, \qquad N^2 = \frac{1}{1 + \lambda} .$$

Il carattere $s$ dell'ibrido, cioè la frazione della sua densità dovuta all'orbitale $s$, vale quindi $1/(1+\lambda)$, e il carattere $p$ vale $\lambda/(1+\lambda)$.

## L'ortogonalità {#ortogonalita}

Due ibridi dello stesso atomo, destinati a due legami diversi, devono essere ortogonali fra loro, altrimenti descriverebbero in parte la stessa regione e lo stesso elettrone. Prendiamo due ibridi equivalenti, con lo stesso $\lambda$, diretti lungo $\mathbf{u}$ e $\mathbf{v}$:

$$\int h_1 h_2 = N^2 \left(1 + \lambda\,\mathbf{u}\cdot\mathbf{v}\right) = N^2\,(1 + \lambda\cos\theta) = 0 .$$

I prodotti misti fra $s$ e $p$ si annullano per l'ortogonalità; il prodotto delle due $s$ vale uno, quello delle due $p$ vale $\cos\theta$. Ne segue la relazione di Coulson:

$$\cos\theta = -\frac{1}{\lambda} .$$

Se i due ibridi hanno pesi diversi, $\lambda_1$ e $\lambda_2$, lo stesso calcolo dà $\cos\theta = -1/\sqrt{\lambda_1\lambda_2}$.

## Le verifiche {#verifiche}

Per quattro ibridi equivalenti, l'unico orbitale $s$ si divide in parti uguali: ciascuno ha carattere $s$ pari a un quarto, cioè $\lambda = 3$, e $\cos\theta = -1/3$, l'angolo del tetraedro. Per tre ibridi equivalenti, carattere $s$ pari a un terzo, $\lambda = 2$, $\cos\theta = -1/2$, cioè 120 gradi. Per due, $\lambda = 1$ e 180 gradi. La relazione ritrova le tre famiglie di ibridi.

C'è un secondo vincolo, che conviene scrivere: la somma dei caratteri $s$ di tutti gli ibridi di un atomo vale uno, perché l'atomo ha un solo orbitale $s$ da distribuire. Nell'acqua, dove l'angolo di 104,5 gradi dà $\lambda \simeq 4$ e un carattere $s$ del 20 per cento per ciascun ibrido di legame, i due legami usano il 40 per cento dell'orbitale $s$; le due coppie solitarie si dividono il restante 60 per cento.

::: figura libro-ibridi
{"w":660,"h":240,"items":[{"t":"poly","pts":[[110.0,96.0],[109.8,93.9],[109.3,92.1],[108.4,90.5],[107.2,88.9],[105.7,87.5],[103.9,86.2],[101.8,85.0],[99.5,84.0],[96.9,83.1],[94.1,82.3],[91.2,81.8],[88.2,81.3],[85.1,81.1],[82.0,81.0],[78.9,81.1],[75.8,81.3],[72.8,81.8],[69.9,82.3],[67.1,83.1],[64.5,84.0],[62.2,85.0],[60.1,86.2],[58.3,87.5],[56.8,88.9],[55.6,90.5],[54.7,92.1],[54.2,93.9],[54.0,96.0],[54.0,96.0],[54.2,98.1],[54.7,99.9],[55.6,101.5],[56.8,103.1],[58.3,104.5],[60.1,105.8],[62.2,107.0],[64.5,108.0],[67.1,108.9],[69.9,109.7],[72.8,110.2],[75.8,110.7],[78.9,110.9],[82.0,111.0],[85.1,110.9],[88.2,110.7],[91.2,110.2],[94.1,109.7],[96.9,108.9],[99.5,108.0],[101.8,107.0],[103.9,105.8],[105.7,104.5],[107.2,103.1],[108.4,101.5],[109.3,99.9],[109.8,98.1],[110.0,96.0]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[110.0,96.0],[110.2,98.1],[110.7,99.9],[111.6,101.5],[112.8,103.1],[114.3,104.5],[116.1,105.8],[118.2,107.0],[120.5,108.0],[123.1,108.9],[125.9,109.7],[128.8,110.2],[131.8,110.7],[134.9,110.9],[138.0,111.0],[141.1,110.9],[144.2,110.7],[147.2,110.2],[150.1,109.7],[152.9,108.9],[155.5,108.0],[157.8,107.0],[159.9,105.8],[161.7,104.5],[163.2,103.1],[164.4,101.5],[165.3,99.9],[165.8,98.1],[166.0,96.0],[166.0,96.0],[165.8,93.9],[165.3,92.1],[164.4,90.5],[163.2,88.9],[161.7,87.5],[159.9,86.2],[157.8,85.0],[155.5,84.0],[152.9,83.1],[150.1,82.3],[147.2,81.8],[144.2,81.3],[141.1,81.1],[138.0,81.0],[134.9,81.1],[131.8,81.3],[128.8,81.8],[125.9,82.3],[123.1,83.1],[120.5,84.0],[118.2,85.0],[116.1,86.2],[114.3,87.5],[112.8,88.9],[111.6,90.5],[110.7,92.1],[110.2,93.9],[110.0,96.0]],"c":"force2","w":1.8,"close":true},{"t":"circle","p":[110,96,4],"c":"ax"},{"t":"text","p":[110,188],"s":"sp","c":"force2","size":13},{"t":"text","p":[110,206],"s":"due ibridi a 180°","c":"muted","size":11},{"t":"text","p":[110,224],"s":"BeCl₂, CO₂, C₂H₂","c":"ax","size":11},{"t":"poly","pts":[[330.0,96.0],[332.1,95.8],[333.9,95.3],[335.5,94.4],[337.1,93.2],[338.5,91.7],[339.8,89.9],[341.0,87.8],[342.0,85.5],[342.9,82.9],[343.7,80.1],[344.2,77.2],[344.7,74.2],[344.9,71.1],[345.0,68.0],[344.9,64.9],[344.7,61.8],[344.2,58.8],[343.7,55.9],[342.9,53.1],[342.0,50.5],[341.0,48.2],[339.8,46.1],[338.5,44.3],[337.1,42.8],[335.5,41.6],[333.9,40.7],[332.1,40.2],[330.0,40.0],[330.0,40.0],[327.9,40.2],[326.1,40.7],[324.5,41.6],[322.9,42.8],[321.5,44.3],[320.2,46.1],[319.0,48.2],[318.0,50.5],[317.1,53.1],[316.3,55.9],[315.8,58.8],[315.3,61.8],[315.1,64.9],[315.0,68.0],[315.1,71.1],[315.3,74.2],[315.8,77.2],[316.3,80.1],[317.1,82.9],[318.0,85.5],[319.0,87.8],[320.2,89.9],[321.5,91.7],[322.9,93.2],[324.5,94.4],[326.1,95.3],[327.9,95.8],[330.0,96.0]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[330.0,96.0],[328.8,94.3],[327.5,93.0],[325.9,92.0],[324.1,91.3],[322.0,90.8],[319.8,90.6],[317.4,90.6],[314.9,90.9],[312.2,91.4],[309.4,92.1],[306.6,93.0],[303.8,94.2],[301.0,95.5],[298.3,97.0],[295.6,98.7],[293.0,100.4],[290.6,102.3],[288.4,104.2],[286.4,106.3],[284.6,108.3],[283.1,110.4],[281.9,112.5],[281.0,114.5],[280.4,116.5],[280.1,118.4],[280.2,120.3],[280.6,122.1],[281.5,124.0],[281.5,124.0],[282.7,125.7],[284.1,127.0],[285.6,128.0],[287.4,128.7],[289.5,129.2],[291.7,129.4],[294.1,129.4],[296.6,129.1],[299.3,128.6],[302.1,127.9],[304.9,127.0],[307.7,125.8],[310.5,124.5],[313.3,123.0],[315.9,121.3],[318.5,119.6],[320.9,117.7],[323.1,115.8],[325.1,113.7],[326.9,111.7],[328.4,109.6],[329.6,107.5],[330.5,105.5],[331.1,103.5],[331.4,101.6],[331.3,99.7],[330.9,97.9],[330.0,96.0]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[330.0,96.0],[329.1,97.9],[328.7,99.7],[328.6,101.6],[328.9,103.5],[329.5,105.5],[330.4,107.5],[331.6,109.6],[333.1,111.7],[334.9,113.7],[336.9,115.8],[339.1,117.7],[341.5,119.6],[344.1,121.3],[346.7,123.0],[349.5,124.5],[352.3,125.8],[355.1,127.0],[357.9,127.9],[360.7,128.6],[363.4,129.1],[365.9,129.4],[368.3,129.4],[370.5,129.2],[372.6,128.7],[374.4,128.0],[375.9,127.0],[377.3,125.7],[378.5,124.0],[378.5,124.0],[379.4,122.1],[379.8,120.3],[379.9,118.4],[379.6,116.5],[379.0,114.5],[378.1,112.5],[376.9,110.4],[375.4,108.3],[373.6,106.3],[371.6,104.2],[369.4,102.3],[367.0,100.4],[364.4,98.7],[361.7,97.0],[359.0,95.5],[356.2,94.2],[353.4,93.0],[350.6,92.1],[347.8,91.4],[345.1,90.9],[342.6,90.6],[340.2,90.6],[338.0,90.8],[335.9,91.3],[334.1,92.0],[332.5,93.0],[331.2,94.3],[330.0,96.0]],"c":"force2","w":1.8,"close":true},{"t":"circle","p":[330,96,4],"c":"ax"},{"t":"text","p":[330,188],"s":"sp²","c":"force2","size":13},{"t":"text","p":[330,206],"s":"tre ibridi a 120°","c":"muted","size":11},{"t":"text","p":[330,224],"s":"BF₃, C₂H₄","c":"ax","size":11},{"t":"poly","pts":[[550.0,96.0],[552.1,95.8],[553.9,95.3],[555.5,94.4],[557.1,93.2],[558.5,91.7],[559.8,89.9],[561.0,87.8],[562.0,85.5],[562.9,82.9],[563.7,80.1],[564.2,77.2],[564.7,74.2],[564.9,71.1],[565.0,68.0],[564.9,64.9],[564.7,61.8],[564.2,58.8],[563.7,55.9],[562.9,53.1],[562.0,50.5],[561.0,48.2],[559.8,46.1],[558.5,44.3],[557.1,42.8],[555.5,41.6],[553.9,40.7],[552.1,40.2],[550.0,40.0],[550.0,40.0],[547.9,40.2],[546.1,40.7],[544.5,41.6],[542.9,42.8],[541.5,44.3],[540.2,46.1],[539.0,48.2],[538.0,50.5],[537.1,53.1],[536.3,55.9],[535.8,58.8],[535.3,61.8],[535.1,64.9],[535.0,68.0],[535.1,71.1],[535.3,74.2],[535.8,77.2],[536.3,80.1],[537.1,82.9],[538.0,85.5],[539.0,87.8],[540.2,89.9],[541.5,91.7],[542.9,93.2],[544.5,94.4],[546.1,95.3],[547.9,95.8],[550.0,96.0]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[550.0,96.0],[549.1,94.1],[548.0,92.6],[546.6,91.3],[545.0,90.3],[543.1,89.5],[540.9,88.9],[538.6,88.5],[536.0,88.3],[533.3,88.3],[530.4,88.5],[527.5,89.0],[524.5,89.6],[521.5,90.4],[518.6,91.4],[515.6,92.6],[512.8,93.9],[510.1,95.3],[507.6,96.8],[505.3,98.4],[503.2,100.2],[501.3,101.9],[499.7,103.7],[498.5,105.6],[497.5,107.5],[496.9,109.3],[496.7,111.2],[496.8,113.0],[497.3,115.0],[497.3,115.0],[498.2,117.0],[499.3,118.5],[500.7,119.7],[502.4,120.8],[504.3,121.6],[506.4,122.2],[508.8,122.6],[511.3,122.8],[514.1,122.7],[516.9,122.5],[519.8,122.1],[522.8,121.4],[525.8,120.6],[528.8,119.6],[531.7,118.5],[534.5,117.2],[537.2,115.8],[539.7,114.2],[542.1,112.6],[544.2,110.9],[546.0,109.1],[547.6,107.3],[548.9,105.5],[549.8,103.6],[550.4,101.7],[550.7,99.9],[550.5,98.0],[550.0,96.0]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[550.0,96.0],[548.6,97.5],[547.6,99.1],[546.9,100.8],[546.5,102.8],[546.5,104.9],[546.7,107.1],[547.2,109.4],[548.0,111.9],[549.0,114.4],[550.3,116.9],[551.8,119.5],[553.5,122.0],[555.3,124.5],[557.4,126.9],[559.5,129.2],[561.7,131.3],[564.1,133.3],[566.4,135.1],[568.8,136.7],[571.2,138.0],[573.5,139.0],[575.8,139.8],[578.0,140.3],[580.0,140.5],[582.0,140.4],[583.8,139.9],[585.5,139.1],[587.2,137.9],[587.2,137.9],[588.6,136.4],[589.6,134.8],[590.3,133.0],[590.6,131.1],[590.7,129.0],[590.4,126.8],[589.9,124.5],[589.2,122.0],[588.1,119.5],[586.9,117.0],[585.4,114.4],[583.7,111.9],[581.8,109.4],[579.8,107.0],[577.7,104.7],[575.4,102.6],[573.1,100.6],[570.7,98.8],[568.4,97.2],[566.0,95.9],[563.7,94.8],[561.4,94.1],[559.2,93.6],[557.1,93.4],[555.2,93.5],[553.4,94.0],[551.7,94.7],[550.0,96.0]],"c":"force2","w":1.8,"close":true},{"t":"poly","pts":[[550.0,96.0],[549.9,98.1],[550.3,99.9],[551.0,101.7],[552.0,103.3],[553.3,104.9],[555.0,106.4],[556.9,107.8],[559.2,109.1],[561.6,110.3],[564.2,111.3],[567.1,112.2],[570.0,113.0],[573.1,113.6],[576.2,114.0],[579.3,114.3],[582.4,114.4],[585.4,114.3],[588.4,114.0],[591.2,113.6],[593.9,113.0],[596.3,112.2],[598.5,111.3],[600.5,110.2],[602.1,108.9],[603.5,107.5],[604.5,106.0],[605.3,104.2],[605.7,102.2],[605.7,102.2],[605.7,100.1],[605.4,98.3],[604.7,96.5],[603.7,94.8],[602.3,93.3],[600.7,91.8],[598.7,90.4],[596.5,89.1],[594.1,87.9],[591.4,86.9],[588.6,86.0],[585.6,85.2],[582.6,84.6],[579.5,84.2],[576.4,83.9],[573.3,83.8],[570.2,83.9],[567.3,84.2],[564.4,84.6],[561.8,85.2],[559.4,86.0],[557.2,86.9],[555.2,88.0],[553.5,89.3],[552.2,90.7],[551.1,92.2],[550.4,93.9],[550.0,96.0]],"c":"muted","w":1.8,"close":true,"dash":true},{"t":"circle","p":[550,96,4],"c":"ax"},{"t":"text","p":[550,188],"s":"sp³","c":"force2","size":13},{"t":"text","p":[550,206],"s":"quattro ibridi a 109,5°","c":"muted","size":11},{"t":"text","p":[550,224],"s":"CH₄, NH₃, H₂O","c":"ax","size":11}]}
---
Le tre famiglie di orbitali ibridi del carbonio e degli altri elementi del secondo periodo, con gli angoli fra i lobi principali e alcune molecole che le utilizzano. Il lobo tratteggiato dell'ibridazione $sp^3$ si trova dietro il piano del foglio.
:::

## La conseguenza principale {#novanta}

Poiché $\lambda$ è positivo, $\cos\theta$ è sempre negativo, e l'angolo fra due ibridi equivalenti formati da orbitali $s$ e $p$ è sempre maggiore di 90 gradi. Quando il carattere $s$ tende a zero, $\lambda$ cresce senza limite e l'angolo si avvicina a 90 gradi da sopra. È esattamente ciò che si osserva negli idruri del terzo, quarto e quinto periodo, con angoli di 93, 92 e 91 gradi: i legami usano orbitali quasi puramente $p$, e l'angolo si avvicina al limite inferiore che la relazione consente.

## Che cosa dice e che cosa lascia aperto {#portata}

La relazione di Coulson collega due grandezze, l'angolo e il carattere $s$, senza dire quale delle due sia la causa dell'altra. In una molecola reale l'angolo si misura, e il carattere $s$ se ne deduce; oppure si calcola l'energia della molecola per diverse composizioni degli ibridi, e si trova quella più bassa, che fissa insieme l'angolo e il carattere $s$. La relazione vale per ibridi formati soltanto da orbitali $s$ e $p$ dello stesso guscio; non vale per legami piegati, in cui gli ibridi non puntano verso gli atomi legati, né per gli elementi in cui gli orbitali $d$ partecipano ai legami.

## Due coppie diverse {#coppie-diverse}

La dimostrazione dice quanto carattere $s$ resta alle coppie solitarie dell'acqua, ma lascia libera la sua distribuzione fra le due. Il disegno più comune le rappresenta come due orecchie uguali, ciascuna con il 30 per cento di carattere $s$. Le misure suggeriscono una descrizione diversa. Lo spettro fotoelettronico dell'acqua, che misura l'energia necessaria per strappare gli elettroni dai diversi orbitali, mostra due bande distinte attribuite alle coppie solitarie, a circa 12,6 e 14,7 elettronvolt. Una coppia occupa un orbitale $p$ puro, perpendicolare al piano della molecola; l'altra un orbitale ricco di carattere $s$, nel piano, diretto dalla parte opposta agli idrogeni. Le due descrizioni, orecchie uguali oppure coppie diverse, danno la stessa densità elettronica totale, perché sono combinazioni diverse degli stessi orbitali; per l'energia dei singoli elettroni la seconda è quella corretta.

## La regola di Bent {#bent}

Nel 1961 Henry Bent riassunse molti dati con una regola: un atomo dirige più carattere $p$ verso i sostituenti più elettronegativi e conserva più carattere $s$ negli orbitali diretti verso i sostituenti meno elettronegativi o verso le coppie solitarie. Con la relazione di Coulson, più carattere $p$ significa angoli più stretti. La regola spiega perché nel trifluoruro di azoto l'angolo, 102,2 gradi, è minore che nell'ammoniaca, e perché nel fluorometano l'angolo fra i legami con l'idrogeno si allarga oltre quello del tetraedro.

## L'anello teso {#ciclopropano}

La relazione ha una conseguenza sorprendente per il ciclopropano, $\mathrm{C_3H_6}$, una molecola ad anello con tre atomi di carbonio ai vertici di un triangolo equilatero. Gli angoli fra i nuclei di carbonio valgono 60 gradi, molto meno di 90. Nessuna coppia di ibridi $s$ e $p$ può puntare a 60 gradi. Charles Coulson e William Moffitt conclusero nel 1949 che gli ibridi dei legami fra carboni puntano all'esterno del triangolo, formando fra loro un angolo di circa 104 gradi, e che i legami sono piegati come banane: la densità degli elettroni si addensa fuori dalla congiungente dei nuclei. La sovrapposizione degli orbitali è minore che in un legame normale, e l'anello è teso: il ciclopropano libera circa 115 kilojoule per mole di energia in più del previsto quando si apre, e reagisce con una facilità insolita per un idrocarburo saturo.

## Domande {#esercizi}

::: esercizio Il resto per le coppie [avanzato]
Nell'ammoniaca l'angolo vale 106,7 gradi. Calcola il carattere $s$ di ciascun ibrido di legame e quello che resta per la coppia solitaria.
>>> soluzione
$\cos 106{,}7^\circ \simeq -0{,}287$, quindi $\lambda \simeq 3{,}48$ e il carattere $s$ vale circa 22 per cento per ciascuno dei tre legami, 67 per cento in tutto. Alla coppia solitaria resta circa il 33 per cento.
:::

::: esercizio Ibridi diversi [avanzato]
Due ibridi con $\lambda_1 = 2$ e $\lambda_2 = 3$ formano quale angolo, se sono ortogonali?
>>> soluzione
$\cos\theta = -1/\sqrt{6} \approx -0{,}408$, cioè $\theta \approx 114$ gradi.
:::
