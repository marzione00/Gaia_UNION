---
id: m07
titolo: Le forze interne si cancellano
sottotitolo: Dal terzo principio una regola per i sistemi di molti corpi, dimostrata con ogni passaggio e applicata a due masse appese a una carrucola sotto l'arco di roccia
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: sistemi di corpi collegati; terzo principio e coppie di interazione; secondo principio della dinamica; tensione di fili e funi; diagramma di corpo libero; piano inclinato con attrito
fonti: Libro della galassia, capitolo «Forze e leggi di Newton», paragrafi «Terzo principio: le interazioni sono reciproche» e «Risolvere un problema di dinamica»; I. Newton, Philosophiae Naturalis Principia Mathematica (1687), corollario IV alle leggi del moto; G. Atwood, A Treatise on the Rectilinear Motion and Rotation of Bodies (1784)
c-aa: g*(12-8)/(12+8)
c-tt: 2*12*8*g/(12+8)
c-ai: g*(10-30*(sin(20*pi/180)+0.2*cos(20*pi/180)))/(30+10)
c-ps: 30*g*sin(20*pi/180)
c-pc: 10*g
c-as: g/21
c-ts: sqrt(4/(g/21))
---
## La carrucola sotto l'arco {#carrucola}

Sotto il grande arco di roccia a nord dell'altopiano, l'officina della colonia ha appeso una carrucola a un perno infisso nella volta, per sollevare carichi su una piattaforma di osservazione. Una fune passa sulla carrucola e regge una cassa da ciascun lato. Yusuf Demir vuole sapere con quale accelerazione si muovono le casse quando le lascia libere, e quanto è tesa la fune. Prima di fare i conti, propone ai ragazzi di dimostrare una regola generale che rende questi conti molto più semplici.

## L'enunciato {#enunciato}

Si consideri un sistema di $N$ corpi, con masse $m_1, m_2, \dots, m_N$ e accelerazioni $\vec a_1, \vec a_2, \dots, \vec a_N$. Ciascuno subisce forze esterne, esercitate da corpi fuori dal sistema, e forze interne, esercitate dagli altri corpi del sistema. La regola afferma che

$$ \sum_i m_i\,\vec a_i = \sum_i \vec F_i^\text{est} , $$

cioè che la somma delle masse per le accelerazioni dipende soltanto dalle forze esterne: le forze interne non contribuiscono.

## La dimostrazione {#dimostrazione}

*Passo 1.* Per ciascun corpo $i$ si scrive il secondo principio, separando le forze esterne da quelle interne. Indichiamo con $\vec F_{j \to i}$ la forza che il corpo $j$ del sistema esercita sul corpo $i$:

$$ m_i\,\vec a_i = \vec F_i^\text{est} + \sum_{j \ne i} \vec F_{j \to i} . $$

*Passo 2.* Si sommano le $N$ equazioni, una per ogni corpo:

$$ \sum_i m_i\,\vec a_i = \sum_i \vec F_i^\text{est} + \sum_i \sum_{j \ne i} \vec F_{j \to i} . $$

*Passo 3.* La doppia somma contiene, per ogni coppia di corpi diversi $i$ e $j$, due termini: la forza di $j$ su $i$ e la forza di $i$ su $j$. Per il terzo principio, $\vec F_{j \to i} = -\vec F_{i \to j}$, e i due termini di ogni coppia si annullano. La doppia somma è quindi nulla.

*Passo 4.* Resta l'uguaglianza dell'enunciato. Le forze interne compaiono a coppie di azione e reazione e, nella somma su tutto il sistema, si cancellano esattamente. La dimostrazione è conclusa.

Il risultato ha una forma ancora più compatta. Se si definisce il centro di massa del sistema come la media delle posizioni pesata con le masse, la sua accelerazione vale $\vec a_\text{cm} = \sum_i m_i \vec a_i / M$, dove $M$ è la massa totale. La regola diventa $M\,\vec a_\text{cm} = \vec F^\text{est}$: il centro di massa di un sistema si muove come un unico corpo con tutta la massa del sistema, soggetto alla somma delle forze esterne. Newton enunciò una conseguenza di questo risultato nel quarto corollario alle leggi del moto: le azioni reciproche dei corpi di un sistema non cambiano il moto del loro centro comune di gravità.

## Le casse sulla carrucola {#atwood}

Sulla fune della carrucola pendono due casse, di 12 e di 8 chilogrammi. La fune è leggera e inestensibile, e la carrucola è leggera e scorre senza attrito: tre idealizzazioni che rendono la tensione uguale in tutti i punti della fune e le due accelerazioni uguali in modulo. È la macchina che George Atwood descrisse nel 1784 per rallentare la caduta libera.

Si sceglie come verso positivo, per ciascuna cassa, quello del suo moto: verso il basso per la cassa più pesante, verso l'alto per la più leggera. Il sistema delle due casse e della fune ha forze esterne lungo la direzione del moto: il peso della cassa pesante, che spinge nel verso positivo, e il peso della cassa leggera, che si oppone. La tensione della fune è una forza interna: tira in su entrambe le casse, ed è per il sistema una forza che si cancella, perché la fune, passando sulla carrucola, trasmette lo stesso tiro da una parte all'altra. Applicando la regola lungo la fune:

$$ (12 + 8)\,a = 12\,g - 8\,g \qquad\Rightarrow\qquad a = g\,\frac{12 - 8}{12 + 8} \approx {{aa|2}}\ \mathrm{m/s^2} . $$

L'accelerazione è un quinto di quella di gravità del pianeta: le due masse quasi uguali rallentano la caduta, e la cassa pesante scende con un moto uniformemente accelerato abbastanza lento da poterlo misurare con un cronometro. Per la tensione si studia una cassa sola, per esempio la leggera: $T - 8\,g = 8\,a$, da cui $T \approx {{tt|1}}$ N. La formula generale, con masse $m_1 > m_2$, è $T = 2\,m_1 m_2\,g/(m_1 + m_2)$: un valore compreso fra i due pesi, come deve essere.

::: figura libro-atwood
{"w":420,"h":380,"items":[
{"t":"line","p":[140,12,280,12],"c":"ax","w":3},{"t":"line","p":[210,12,210,40],"c":"ax","w":2},
{"t":"circle","p":[210,62,26],"c":"muted"},{"t":"circle","p":[210,62,4],"c":"ax"},
{"t":"line","p":[184,62,184,240],"c":"ax","w":1.6},{"t":"line","p":[236,62,236,180],"c":"ax","w":1.6},
{"t":"rect","p":[159,240,50,50],"c":"body","s":"m₁"},
{"t":"rect","p":[206,180,60,60],"c":"body","s":"m₂"},
{"t":"arrow","p":[196,240,196,196],"c":"force2","s":"T","off":[-2,-6],"a":"start"},
{"t":"arrow","p":[184,290,184,345],"c":"force4","s":"m₁g","v":false,"off":[2,22]},
{"t":"arrow","p":[252,180,252,136],"c":"force2","s":"T","off":[10,4],"a":"start"},
{"t":"arrow","p":[236,240,236,310],"c":"force4","s":"m₂g","v":false,"off":[4,22]},
{"t":"arrow","p":[110,290,110,245],"c":"force3","s":"a","off":[-14,10]},
{"t":"arrow","p":[315,195,315,240],"c":"force3","s":"a","off":[14,0]}
]}
---
Macchina di Atwood: due masse appese ai capi di una fune ideale che passa su una carrucola ideale. La tensione è la stessa sui due rami; la massa maggiore scende e la minore sale con accelerazioni dello stesso modulo.
:::

## Un controllo con i casi limite {#limiti}

La formula dell'accelerazione si verifica con tre casi limite. Se le due masse sono uguali, l'accelerazione è nulla: il sistema è in equilibrio, e la tensione vale il peso di ciascuna cassa. Se la massa leggera tende a zero, l'accelerazione tende a $g$: la cassa pesante cade liberamente, e la tensione tende a zero. Se una massa è molto più grande dell'altra, la tensione tende al doppio del peso della massa piccola: la massa grande cade quasi liberamente, e trascina la piccola verso l'alto con un'accelerazione quasi uguale a $g$. In tutti e tre i casi la formula dà il risultato che il buon senso si aspetta.

## Un piano inclinato e una cassa appesa {#inclinato}

La stessa regola funziona quando i corpi si muovono in direzioni diverse, purché si misuri l'accelerazione lungo la fune. Sulla piattaforma di osservazione, una slitta di 30 chilogrammi poggia su una rampa inclinata di 20 gradi, con un coefficiente di attrito dinamico di 0,2, ed è collegata, attraverso una carrucola in cima alla rampa, a una cassa di 10 chilogrammi che pende nel vuoto. Lungo la fune, le forze esterne sono il peso della cassa appesa, che tira, la componente del peso della slitta lungo la rampa, che si oppone, e l'attrito sulla slitta, che si oppone al moto. Se la cassa scende, l'accelerazione vale

$$ a = g\,\frac{10 - 30\,(\sin 20^\circ + 0{,}2\cos 20^\circ)}{30 + 10} . $$

Il numeratore è negativo: la componente del peso della slitta e l'attrito, insieme, superano il peso della cassa appesa. Quindi la cassa resta sospesa. Il risultato, circa {{ai|2}} m/s², va letto con cautela, perché l'attrito cambia verso insieme al moto e un'accelerazione nel verso opposto richiederebbe un calcolo nuovo. Anche quel moto opposto manca: la componente del peso della slitta lungo la rampa, circa {{ps|0}} N, supera di poco il peso della cassa, circa {{pc|0}} N, e l'attrito statico assorbe facilmente la differenza. La slitta, partendo da ferma, resta ferma. Il segno sbagliato di un risultato è un'informazione preziosa: dice che l'ipotesi sul verso del moto era sbagliata.

## Domande di controllo {#controllo}

::: esercizio Casse uguali con un sovraccarico [medio]
Sulla carrucola pendono due casse da 10 kg, e su una si appoggia un sovraccarico di 1 kg. Quanto vale l'accelerazione su {{pianeta}}? Quanto tempo impiega la cassa con il sovraccarico a scendere di 2 m partendo da ferma?
>>> soluzione
$a = {{g|2}} \times 1/21 \approx {{as|3}}$ m/s². Da $2 = \tfrac12 a t^2$ si ottiene $t \approx {{ts|1}}$ s.
:::

::: esercizio La tensione e il peso [base]
Nella carrucola con le casse da 12 e 8 kg, la tensione è maggiore o minore del peso della cassa da 8 kg? Perché?
>>> soluzione
È maggiore, circa {{tt|1}} N contro circa 73 N, perché la cassa leggera accelera verso l'alto, e la tensione deve superarne il peso per produrre quell'accelerazione.
:::
