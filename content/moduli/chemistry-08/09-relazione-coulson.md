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
