---
id: m03
titolo: La gravità sotto i piedi
sottotitolo: Capitolo di campo nell'avamposto di Isver, dove un geofisico ricava la massa del pianeta dalle orbite di una sonda e la sua densità dalla gravità e dal raggio, per capire come la legge di Gauss vale anche per la gravità, perché un guscio sferico non attira i corpi al suo interno, come cambia la gravità scendendo verso il centro, quanto vale la pressione nel cuore del pianeta e quanto durerebbe un viaggio in un tunnel che lo attraversa
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: legge di Gauss per la gravità; gravità all'interno dei pianeti; massa e struttura dei pianeti; flusso di un campo
fonti: Libro della galassia, capitolo «Legge di Gauss: gusci, pianeti e condensatori», paragrafi «La legge di Gauss per la gravità» e «La massa dei pianeti e il loro interno»
c-gm: g*(R*1000)^2/1e14
c-rho: g/(4/3*pi*6.674e-11*R*1000)
c-g2: g/2
c-g4: g/4
c-pc: g/(4/3*pi*6.674e-11*R*1000)*g*R*1000/2/1e9
c-tt: 2*pi*sqrt(R*1000/g)/60
---
## L'avamposto di Isver {#avamposto}

L'avamposto di Isver è una stazione geofisica su un altopiano di roccia antica, a qualche ora di rover da {{colonia}}. Ruggero Bellandi vi tiene i suoi strumenti: sismometri sepolti nella roccia, un gravimetro, e i registri delle orbite della sonda che la prima spedizione lasciò in orbita per anni. Viola Sartirana è venuta a chiedergli come si possa sapere che cosa c'è dentro un pianeta, visto che i pozzi più profondi del borgo arrivano a poche centinaia di metri. Ruggero risponde che la prima risposta la dà la gravità, e che per leggerla serve la stessa legge che Viola ha usato per i campi elettrici.

## La gravità ha la sua legge di Gauss {#gauss}

La legge di gravitazione di Newton ha la stessa forma della legge di Coulomb: una massa puntiforme $M$ produce un campo gravitazionale $g = GM/r^2$, diretto verso la massa, che decresce come l'inverso del quadrato della distanza. Tutto il ragionamento sul flusso si ripete identico. Il flusso del campo gravitazionale attraverso una sfera centrata sulla massa vale $-4\pi GM$, con il segno negativo perché il campo punta verso l'interno, e lo stesso vale per qualunque superficie chiusa:

$$\oint \vec g \cdot d\vec A = -4\pi G\,M_{\text{int}}.$$

La legge di Gauss per la gravità dice che il flusso dipende soltanto dalla massa racchiusa, qualunque sia la sua distribuzione.

## I teoremi di Newton {#newton}

Nel 1687, nei *Principia*, Newton dimostrò con un ragionamento geometrico laborioso due teoremi su cui poggia tutta la meccanica celeste. La legge di Gauss li rende quasi ovvi. Si consideri un pianeta con simmetria sferica, in cui la densità dipende soltanto dalla distanza dal centro. Una superficie gaussiana sferica di raggio $r$, concentrica al pianeta, ha in ogni punto lo stesso campo, diretto verso il centro.

Se la superficie sta fuori dal pianeta, racchiude tutta la massa, e il campo vale $GM/r^2$: il pianeta attira come se tutta la sua massa fosse concentrata nel centro. È il primo teorema, quello che permette di trattare i pianeti come punti nei calcoli delle orbite. Se la superficie sta dentro un guscio sferico vuoto, la massa racchiusa è zero, il flusso è nullo e, per la simmetria, il campo è nullo in ogni punto: un corpo all'interno di un guscio sferico omogeneo non sente alcuna attrazione dal guscio. È il secondo teorema.

## La massa dalle orbite {#massa}

Il primo teorema ha una conseguenza pratica che Ruggero usa ogni giorno. L'orbita di un satellite dipende soltanto dalla massa totale del pianeta, qualunque sia la sua struttura interna. Il pianeta è privo di lune, e i coloni hanno usato la sonda della prima spedizione: dal suo periodo e dalla sua distanza, con la terza legge di Keplero, si ricava il prodotto $GM$, che vale circa {{gm|2}} × 10¹⁴ metri cubi al secondo quadrato. Le orbite misurano $GM$ con grande precisione; la costante $G$, invece, è nota soltanto con cinque cifre, e la massa del pianeta eredita la sua incertezza. Per la Terra $GM$ è noto con nove cifre grazie al tracciamento laser dei satelliti, la massa con cinque.

Dalla gravità alla superficie e dal raggio, Ruggero ricava anche la densità media. Per una sfera di raggio $R$ e densità media $\rho$, la massa vale $\tfrac43\pi R^3\rho$, e la gravità alla superficie $g = \tfrac43\pi G\rho R$. Con la gravità e il raggio del pianeta, la densità media vale circa {{rho|0}} chilogrammi per metro cubo, quasi la stessa della Terra, che ne ha 5510. Le rocce della superficie, però, hanno densità di 2700 o 3000 chilogrammi per metro cubo. Il pianeta deve contenere al suo interno materiale molto più denso: con ogni probabilità, come la Terra, un nucleo di ferro.

## La gravità che scende {#scende}

Ora Ruggero e Viola scendono, con il pensiero, verso il centro. A una distanza $r$ dal centro, la superficie gaussiana sferica racchiude soltanto la massa $M(r)$ entro quel raggio, e gli strati esterni, per il secondo teorema, danno un contributo nullo. La gravità vale

$$g(r) = \frac{GM(r)}{r^2}.$$

Per un pianeta di densità uniforme, la massa racchiusa cresce come $r^3$, e la gravità diminuisce linearmente scendendo, fino ad annullarsi al centro: $g(r) = g_s\,r/R$, dove $g_s$ è la gravità alla superficie. A metà del raggio un pianeta uniforme come questo avrebbe una gravità di circa {{g2|1}} metri al secondo quadrato; a due raggi dal centro, fuori, circa {{g4|1}}.

## Il massimo nascosto {#massimo}

Un pianeta reale è molto diverso da una sfera uniforme, e la differenza produce una sorpresa. Ruggero mostra a Viola il modello di riferimento della Terra, costruito con i tempi di viaggio delle onde sismiche: un nucleo di ferro con un raggio di circa 3480 chilometri, poco più di metà del raggio terrestre, che contiene circa un terzo della massa. Scendendo attraverso il mantello, il raggio diminuisce, ma la massa racchiusa diminuisce più lentamente, perché quasi tutta la massa del mantello che si lascia sopra è leggera rispetto al nucleo che resta sotto. Il rapporto $M(r)/r^2$ cresce, e la gravità aumenta scendendo: dai 9,8 metri al secondo quadrato della superficie a circa 10,7 al confine fra mantello e nucleo, a 2900 chilometri di profondità. Soltanto dentro il nucleo la gravità comincia a diminuire, fino ad annullarsi al centro.

I sismometri di Isver, che registrano le onde dei terremoti del pianeta, indicano anche per il pianeta un nucleo denso, con un raggio di circa la metà di quello del pianeta. Ruggero prevede che anche qui la gravità cresca nel mantello.

## Le onde che attraversano il pianeta {#onde}

Ruggero spiega a Viola come i sismologi abbiano disegnato l'interno della Terra. Un terremoto produce due tipi di onde che attraversano il pianeta: le onde di compressione, che viaggiano nei solidi e nei liquidi, e le onde di taglio, che si propagano soltanto nei solidi, perché un liquido non resiste a una deformazione di taglio. Nel 1906 il geologo irlandese Richard Oldham notò che le onde di compressione arrivano in ritardo agli osservatori sul lato opposto della Terra, come se attraversassero un nucleo più lento; in seguito si capì che le onde di taglio mancano del tutto oltre una certa distanza dal terremoto, segno che il nucleo esterno è liquido. Nel 1936 la sismologa danese Inge Lehmann trovò negli echi deboli di alcuni terremoti la traccia di un nucleo interno solido, dentro il nucleo liquido. Gravità, densità media e momento d'inerzia dicono quanta massa c'è al centro; le onde sismiche dicono come è fatto. I sismometri di Isver, con i terremoti del pianeta, stanno facendo lo stesso lavoro.

## Il momento d'inerzia {#inerzia}

Un'altra misura confermerà il quadro. Un pianeta che ruota risponde alle forze che tentano di inclinarne l'asse in modo diverso secondo come la sua massa è distribuita, e le orbite delle sonde e la lenta precessione dell'asse ne misurano il momento d'inerzia. Per una sfera uniforme il momento d'inerzia vale $0{,}4\,MR^2$; per la Terra $0{,}331\,MR^2$, un valore più basso che rivela un forte addensamento della massa verso il centro. Ruggero aspetta i dati di una nuova sonda per misurare lo stesso numero sul pianeta, e si aspetta di trovare un valore vicino a quello terrestre, perché le due densità medie sono quasi uguali e le rocce della superficie sono simili.

## La pressione al centro {#pressione}

La gravità interna determina anche la pressione. Ogni strato sottile di spessore $dr$ e densità $\rho$ preme sugli strati sottostanti con una pressione $\rho g\,dr$, e sommando dalla superficie al centro si ottiene la pressione centrale. Per un pianeta uniforme, in cui la gravità cresce linearmente dal centro alla superficie, la somma dà $P_c = \rho g_s R/2$. Per il pianeta il modello uniforme dà circa {{pc|0}} miliardi di pascal, più di un milione di atmosfere. Per la Terra lo stesso modello dà circa 170 miliardi di pascal, mentre il modello sismico, che tiene conto del nucleo denso, ne dà circa 364: la massa concentrata al centro raddoppia la pressione.

## Il tunnel attraverso il pianeta {#tunnel}

Ruggero chiude con un esperimento mentale celebre. Si immagini un tunnel rettilineo che attraversi un pianeta uniforme passando per il centro, senza aria e senza attrito. Un corpo lasciato cadere nel tunnel sente una forza proporzionale alla sua distanza dal centro e diretta verso il centro, come una massa attaccata a una molla: oscilla avanti e indietro con moto armonico. Il periodo vale

$$T = 2\pi\sqrt{\frac{R}{g_s}},$$

e per il pianeta circa {{tt|0}} minuti, quasi lo stesso della Terra, che ne ha 84. Viola si chiede perché due pianeti diversi diano lo stesso periodo. Ruggero le mostra che il rapporto $R/g_s$ vale $3/(4\pi G\rho)$: il periodo dipende soltanto dalla densità media, e i due pianeti hanno quasi la stessa densità. Lo stesso periodo ha un satellite in orbita radente, a quota zero, e il viaggio da un lato all'altro dura metà periodo, qualunque sia la corda scelta per il tunnel.

## Riassunto {#riassunto}

La gravità di Newton decresce come $1/r^2$, e vale per essa una legge di Gauss: $\oint\vec g\cdot d\vec A = -4\pi GM_{\text{int}}$. Ne seguono i teoremi dei *Principia*: un pianeta sferico attira come un punto, e un guscio sferico non attira i corpi al suo interno. Le orbite misurano $GM$, circa $2{,}9 \times 10^{14}$ m³/s² per il pianeta, e gravità e raggio danno la densità media, circa 5500 kg/m³, che rivela un nucleo denso. Dentro un pianeta uniforme la gravità cala linearmente verso il centro; in uno con nucleo denso cresce attraverso il mantello, come nella Terra, fino a circa 10,7 m/s². Il momento d'inerzia misura l'addensamento centrale. La pressione al centro di un pianeta uniforme vale $\rho g_s R/2$, e un tunnel attraverso il pianeta darebbe un'oscillazione con un periodo che dipende soltanto dalla densità.

## Domande di controllo {#controllo}

::: esercizio La gravità a un quarto di profondità [base]
In un pianeta uniforme, quanto vale la gravità a un quarto del raggio sotto la superficie, cioè a $r = 3R/4$, rispetto a quella in superficie?
>>> soluzione
$g = g_s \times 3/4$, cioè tre quarti di quella in superficie.
:::

::: esercizio La densità della Luna [medio]
La Luna ha una gravità superficiale di 1,62 m/s² e un raggio di 1737 km. Quale densità media ha?
>>> soluzione
$\rho = 3g/(4\pi GR) = 3 \times 1{,}62/(4\pi \times 6{,}674 \times 10^{-11} \times 1{,}737 \times 10^{6}) \approx 3340$ kg/m³, simile alle rocce della superficie: la Luna ha un nucleo piccolo.
:::

::: esercizio La gravità nel mantello [avanzato]
In un modello a due strati il nucleo ha raggio $R/2$ e contiene il 32,5 per cento della massa. Quanto vale la gravità al confine fra mantello e nucleo, rispetto a quella in superficie?
>>> soluzione
Al confine la massa racchiusa è $0{,}325\,M$ e il raggio $R/2$, quindi $g = G \times 0{,}325\,M/(R/2)^2 = 1{,}30\,GM/R^2$: il 30 per cento in più che in superficie.
:::
