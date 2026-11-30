---
id: m06
titolo: Il disco sotto il cratere
sottotitolo: Stima fatta sull'orlo del cratere di Becor, dove una mappa magnetica mostra al centro un campo più debole di un centinaio di nanotesla, per ricavare con ordini di grandezza la magnetizzazione della roccia fusa dall'impatto, riconoscere nell'anomalia la firma di un campo rovesciato e confrontare l'energia del campo magnetico con le altre energie che riempiono l'aria del pianeta
tipo: stima
livello: applica
minuti: 35
luogo: raro:cratere
concetti: campo di dipolo; inversioni e paleomagnetismo; campo del pianeta e variazione secolare; momento magnetico e momento torcente
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafi «Spire e dipoli magnetici», «Il campo magnetico della Terra», «La dinamo dei pianeti» e «La magnetopausa»
c-ue: (4*pi/3)*(R*1000)^3*(3.4e-5)^2/(4*pi*1e-7)/1e17
c-ub: (51e-6)^2/(2*4*pi*1e-7)*1000
c-ut: 1.5*pPa
c-ul: flux*1361/3e8*1e6
---
## Il buco nella mappa {#mappa}

Il cratere di Becor è una conca circolare larga una dozzina di chilometri, con l'orlo rialzato e un fondo piatto di roccia scura, a mezza giornata di rover da {{colonia}}. Sigrun Vatne ne ha percorso il fondo con un magnetometro trainato da un rover, misurando il campo ogni dieci metri, e ha sottratto da ogni misura il campo del pianeta previsto dal modello di dipolo. Sulla mappa che mostra a Edoardo Caprioli dall'orlo del cratere, la pianura intorno ha anomalie sparse di qualche decina di nanotesla, in più e in meno; il fondo del cratere ha invece un'anomalia ordinata e larga, con il campo più debole di circa 110 nanotesla al centro. Sigrun chiede a Edoardo di stimare che cosa la produca.

## Quanto magnetizza una roccia {#roccia}

Una roccia vulcanica contiene piccoli granelli di magnetite, l'ossido di ferro più magnetico. Quando la roccia fusa si raffredda sotto la temperatura di Curie della magnetite, circa 580 gradi, i granelli si magnetizzano nella direzione del campo del momento e conservano quella magnetizzazione per miliardi di anni. La magnetizzazione di un materiale si misura come momento magnetico per unità di volume, in ampere per metro. Un basalto ha di solito una magnetizzazione fra uno e una decina di ampere per metro; un pezzo di magnetite pura, magnetizzata del tutto, quasi mezzo milione. Edoardo nota che la roccia del cratere, quindi, è una calamita debolissima, centinaia di migliaia di volte meno magnetizzata di una calamita al neodimio, e che però si estende per chilometri.

## Il disco di roccia fusa {#disco}

L'impatto che scavò il cratere fuse la roccia, e la roccia fusa riempì il fondo con uno strato che Sigrun, dai sondaggi sismici, stima spesso circa 300 metri. Edoardo lo tratta come un disco di raggio $a$, cinque chilometri, e spessore $h$, magnetizzato verticalmente con magnetizzazione $M$. Al centro della faccia superiore di un disco sottile, molto più largo che spesso, il campo prodotto dalla magnetizzazione vale circa

$$B \approx \frac{\mu_0 M h}{2a}.$$

Con $M$ di 3 ampere per metro, un valore tipico per un basalto, Edoardo ottiene

$$B \approx \frac{4\pi\times10^{-7}\times3\times300}{2\times5000}\ \text{T} \approx 1{,}1\times10^{-7}\ \text{T},$$

circa 110 nanotesla, proprio l'ampiezza dell'anomalia. Sigrun aggiunge l'informazione decisiva: alla latitudine del cratere il campo del pianeta punta verso il basso, e una roccia magnetizzata dal campo attuale, nel suo stesso verso, lo rafforzerebbe al centro del cratere. L'anomalia, invece, lo indebolisce. La roccia del fondo è magnetizzata nel verso opposto a quello del campo attuale: quando la roccia si raffreddò, il campo del pianeta era rovesciato. Il cratere, conclude Sigrun, si è formato durante un periodo di polarità inversa, e la stima permette di dirlo senza prendere in mano un solo campione.

## Quanta magnetite serve {#quanta}

Edoardo chiede quanta magnetite contenga la roccia del cratere. Sigrun gli fa fare il conto al contrario. Un basalto contiene di solito qualche per cento in volume di ossidi di ferro e di titanio; con l'uno per cento di magnetite, magnetizzata tutta nella stessa direzione, la roccia avrebbe una magnetizzazione di quasi cinquemila ampere per metro. Il valore misurato nei basalti è di qualche ampere per metro, mille volte meno. La ragione è che la maggior parte dei granelli è troppo grande per essere un solo magnete: al suo interno si divide in regioni magnetizzate in direzioni diverse, che si compensano. Soltanto una piccola frazione dei momenti resta allineata con il campo in cui la roccia si è raffreddata, e quella frazione basta a conservare la direzione del campo per miliardi di anni.

## L'incertezza {#incertezza}

Edoardo chiede quanto ci si possa fidare. Sigrun scompone il risultato. La magnetizzazione dei basalti varia di un fattore dieci da una colata all'altra, e lo spessore dello strato è noto entro un terzo; il risultato è quindi giusto a meno di un fattore tre o quattro, e l'accordo con l'anomalia misurata è in parte fortunato. Il verso dell'anomalia, però, è indipendente dai numeri, perché una roccia magnetizzata come il campo attuale potrebbe soltanto rafforzarlo. Per datare l'impatto bisognerà prelevare campioni orientati, misurarne la magnetizzazione in laboratorio e confrontare la loro età con la sequenza delle inversioni registrata nelle colate di basalto intorno al borgo.

## Le energie dell'aria {#energie}

Dall'orlo del cratere Sigrun propone una seconda stima. Un campo magnetico immagazzina energia, con una densità $B^2/(2\mu_0)$. Nel campo del pianeta, circa 51 microtesla, la densità vale circa {{ub|2}} millijoule per metro cubo. Edoardo la confronta con altre energie presenti nello stesso metro cubo. L'energia di agitazione termica dell'aria sottile del pianeta, circa una volta e mezzo la pressione, vale circa {{ut|0}} joule per metro cubo, milioni di volte di più. L'energia della luce della stella che attraversa il metro cubo, l'intensità divisa per la velocità della luce, vale circa {{ul|1}} microjoule per metro cubo, cento volte meno del campo. Il vento della stella, che fuori dalla magnetosfera ha una pressione di qualche decina di nanopascal, è ancora più debole. Il campo del pianeta è povero di energia accanto all'aria, ma domina lo spazio vicino al pianeta, dove l'aria non arriva.

## L'energia del campo esterno {#esterno}

Infine Sigrun chiede quanta energia contenga tutto il campo che sta fuori dal pianeta. Integrando la densità $B^2/(2\mu_0)$ del campo di un dipolo su tutto lo spazio esterno a una sfera di raggio $R_p$ si ottiene

$$U = \frac{4\pi}{3}\,\frac{R_p^3B_0^2}{\mu_0},$$

con $B_0$ campo equatoriale sulla superficie. Per {{pianeta}}, con 34 microtesla, circa {{ue|1}} × 10¹⁷ joule, l'energia che le centrali di un piccolo paese producono in qualche anno. Sigrun precisa che dentro il nucleo, dove il campo è molto più intenso e ha anche componenti che non escono mai dal pianeta, l'energia magnetica è molto maggiore, e che la dinamo deve rinnovarla di continuo contro le perdite per effetto Joule.

## Che cosa insegnano le stime {#bilancio}

Una roccia vulcanica magnetizzata di qualche ampere per metro, in uno strato di centinaia di metri e largo chilometri, produce anomalie di un centinaio di nanotesla: proprio quelle che un magnetometro trainato misura facilmente. Il verso dell'anomalia, più ancora della sua ampiezza, rivela la polarità del campo al momento del raffreddamento. La densità di energia del campo del pianeta, circa un millijoule per metro cubo, è piccolissima rispetto a quella termica dell'aria e grande rispetto a quella della luce che la attraversa.

## Domande di controllo {#controllo}

::: esercizio La densità di energia [base]
Quanto vale la densità di energia di un campo di 51 µT? E di un campo di 3,0 T, come quello di un tomografo?
>>> soluzione
$B^2/(2\mu_0) = (5{,}1\times10^{-5})^2/(2\times1{,}257\times10^{-6}) \approx 1{,}0\times10^{-3}$ J/m³; con 3,0 T circa $3{,}6\times10^{6}$ J/m³, tre miliardi di volte di più.
:::

::: esercizio Lo strato più sottile [medio]
Se lo strato di roccia fusa fosse spesso 100 m e magnetizzato con 8 A/m, quale anomalia produrrebbe al centro del cratere?
>>> soluzione
$B \approx \mu_0 Mh/(2a) = 4\pi\times10^{-7}\times8\times100/10\,000 \approx 1{,}0\times10^{-7}$ T, circa 100 nT: la stessa anomalia, con valori diversi. La stima da sola non distingue spessore e magnetizzazione.
:::

::: esercizio L'energia del campo terrestre [avanzato]
Calcola l'energia del campo di dipolo terrestre all'esterno della Terra, con $B_0 = 30$ µT e $R = 6371$ km.
>>> soluzione
$U = (4\pi/3)R^3B_0^2/\mu_0 = 4{,}19\times2{,}59\times10^{20}\times9{,}0\times10^{-10}/1{,}257\times10^{-6} \approx 7{,}8\times10^{17}$ J.
:::
