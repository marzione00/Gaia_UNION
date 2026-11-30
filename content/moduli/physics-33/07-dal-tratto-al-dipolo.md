---
id: m07
titolo: Dal tratto al dipolo
sottotitolo: Dimostrazione scritta all'ombra del monolite di Lerbe, una torre di granito isolata sulla piana, per ricavare dalla legge di Biot-Savart il campo di un filo infinito e quello sull'asse di una spira, mostrare che lontano dalla spira il campo è quello di un dipolo di momento IA e provare che una spira in un campo uniforme subisce il momento torcente μB sin θ
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: legge di Biot-Savart; campo di un filo e di una spira; campo di dipolo; momento magnetico e momento torcente; forze fra correnti
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafi «Correnti che generano campi: la legge di Biot-Savart», «Il campo di una spira», «Forze fra correnti» e «Spire e dipoli magnetici»
---
Il monolite di Lerbe è un blocco di granito alto più di cento metri che si alza solitario dalla piana di basalto, a una giornata di rover da {{colonia}}. Ngozi Okeke ed Edoardo Caprioli vi si fermano durante un viaggio verso una stazione di ricezione, e mentre aspettano che la stella si abbassi Ngozi propone a Edoardo di dimostrare le formule che usa ogni giorno per progettare le bobine dei satelliti. Edoardo apre il quaderno sulle ginocchia.

## Il filo infinito {#filo}

Si consideri un filo rettilineo lungo l'asse $x$, percorso dalla corrente $I$, e un punto $P$ a distanza $d$ dal filo. Un tratto $dx$ del filo, visto da $P$ sotto l'angolo $\theta$ fra il filo e la congiungente, dista $r = d/\sin\theta$ e contribuisce, secondo la legge di Biot-Savart, con

$$dB = \frac{\mu_0}{4\pi}\,\frac{I\,dx\,\sin\theta}{r^2}.$$

Tutti i contributi hanno la stessa direzione, perpendicolare al piano che contiene il filo e il punto, e si sommano come numeri. Per eseguire la somma conviene usare l'angolo come variabile. La posizione del tratto è $x = -d\cot\theta$, e quindi $dx = d\,d\theta/\sin^2\theta$. Sostituendo,

$$dB = \frac{\mu_0 I}{4\pi d}\sin\theta\,d\theta.$$

Per un filo infinito l'angolo va da 0 a $\pi$, e l'integrale di $\sin\theta$ su quell'intervallo vale 2. Si ottiene

$$B = \frac{\mu_0 I}{2\pi d}.$$

Edoardo osserva che per un tratto finito basta fermare l'integrale agli angoli sotto cui si vedono le due estremità: il campo vale $\mu_0 I(\cos\theta_1 - \cos\theta_2)/(4\pi d)$, e per il filo infinito i due coseni valgono 1 e −1.

## La spira sull'asse {#spira}

Si consideri ora una spira circolare di raggio $R$ nel piano $xy$, centrata nell'origine, e un punto sull'asse $z$ a quota $z$. Ogni tratto $ds$ della spira dista dal punto $r = \sqrt{R^2 + z^2}$, ed è perpendicolare alla congiungente; il suo contributo ha modulo

$$dB = \frac{\mu_0}{4\pi}\,\frac{I\,ds}{R^2 + z^2}$$

ed è perpendicolare sia al tratto sia alla congiungente. Ciascun contributo ha una parte lungo l'asse e una parte perpendicolare. Le parti perpendicolari dei tratti diametralmente opposti si cancellano, e resta soltanto la componente lungo l'asse, che è la frazione $R/\sqrt{R^2 + z^2}$ del contributo. Sommando su tutta la circonferenza, lunga $2\pi R$,

$$B(z) = \frac{\mu_0 I}{4\pi}\,\frac{2\pi R}{R^2 + z^2}\,\frac{R}{\sqrt{R^2 + z^2}} = \frac{\mu_0 I R^2}{2\,(R^2 + z^2)^{3/2}}.$$

Al centro, con $z = 0$, si ritrova $\mu_0 I/(2R)$.

## Il dipolo {#dipolo}

Lontano dalla spira, quando $z$ è molto maggiore di $R$, si può trascurare $R^2$ rispetto a $z^2$, e il campo diventa

$$B \approx \frac{\mu_0 I R^2}{2z^3} = \frac{\mu_0}{2\pi}\,\frac{I\,\pi R^2}{z^3} = \frac{\mu_0\,\mu}{2\pi z^3},$$

con $\mu = I\pi R^2 = IA$. La forma, ricorda Ngozi, è la stessa del campo elettrico di un dipolo elettrico sul suo asse, $p/(2\pi\varepsilon_0 z^3)$, con $\mu_0\mu$ al posto di $p/\varepsilon_0$. La dimostrazione dice anche quando l'approssimazione vale: a tre raggi di distanza il fattore trascurato, $(1 + R^2/z^2)^{-3/2}$, vale circa 0,85, a dieci raggi circa 0,985. Un calcolo più lungo, con i punti fuori dall'asse, mostra che il campo lontano dipende soltanto dal prodotto $IA$, qualunque sia la forma della spira; una spira quadrata e una circolare con la stessa area e la stessa corrente sono, da lontano, lo stesso dipolo.

## Fuori dall'asse {#fuori}

Edoardo chiede come si passa dal campo sull'asse a quello in un punto qualsiasi, che gli serve per il campo del pianeta. Ngozi scrive il risultato del calcolo completo, che si ottiene con la stessa legge di Biot-Savart ma con più pazienza. A distanza $r$ dal dipolo, in una direzione che forma l'angolo $\theta$ con il suo asse, il campo ha una componente radiale e una componente lungo il meridiano,

$$B_r = \frac{\mu_0\mu}{4\pi r^3}\,2\cos\theta, \qquad B_\theta = \frac{\mu_0\mu}{4\pi r^3}\sin\theta.$$

Sull'asse, con $\theta = 0$, resta la sola componente radiale, $\mu_0\mu/(2\pi r^3)$; all'equatore, con $\theta = 90°$, la sola componente meridiana, la metà. Per un pianeta conviene usare la latitudine magnetica $\lambda = 90° - \theta$. La componente radiale diventa verticale e vale $2B_0\sin\lambda$, quella meridiana diventa orizzontale e vale $B_0\cos\lambda$, con $B_0$ campo all'equatore sulla superficie. Il modulo vale $B_0\sqrt{1 + 3\sin^2\lambda}$, e l'inclinazione $I$ del campo sull'orizzonte soddisfa

$$\tan I = \frac{2B_0\sin\lambda}{B_0\cos\lambda} = 2\tan\lambda.$$

Edoardo verifica con i numeri del borgo: a 40 gradi di latitudine magnetica, con 34 microtesla all'equatore, trova un campo di circa 51 microtesla inclinato di circa 59 gradi, proprio i valori che misura la stazione. Ngozi gli fa notare che la relazione fra inclinazione e latitudine serve anche al contrario: misurando l'inclinazione magnetica registrata in una lava antica, si ricava la latitudine magnetica a cui la lava si raffreddò.

## Il solenoide come somma di spire {#solenoide}

La formula della spira permette anche di ricavare il campo di un solenoide senza la legge di Ampère. Un solenoide con $n$ spire per metro si può pensare come una pila di spire sottili: un tratto di lunghezza $dz$ contiene $n\,dz$ spire e contribuisce al campo sul suo asse come una spira percorsa dalla corrente $nI\,dz$. Sommando i contributi di tutti i tratti, con un cambio di variabile simile a quello usato per il filo, Edoardo ottiene sull'asse

$$B = \frac{\mu_0 nI}{2}\left(\cos\alpha_1 - \cos\alpha_2\right),$$

con $\alpha_1$ e $\alpha_2$ angoli sotto cui, dal punto considerato, si vedono i bordi delle due estremità rispetto all'asse. Per un solenoide infinito i due coseni valgono 1 e −1, e si ritrova $\mu_0 nI$. A un'estremità di un solenoide lungo uno dei due coseni vale zero, e il campo è la metà. Al centro di un solenoide di lunghezza $L$ e diametro $D$ si ritrova il fattore $L/\sqrt{L^2 + D^2}$ che Sigrun aveva usato per il tubo di calibrazione della stazione.

## Il momento torcente {#momento}

Ngozi disegna una spira rettangolare con lati $a$ e $b$, percorsa dalla corrente $I$, in un campo uniforme $\vec B$ parallelo al piano del foglio. La spira può ruotare attorno a un asse parallelo ai lati $a$, che sono perpendicolari al campo. Su ciascun lato di lunghezza $a$ agisce la forza $IaB$, e sui due lati le forze sono uguali e opposte, perché le correnti hanno verso opposto: la forza totale è nulla. Le due forze, però, agiscono su rette parallele distinte. Se la perpendicolare al piano della spira forma l'angolo $\theta$ con il campo, ciascuna forza ha un braccio $\tfrac{b}{2}\sin\theta$ rispetto all'asse, e il momento totale vale

$$\tau = 2\times IaB\times\frac{b}{2}\sin\theta = IabB\sin\theta = \mu B\sin\theta,$$

con $\mu = Iab$, la corrente per l'area. Sui lati $b$ le forze sono parallele all'asse di rotazione e si annullano. In forma vettoriale $\vec\tau = \vec\mu\times\vec B$. Il lavoro per ruotare la spira da $\theta$ a un angolo maggiore è l'integrale di $\tau\,d\theta$, e dà l'energia potenziale $U = -\mu B\cos\theta$: minima quando il momento è allineato con il campo, come l'ago di una bussola in equilibrio.

## La forza fra due fili {#forza}

Resta da ricavare la forza fra due fili paralleli. Il primo filo, con corrente $I_1$, produce alla distanza $d$ il campo $\mu_0 I_1/(2\pi d)$, perpendicolare al secondo filo. Sul secondo filo, con corrente $I_2$, un tratto di lunghezza $L$ subisce la forza $I_2 L B_1$, cioè

$$F = \frac{\mu_0 I_1 I_2 L}{2\pi d}.$$

Con la regola della mano destra Edoardo verifica il verso: se le correnti sono concordi, il campo del primo filo, nella posizione del secondo, è tale che $I_2\,\vec L\times\vec B_1$ punta verso il primo filo. Le correnti concordi si attraggono.

## Che cosa resta {#bilancio}

Dalla legge di Biot-Savart, integrando sull'angolo, si ricava il campo di un filo infinito, $\mu_0 I/(2\pi d)$, e di un tratto finito, $\mu_0 I(\cos\theta_1 - \cos\theta_2)/(4\pi d)$. Sull'asse di una spira le componenti perpendicolari si cancellano e resta $\mu_0 IR^2/[2(R^2 + z^2)^{3/2}]$, che lontano diventa il campo di un dipolo, $\mu_0\mu/(2\pi z^3)$, con $\mu = IA$. In un campo uniforme una spira subisce forza nulla e momento $\mu B\sin\theta$, con energia $-\mu B\cos\theta$. La forza fra due fili paralleli, $\mu_0 I_1 I_2 L/(2\pi d)$, è attrattiva per correnti concordi.

## Domande di controllo {#controllo}

::: esercizio Il tratto visto di fronte [base]
Un tratto di filo lungo 2,0 m, percorso da 10 A, è visto dal punto medio a 1,0 m di distanza. Calcola il campo con la formula dei coseni.
>>> soluzione
Gli angoli delle estremità hanno coseni $\pm1/\sqrt2$, e $B = \mu_0 I\times\sqrt2/(4\pi d) = 10^{-7}\times10\times1{,}414/1{,}0 \approx 1{,}4$ µT, contro 2,0 µT per un filo infinito.
:::

::: esercizio La bobina del satellite [medio]
Una bobina quadrata di 10 cm di lato, con 200 spire e 0,50 A, ha il momento perpendicolare a un campo di 30 µT. Quanto vale il momento torcente?
>>> soluzione
$\mu = NIA = 200\times0{,}50\times0{,}010 = 1{,}0$ A·m², e $\tau = \mu B = 1{,}0\times3{,}0\times10^{-5} = 3{,}0\times10^{-5}$ N·m.
:::

::: esercizio Il lavoro per girare la bobina [avanzato]
Quanto lavoro serve per ruotare la bobina dell'esercizio precedente dalla posizione di equilibrio, allineata con il campo, alla posizione opposta?
>>> soluzione
$W = U(\pi) - U(0) = \mu B - (-\mu B) = 2\mu B = 6{,}0\times10^{-5}$ J.
:::
