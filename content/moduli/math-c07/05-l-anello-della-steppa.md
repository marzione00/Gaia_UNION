---
id: m05
titolo: L'anello della steppa
sottotitolo: Laboratorio all'Excubitorium Toca, dove un anello di piante a cuscino viene misurato per trovarne il centro e il raggio con due metodi, l'incrocio degli assi di due corde e un sistema lineare nei coefficienti dell'equazione, e dove le misure in più servono a stimare l'errore
tipo: laboratorio
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: circonferenza, centro e raggio; asse di un segmento; punto medio; rette parallele e perpendicolari; distanza fra due punti; luogo geometrico
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Equazioni di luoghi e appartenenza» e «Circonferenze: distanza costante»; le misure sono di fantasia, arrotondate al decimetro
---
## Un anello nella steppa {#anello}

L'Excubitorium Toca, a un chilometro dalla base di {{colonia}}, ospita dieci ricercatori che studiano la siccità, la resistenza delle piante della steppa e la specie endemica Stylorinia steppica. Saverio Lambertini, il botanico, ha trovato a qualche centinaio di metri dall'avamposto un anello quasi perfetto di piante a cuscino della specie Pulviveria viridis. Al centro la terra è nuda. Saverio ha un'ipotesi: una sola pianta, molto tempo fa, ha cominciato a crescere al centro e si è allargata verso l'esterno; la parte vecchia, al centro, è morta, e resta un anello che continua a espandersi. Per verificarla deve misurare il raggio dell'anello oggi e tra qualche anno.

Fulvio Gherardesca e la classe di Ludmilla Ghislieri lo aiutano con il laboratorio. Il compito è trovare il centro e il raggio dell'anello senza poter stare al centro con un metro a nastro, perché lì il terreno è fragile e calpestarlo altererebbe l'esperimento.

## Le misure {#misure}

Saverio pianta un paletto fuori dall'anello come origine, e con il telemetro misura le coordinate di tre piante sull'anello, in metri: $A(3,5)$, $B(8,10)$ e $C(12,8)$. Prima di calcolare, Fulvio ricorda che per tre punti che formano un triangolo passa una e una sola circonferenza, quella circoscritta al triangolo $ABC$.

## Primo metodo: gli assi delle corde {#assi}

Il centro di una circonferenza è equidistante da tutti i suoi punti, quindi sta sull'asse di ogni corda. Basta trovare gli assi di due corde e intersecarli.

Per la corda $AB$, il punto medio è $(5{,}5;7{,}5)$ e la pendenza di $AB$ è $(10-5)/(8-3)=1$. L'asse è perpendicolare, con pendenza $-1$, e passa per il punto medio: $y-7{,}5=-(x-5{,}5)$, cioè $x+y=13$.

Per la corda $BC$, il punto medio è $(10,9)$ e la pendenza di $BC$ è $(8-10)/(12-8)=-\tfrac12$. L'asse ha pendenza 2: $y-9=2(x-10)$, cioè $y=2x-11$.

Sostituendo la seconda nella prima, $x+2x-11=13$, cioè $x=8$, e poi $y=5$. Il centro è $(8,5)$. Il raggio è la distanza dal centro a uno dei tre punti: da $A$, $\sqrt{25+0}=5$ metri. Fulvio controlla con gli altri due: da $B$, $\sqrt{0+25}=5$; da $C$, $\sqrt{16+9}=5$. I tre punti stanno sulla circonferenza $(x-8)^2+(y-5)^2=25$.

Il terzo asse, quello della corda $AC$, deve passare anch'esso per il centro: è il motivo per cui i tre assi dei lati di un triangolo si incontrano sempre in un punto. Fulvio lo verifica: il punto medio di $AC$ è $(7{,}5;6{,}5)$, la pendenza di $AC$ è $\tfrac39=\tfrac13$, l'asse ha pendenza $-3$ e equazione $y-6{,}5=-3(x-7{,}5)$, che per $x=8$ dà $y=5$.

## Secondo metodo: un sistema lineare {#sistema}

Ludmilla propone un secondo metodo, che usa la forma sviluppata dell'equazione, $x^2+y^2+Dx+Ey+F=0$. Ogni punto della circonferenza deve soddisfarla, e sostituendo le coordinate dei tre punti si ottengono tre equazioni lineari nelle incognite $D$, $E$, $F$:
$$\begin{cases}3D+5E+F=-34\\8D+10E+F=-164\\12D+8E+F=-208.\end{cases}$$
Le equazioni sono lineari perché i quadrati delle coordinate sono numeri noti, finiti nel termine noto. Sottraendo la prima dalla seconda si ottiene $5D+5E=-130$, cioè $D+E=-26$; sottraendo la seconda dalla terza, $4D-2E=-44$, cioè $2D-E=-22$. Sommando le due, $3D=-48$, quindi $D=-16$, $E=-10$, e dalla prima $F=-34+48+50=64$. L'equazione è $x^2+y^2-16x-10y+64=0$, e completando i quadrati si ritrova $(x-8)^2+(y-5)^2=25$.

I due metodi danno lo stesso risultato per strade diverse: il primo usa la geometria degli assi, il secondo l'algebra dei sistemi. Fulvio osserva che il secondo si presta meglio a un programma, perché è sempre lo stesso sistema, qualunque siano i punti.

## Un sistema per ogni terna {#programma}

Fulvio vuole scrivere il secondo metodo in forma generale, per un programma che riceva tre punti qualsiasi. Il centro $X(x,y)$ è equidistante da $A$, $B$ e $C$. Uguagliando i quadrati delle distanze da $A$ e da $B$, i termini $x^2$ e $y^2$ si cancellano e resta un'equazione lineare; lo stesso accade per $A$ e $C$. Con i punti del laboratorio si ottengono
$$10x+10y=130,\qquad 18x+6y=174,$$
cioè $x+y=13$ e $3x+y=29$, da cui ancora $x=8$ e $y=5$. La prima equazione è l'asse della corda $AB$, la seconda quello della corda $AC$: il metodo algebrico e quello geometrico sono lo stesso metodo scritto in due modi.

Il programma deve sapere quando fermarsi. Il sistema ha una e una sola soluzione se il determinante dei coefficienti è diverso da zero; qui vale $10\cdot6-10\cdot18=-120$. Il determinante si annulla quando gli spostamenti da $A$ a $B$ e da $A$ a $C$ sono proporzionali, cioè quando i tre punti sono allineati, e allora gli assi delle corde sono paralleli. Fulvio aggiunge al programma un controllo: se il determinante è molto piccolo rispetto ai coefficienti, i tre punti sono quasi allineati, il centro risulta lontanissimo e molto sensibile agli errori di misura, e conviene scegliere altre piante dell'anello.

## Le misure in più {#errori}

Tre misure determinano la circonferenza esattamente, e proprio per questo tacciono sugli errori, perché qualunque terna di punti non allineati ha la sua circonferenza. Saverio misura allora altre due piante dell'anello: $D(8{,}2;-0{,}1)$ ed $E(13{,}1;4{,}6)$. Le loro distanze dal centro trovato sono $\sqrt{0{,}04+26{,}01}\approx5{,}10$ e $\sqrt{26{,}01+0{,}16}\approx5{,}12$ metri, poco più di 5. Gli scarti, uno o due decimetri, sono dell'ordine delle dimensioni di una pianta a cuscino, e dicono che l'anello non è una circonferenza perfetta, oppure che il centro è un poco spostato.

Con cinque punti il problema è sovradeterminato: nessuna circonferenza passa esattamente per tutti. Si può cercare la circonferenza che passa più vicina all'insieme dei punti, con il metodo dei minimi quadrati, che porta ancora a un sistema lineare in $D$, $E$, $F$. Per il laboratorio Saverio si accontenta di una stima più semplice: la media delle cinque distanze dal centro, circa 5,04 metri, con un'incertezza di circa un decimetro.

## L'età dell'anello {#eta}

Saverio ha letto in un vecchio rapporto dell'avamposto che anelli simili crescono di circa dieci centimetri all'anno. Se la crescita è stata costante, l'anello avrebbe una cinquantina d'anni. La stima dipende da un'ipotesi forte, la crescita costante, e Saverio la verificherà ripetendo la misura fra due anni: se il raggio sarà aumentato di circa 20 centimetri, l'ipotesi reggerà. Con un'incertezza di un decimetro su ciascuna misura, Fulvio fa notare che due anni sono appena sufficienti per distinguere la crescita dall'errore, e propone di ripetere la misura con dieci punti invece di cinque.

## Che cosa resta {#bilancio}

Tre punti non allineati determinano una circonferenza. Il centro si trova intersecando gli assi di due corde, perché è equidistante da tutti i punti della curva; oppure risolvendo un sistema lineare nei coefficienti dell'equazione sviluppata. Le misure in più servono a stimare l'errore, e trasformano il problema in uno sovradeterminato, che si risolve cercando la curva più vicina ai dati. Il determinante del sistema segnala i punti allineati o quasi allineati, per i quali il centro diventa instabile. Il paletto dell'origine resta piantato fuori dall'anello, con una targhetta che riporta il centro e il raggio misurati, per chi ripeterà le misure.

## Domande di controllo {#controllo}

::: esercizio La circonferenza per tre punti [medio]
Trova centro e raggio della circonferenza per $(0,0)$, $(6,0)$ e $(0,8)$.
>>> soluzione
L'asse della corda fra $(0,0)$ e $(6,0)$ è $x=3$; quello della corda fra $(0,0)$ e $(0,8)$ è $y=4$. Il centro è $(3,4)$ e il raggio è $\sqrt{9+16}=5$. Il centro è il punto medio dell'ipotenusa del triangolo rettangolo formato dai tre punti.
:::

::: esercizio Tre punti allineati [medio]
Perché per i punti $(1,1)$, $(2,2)$ e $(4,4)$ non passa alcuna circonferenza? Che cosa succede agli assi delle corde?
>>> soluzione
I tre punti stanno sulla retta $y=x$. Gli assi delle corde sono tutti perpendicolari a quella retta, quindi paralleli fra loro e privi di punti comuni. Manca un punto equidistante dai tre punti, e con esso il centro.
:::

::: esercizio Uno scarto [medio]
Un sesto punto dell'anello misura $(3{,}2;4{,}6)$. Calcola la sua distanza dal centro $(8,5)$ e lo scarto rispetto al raggio di 5 metri.
>>> soluzione
La distanza è $\sqrt{4{,}8^2+0{,}4^2}=\sqrt{23{,}04+0{,}16}\approx4{,}82$ metri. Lo scarto è circa $-0{,}18$ metri: il punto sta un poco dentro la circonferenza.
:::
