---
id: m07
titolo: La deriva dei campi incrociati
sottotitolo: Dimostrazione scritta sulle terrazze di Norqua, fra le vasche di travertino di una sorgente, per provare che in un campo uniforme la traiettoria è proprio un cerchio, che il periodo dipende soltanto dal rapporto fra carica e massa e che in campi elettrico e magnetico incrociati ogni carica, positiva o negativa, leggera o pesante, deriva alla stessa velocità E/B
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:travertino
concetti: forza di Lorentz; frequenza di ciclotrone; moto elicoidale; selettore di velocità; effetto Hall
fonti: Libro della galassia, capitolo «Particelle cariche nei campi magnetici», paragrafi «Il campo magnetico e la forza di Lorentz», «Campi incrociati: l'elettrone di Thomson», «L'effetto Hall» e «Moto circolare: raggio e frequenza di ciclotrone»
c-vg: 1.673e-27*g/(1.602e-19*1.7e-5)*1000
---
Le terrazze di Norqua sono una scalinata di vasche bianche di travertino, depositate in migliaia di anni dall'acqua calcarea di una sorgente che scende dal fianco di una collina, a una giornata di navetta da {{colonia}}. Ascanio Ferrucci e Leandro Bassetti vi si fermano durante il viaggio verso l'hangar orbitale. Ascanio ha con sé il progetto di un propulsore a effetto Hall, e vuole che Leandro capisca il moto che fa funzionare quel motore. Prima, però, gli chiede di dimostrare con carta e matita tre cose che finora ha accettato sulla fiducia.

## Il cerchio {#cerchio}

Il campo $\vec B$ sia uniforme e diretto lungo l'asse $z$, e la carica $q$ di massa $m$ si muova nel piano $xy$. Le componenti della forza $q\,\vec v\times\vec B$ sono $qv_yB$ lungo $x$ e $-qv_xB$ lungo $y$. Con la pulsazione $\omega = qB/m$ le equazioni del moto diventano

$$\frac{dv_x}{dt} = \omega v_y, \qquad \frac{dv_y}{dt} = -\omega v_x.$$

Moltiplicando la prima per $v_x$, la seconda per $v_y$ e sommando, si ottiene $\tfrac{d}{dt}(v_x^2 + v_y^2) = 0$: il modulo della velocità resta costante, come atteso da una forza che compie lavoro nullo. Derivando ancora la prima equazione e sostituendo la seconda si trova

$$\frac{d^2v_x}{dt^2} = -\omega^2 v_x,$$

l'equazione di un'oscillazione armonica. Le soluzioni sono $v_x = v\cos\omega t$ e $v_y = -v\sin\omega t$, e integrando una volta si trovano le coordinate, $x = x_0 + (v/\omega)\sin\omega t$ e $y = y_0 + (v/\omega)\cos\omega t$. È un cerchio di centro $(x_0, y_0)$ e raggio $v/\omega = mv/(qB)$, percorso in senso orario per una carica positiva con il campo uscente dal foglio. Il periodo $2\pi/\omega = 2\pi m/(qB)$ non contiene la velocità.

## L'elica {#elica}

Lungo $z$ la forza è nulla, perché $\vec v\times\vec B$ è perpendicolare a $\vec B$: quindi $v_z$ resta costante e $z = z_0 + v_z t$. Il moto completo è la composizione del cerchio nel piano $xy$ con un moto uniforme lungo $z$, un'elica di raggio $mv_\perp/(qB)$ e passo $2\pi v_z/\omega$. Leandro osserva che la dimostrazione vale per qualunque carica e qualunque velocità, purché il campo sia uniforme: tutte le complicazioni dello spazio, dagli specchi alle derive, nascono dove il campo cambia da un punto all'altro.

## I campi incrociati {#incrociati}

Ascanio aggiunge un campo elettrico uniforme $\vec E$ lungo l'asse $y$, perpendicolare al campo magnetico. Ora le equazioni sono più complicate, e Ascanio suggerisce un trucco: cambiare sistema di riferimento. Si osservi il moto da un sistema che si muove con velocità costante $\vec v_d$. In quel sistema la carica ha velocità $\vec v' = \vec v - \vec v_d$, e la forza, che a velocità piccole rispetto a quella della luce è la stessa nei due sistemi, si scrive

$$\vec F = q\left(\vec E + \vec v_d\times\vec B\right) + q\,\vec v'\times\vec B.$$

Il primo termine si annulla se si sceglie $\vec v_d$ in modo che $\vec v_d\times\vec B = -\vec E$. Con $\vec E$ lungo $y$ e $\vec B$ lungo $z$, basta prendere $\vec v_d$ lungo $x$ con modulo

$$v_d = \frac{E}{B}.$$

In questo sistema resta soltanto la forza magnetica, e la carica percorre un cerchio. Nel sistema di partenza il cerchio viene trascinato lungo $x$ alla velocità $E/B$, e la traiettoria diventa una cicloide, la curva che descrive un punto sul bordo di una ruota che rotola.

## Una velocità per tutti {#tutti}

Leandro guarda il risultato e nota la cosa che Ascanio voleva fargli notare: la velocità di deriva $E/B$ non contiene né la carica né la massa. Un elettrone e un protone, messi negli stessi campi incrociati, girano in versi opposti su cerchi di raggi diversissimi, e il centro dei loro cerchi si sposta nella stessa direzione, alla stessa velocità. Il selettore di Thomson è il caso particolare di una carica che entra con velocità iniziale proprio uguale a $E/B$: nel sistema in moto è ferma, e nel sistema del laboratorio procede in linea retta senza girare.

In generale, una forza costante $\vec F$ qualunque, applicata a una carica in un campo magnetico, produce una deriva $\vec v_d = \vec F\times\vec B/(qB^2)$. Per la forza elettrica, $\vec F = q\vec E$, la carica si semplifica. Per la gravità, $\vec F = m\vec g$, la carica resta, e ioni ed elettroni derivano in versi opposti: le loro derive formano una corrente. Leandro collega il risultato alle fasce di radiazione, dove le derive dovute al campo non uniforme portano i protoni da una parte e gli elettroni dall'altra.

## La deriva del peso {#peso}

Leandro prova la formula generale con la gravità di {{pianeta}}. Un protone nel campo della base subisce il proprio peso $m_pg$, verticale. Per la deriva conta soltanto la componente del campo perpendicolare alla gravità, cioè quella orizzontale, circa 17 microtesla, e la deriva vale $m_pg/(eB_h)$. Leandro ottiene circa {{vg|1}} millimetri al secondo, e per un elettrone una velocità 1836 volte minore, nel verso opposto. La deriva gravitazionale esiste, ma per particelle così leggere è trascurabile accanto a quelle prodotte dai campi elettrici e dalla forma del campo magnetico. Diventa importante per granelli di polvere carichi negli anelli dei pianeti giganti, dove la carica specifica è piccola e la gravità del pianeta grande, e la polvere segue orbite che non sono più quelle di Keplero.

## Il propulsore {#propulsore}

Ascanio apre il progetto. In un propulsore a effetto Hall un campo elettrico assiale accelera gli ioni di xeno verso l'uscita, e un campo magnetico radiale, prodotto da bobine attorno a un canale anulare, intrappola gli elettroni. Gli elettroni, leggeri, girano attorno al campo su cerchi minuscoli e derivano alla velocità $E/B$ lungo il canale, in direzione azimutale, perpendicolare a entrambi i campi. Il canale è un anello chiuso, e gli elettroni vi circolano senza uscire: formano una corrente circolare, la corrente di Hall, che dà il nome al propulsore. Lungo il loro percorso urtano gli atomi di xeno e li ionizzano. Gli ioni, circa duecentoquarantamila volte più pesanti degli elettroni, hanno raggi di Larmor molto più grandi del canale, e il campo magnetico li devia appena: escono quasi diritti, accelerati dal campo elettrico, a decine di chilometri al secondo.

Con un campo elettrico di 20 mila volt al metro e un campo magnetico di 20 millitesla, Leandro calcola una deriva di un milione di metri al secondo. Ascanio conferma l'ordine di grandezza e aggiunge che è proprio la separazione fra le due specie, elettroni guidati dal campo e ioni quasi liberi, a rendere efficiente il motore.

## Che cosa resta {#bilancio}

Le equazioni della forza magnetica in un campo uniforme sono quelle di un oscillatore armonico per le componenti della velocità: la traiettoria è un cerchio di raggio $mv/(qB)$ percorso con pulsazione $qB/m$, e una componente lungo il campo, che resta costante, lo trasforma in un'elica. Con un campo elettrico perpendicolare, in un sistema che si muove a $E/B$ resta un cerchio, e nel laboratorio la carica deriva a $E/B$ in direzione perpendicolare ai due campi, qualunque siano carica e massa. Su questa deriva si basano il selettore di Thomson e il propulsore a effetto Hall.

## Domande di controllo {#controllo}

::: esercizio La pulsazione [base]
Calcola la pulsazione di ciclotrone $\omega = eB/m$ di un protone in un campo di 0,10 T e il raggio del cerchio per una velocità di $1{,}0\times10^{6}$ m/s.
>>> soluzione
$\omega = 9{,}58\times10^{7}\times0{,}10 \approx 9{,}6\times10^{6}$ rad/s; $r = v/\omega \approx 1{,}0\times10^{6}/9{,}6\times10^{6} \approx 0{,}10$ m.
:::

::: esercizio La deriva [medio]
In un canale il campo elettrico vale $2{,}0\times10^{4}$ V/m e il campo magnetico 20 mT, perpendicolari fra loro. Quanto vale la velocità di deriva degli elettroni? E quella degli ioni, se fossero ugualmente guidati dal campo?
>>> soluzione
$v_d = E/B = 2{,}0\times10^{4}/0{,}020 = 1{,}0\times10^{6}$ m/s, uguale per elettroni e ioni nella stessa direzione: la deriva non dipende dalla carica né dalla massa.
:::

::: esercizio La cicloide [avanzato]
Una carica parte ferma in campi incrociati $E$ e $B$. Mostra che la sua velocità massima vale $2E/B$ e che la massima distanza dal punto di partenza, nella direzione del campo elettrico, vale $2mE/(qB^2)$.
>>> soluzione
Nel sistema in moto a $E/B$ la carica parte con velocità $E/B$ e percorre un cerchio di raggio $r = m(E/B)/(qB) = mE/(qB^2)$. Nel laboratorio la velocità è la somma della velocità sul cerchio e di quella di deriva, e vale al massimo $2E/B$ quando le due sono parallele. Il punto più lontano lungo $\vec E$ dista un diametro, $2mE/(qB^2)$.
:::
