---
id: m03
titolo: L'energia della gravità
sottotitolo: L'energia potenziale e il potenziale gravitazionale, la velocità con cui si lascia il pianeta, il motivo per cui l'aria conserva l'anidride carbonica e perde l'idrogeno, le maree come differenze di attrazione e il principio di equivalenza, discussi all'avamposto sulla cima dell'isola
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: potenziale gravitazionale; energia potenziale gravitazionale; velocità di fuga; maree; principio di equivalenza; campo gravitazionale; variazione del campo con la quota
fonti: Libro della galassia, capitolo «Gravitazione», paragrafi «Potenziale ed energia gravitazionale», «Maree, gradienti gravitazionali e limite di Roche» e «I limiti della gravitazione newtoniana»; D. C. Catling, J. F. Kasting, Atmospheric Evolution on Inhabited and Lifeless Worlds (Cambridge University Press, 2017), sulla fuga delle atmosfere
c-ph: g*R*1000/1e6
c-ve: sqrt(2*g*R*1000)/1000
c-ek: g*R*1000/1e6
c-vc: sqrt(3*8.314*T/0.044)
c-vh: sqrt(3*8.314*T/0.002)
c-ms: (a^3/(year/365.25)^2)
c-h1: 1000^2/(2*g)/1000
c-h2: (1/(1/(R*1000)-1000^2/(2*g*(R*1000)^2))-R*1000)/1000
c-ts: (a^3/(year/365.25)^2)/a^3
---
## Domande dall'avamposto {#avamposto}

L'avamposto sulla cima dell'isola maggiore, sopra {{colonia}}, ospita la piccola rampa da cui Bao Tran lancia i razzi sonda che misurano il vento d'alta quota. I razzi salgono per qualche decina di chilometri e ricadono in mare. Mateus Ribeiro, che aiuta a recuperarli, chiede a Bao quanto dovrebbe andare veloce un razzo per non ricadere più. La risposta richiede di passare dalla forza all'energia, e di trattare la gravità su distanze grandi rispetto al raggio del pianeta, dove la formula $mgh$ smette di valere.

## L'energia potenziale {#energia}

Per spostamenti piccoli vicino alla superficie, il campo è quasi uniforme, e il lavoro necessario per sollevare un corpo di massa $m$ di un'altezza $h$ vale $mgh$. Su distanze grandi il campo diminuisce con il quadrato della distanza dal centro, e il lavoro si calcola sommando i contributi di tanti piccoli tratti, ciascuno con il suo campo. Il risultato è un'energia potenziale

$$ U(r) = -\frac{G M m}{r} , $$

dove $r$ è la distanza dal centro del pianeta. Lo zero è scelto all'infinito, dove l'attrazione si annulla; a ogni distanza finita l'energia potenziale è negativa, perché per portare il corpo all'infinito bisogna fornirgli lavoro. Vicino alla superficie, la differenza di $U$ fra due quote vicine si riduce a $mgh$, come deve: la formula del moto nei campi uniformi è un caso particolare.

L'energia potenziale per unità di massa si chiama potenziale gravitazionale, $\phi = -GM/r$, e si misura in joule per chilogrammo. Alla superficie del pianeta vale $-gR$, circa −{{ph|1}} milioni di joule per chilogrammo.

## La velocità di fuga {#fuga}

Un corpo lanciato verso l'alto rallenta, perché la sua energia cinetica si trasforma in energia potenziale. Se l'energia cinetica iniziale è minore di $GMm/R$, il corpo si ferma a una certa distanza e ricade; se è maggiore, raggiunge l'infinito con una velocità residua. Il confine è la velocità di fuga:

$$ \tfrac12 m v_\text{f}^2 = \frac{G M m}{R} \quad\Longrightarrow\quad v_\text{f} = \sqrt{\frac{2GM}{R}} = \sqrt{2 g R} . $$

Per il pianeta vale circa {{ve|2}} km/s, contro gli 11,2 km/s della Terra. Non dipende dalla massa del corpo né dalla direzione del lancio, purché la traiettoria non incontri il suolo, e trascura la resistenza dell'aria. Per ogni chilogrammo da liberare dal pianeta servono circa {{ek|1}} milioni di joule, poco meno dell'energia chimica che un chilogrammo di cherosene libera bruciando; ma un razzo deve accelerare anche il propellente che non ha ancora bruciato, e per questo i razzi sono fatti di stadi che si staccano via via.

Bao fa notare a Mateus che i razzi sonda dell'avamposto, che salgono fino a 40 km con una velocità iniziale di circa un chilometro al secondo, sono lontanissimi dalla fuga: l'energia cresce con il quadrato della velocità, e per lasciare il pianeta ne servirebbe più di settanta volte tanta.

## Un pozzo da cui uscire {#pozzo}

Bao disegna per Mateus il potenziale del pianeta come un pozzo: una curva che sale dal valore della superficie verso lo zero dell'infinito, ripida vicino al pianeta e sempre più piatta lontano. Ogni corpo sulla superficie sta sul fondo del pozzo, e per uscirne deve risalirne le pareti. La profondità del pozzo, $gR$, misura quanto costa, per chilogrammo, liberarsi dal pianeta: circa {{ek|0}} milioni di joule qui, circa 62 sulla Terra, meno di 3 sulla Luna della Terra. La colonia ha scelto bene il suo pianeta, osserva Bao: lanciare un carico verso lo spazio costa poco più della metà di quanto costerebbe dalla Terra, e una nave può tornare in orbita con meno propellente.

## Perché l'aria resta {#aria}

La velocità di fuga spiega anche la composizione dell'aria. Le molecole di un gas si muovono in tutte le direzioni con velocità tipiche che dipendono dalla temperatura e dalla massa della molecola. A 12 gradi, una molecola di anidride carbonica si muove in media a circa {{vc|0}} m/s, una molecola di idrogeno a circa {{vh|0}} m/s. Le più veloci, negli strati più alti e rarefatti dell'atmosfera, dove gli urti sono rari, possono sfuggire nello spazio. Una regola empirica dice che un pianeta trattiene un gas per miliardi di anni se la sua velocità di fuga supera di circa sei volte la velocità tipica delle molecole di quel gas. Il pianeta, con i suoi 8,5 km/s, trattiene facilmente l'anidride carbonica, l'azoto e il vapore acqueo, e ha perso l'idrogeno libero, come la Terra. Gli strati alti dell'atmosfera sono più caldi della superficie, e la regola va applicata con le loro temperature; per l'idrogeno il risultato resta lo stesso.

## Le maree {#maree}

Sul molo, la sera, Mateus guarda l'acqua dello stretto che sale. Bao gli spiega che la marea dipende dalla differenza dell'attrazione della luna fra un punto e l'altro del pianeta, più che dall'attrazione in sé. La luna attrae il lato del pianeta rivolto verso di lei un poco più del centro, e il centro un poco più del lato opposto. Rispetto al centro, che cade verso la luna con la sua accelerazione media, l'acqua del lato vicino è tirata verso la luna e quella del lato opposto resta indietro: si formano due rigonfiamenti opposti. Per un corpo di massa $M$ a distanza $r$, la differenza di accelerazione fra due punti a distanza $L$ lungo la congiungente vale circa

$$ \Delta g \approx \frac{2 G M L}{r^3} . $$

L'effetto diminuisce con il cubo della distanza, più in fretta dell'attrazione. Sulla Terra, per questo, la Luna produce maree più di due volte più forti di quelle del Sole, che pure la attrae con una forza molto maggiore. Sul pianeta la stella è lontana: dalla durata dell'anno e dalla distanza dalla stella si ricava che la stella ha una massa di circa {{ms|2}} volte quella del Sole, e la sua marea, rispetto a quella del Sole sulla Terra, vale soltanto circa {{ts|2}} volte. Le maree dello stretto sono quasi tutte opera della luna.

## Quando la marea spezza {#roche}

Le maree possono fare più che sollevare l'acqua. Un satellite tenuto insieme soltanto dalla propria gravità, come un ammasso di rocce o un corpo fluido, subisce dal pianeta una marea che tende ad allungarlo; se si avvicina troppo, la differenza di attrazione fra le sue due facce supera la sua autogravità, e il satellite si disgrega. La distanza critica si chiama limite di Roche, dal matematico francese che la calcolò nell'Ottocento, e per un corpo fluido vale circa due volte e mezza il raggio del pianeta, moltiplicato per la radice cubica del rapporto fra la densità del pianeta e quella del satellite. Gli anelli di Saturno stanno dentro il limite di Roche del pianeta, dove la materia non può aggregarsi in una luna. Nel 1992 la cometa Shoemaker-Levy 9, passando vicinissima a Giove, si spezzò in una ventina di frammenti, che due anni dopo precipitarono sul pianeta. Il limite vale per i corpi senza coesione: un sasso o un satellite artificiale, tenuti insieme dalla resistenza del materiale, sopravvivono anche molto più vicino.

## Il principio di equivalenza {#equivalenza}

Mateus chiede perché gli astronauti in orbita fluttuino, se il campo, a qualche centinaio di chilometri, è quasi lo stesso del suolo. Bao gli risponde con il principio da cui partì Einstein. Poiché tutti i corpi cadono con la stessa accelerazione, un laboratorio in caduta libera e tutto ciò che contiene cadono insieme: dentro, nessun esperimento locale rivela il campo, e i corpi sembrano privi di peso. Viceversa, un laboratorio accelerato nello spazio, lontano da ogni pianeta, riproduce al suo interno gli effetti di un campo gravitazionale. Gravità e accelerazione, localmente, sono indistinguibili.

La parola importante è localmente. In un laboratorio grande, due sfere in caduta libera a qualche distanza l'una dall'altra si avvicinano lentamente, perché cadono verso il centro del pianeta lungo direzioni che convergono; una sfera più in basso si allontana da una più in alto, perché è attratta un poco di più. Sono effetti di marea, e nessun cambio di riferimento li elimina: rivelano la presenza vera di una massa che attrae. Nella relatività generale, sono la traccia della curvatura dello spazio-tempo.

## Che cosa portare con sé {#portare}

L'energia potenziale gravitazionale di un corpo vale $-GMm/r$, con lo zero all'infinito; vicino alla superficie si riduce a $mgh$. La velocità di fuga, $\sqrt{2GM/R}$, è quella che basta a portare un corpo all'infinito, e decide anche quali gas un pianeta trattiene. Le maree sono differenze di attrazione fra punti diversi, e diminuiscono con il cubo della distanza. Il principio di equivalenza identifica localmente gravità e accelerazione, e gli effetti di marea ne segnano il limite. Il libro sviluppa questi temi nei paragrafi [«Potenziale ed energia gravitazionale»](unit:physics-12#s-4-5) e [«Maree, gradienti gravitazionali e limite di Roche»](unit:physics-12#s-4-11).

## Domande di controllo {#controllo}

::: esercizio La fuga dalla Luna [base]
Con una massa di $7{,}35 \times 10^{22}$ kg e un raggio di 1737 km, quanto vale la velocità di fuga dalla Luna della Terra?
>>> soluzione
$v = \sqrt{2 \times 6{,}67 \times 10^{-11} \times 7{,}35 \times 10^{22}/1{,}737 \times 10^6} \approx 2{,}4$ km/s.
:::

::: esercizio Il razzo sonda [medio]
Un razzo sonda viene lanciato in verticale a 1,0 km/s dalla superficie del pianeta. Quale quota raggiungerebbe senza aria, usando prima $mgh$ e poi l'energia potenziale esatta?
>>> soluzione
Con $mgh$: $h = v^2/(2g)$, circa {{h1|0}} km. Con l'energia esatta: $1/r = 1/R - v^2/(2GM)$, che dà una quota di circa {{h2|0}} km, un poco più alta, perché il campo diminuisce salendo.
:::

::: esercizio La marea a distanza doppia [medio]
Se la luna fosse due volte più lontana, come cambierebbero la sua attrazione sul pianeta e la marea che solleva?
>>> soluzione
L'attrazione si ridurrebbe a un quarto, la marea a un ottavo.
:::
