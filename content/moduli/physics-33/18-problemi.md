---
id: m18
titolo: Problemi di correnti e campi su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal cavo delle serre al satellite che oscilla attorno al campo, passando per il centro di una bobina, il solenoide di prova, le sbarre parallele, il momento di una bobina, il cavo coassiale, il toroide del sensore, i due fili, la lava inclinata, il campo in orbita, la spira vista da vicino, la corrente del nucleo, la magnetopausa in tempesta e il pianeta piccolo
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: legge di Biot-Savart; campo di un filo e di una spira; forze fra correnti; legge di Ampère; solenoidi e toroidi; momento magnetico e momento torcente; campo di dipolo; orientamento magnetico dei satelliti; campo del pianeta e variazione secolare; inversioni e paleomagnetismo; dinamo planetaria; campi e magnetosfere dei pianeti
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-b10: 68*(R/(R+1000))^3
c-mu12: 3.4e-5*(R*1000)^3/1e-7/1e22
c-i12: mu12*1e22/(pi*(3.3e6)^2)/1e9
c-m13: (2*(3.4e-5)^2/(4*pi*1e-7*3e8*1.673e-27*(7e5)^2))^(1/6)
---
## I dati {#dati}

I problemi usano la permeabilità del vuoto $\mu_0 = 4\pi\times10^{-7}$ T·m/A, per cui $\mu_0/(2\pi) = 2\times10^{-7}$ T·m/A, la massa del protone $m_p = 1{,}673\times10^{-27}$ kg e il numero di secondi in un anno, $3{,}16\times10^{7}$. Il pianeta ha un raggio di {{R|0}} km. Il campo magnetico è quello di un dipolo con circa 34 µT sulla superficie all'equatore magnetico e 68 µT ai poli; al borgo, a 40° di latitudine magnetica, vale circa 51 µT, con una componente orizzontale di 26 µT e un'inclinazione di 59°. Il nucleo ha un raggio di circa 3300 km. Il vento della stella porta di solito 100 protoni per cm³ a 400 km/s, e per il dipolo del pianeta $2B_0^2/\mu_0 \approx 1{,}84\times10^{-3}$ Pa.

## Come verificare un risultato {#verifica}

Il primo controllo riguarda l'andamento con la distanza: il campo di un filo deve calare come $1/r$, quello di due conduttori con correnti opposte come $1/r^2$, quello di un dipolo come $1/r^3$, e dentro un solenoide non deve dipendere dalla posizione. Se raddoppiando la distanza il risultato non cambia nel modo previsto, la formula usata è sbagliata. Il secondo controllo riguarda i versi: la mano destra deve dare lo stesso verso del campo che si ottiene dal prodotto vettoriale, e due correnti concordi devono attrarsi. Il terzo riguarda gli ordini di grandezza: una corrente domestica di pochi ampere produce a qualche centimetro campi di decine di microtesla, simili a quello di un pianeta; un solenoide da laboratorio arriva a millitesla; campi di decine di tesla richiedono magneti superconduttori o impulsivi, e un risultato di quel tipo per una bobina comune segnala un errore di unità.

## Livello base {#base}

::: esercizio Il cavo delle serre [base]
Un conduttore porta 120 A. Quale campo produce a 15 cm? Come si confronta con la componente orizzontale del campo del pianeta?
>>> soluzione
$B = 2\times10^{-7}\times120/0{,}15 = 1{,}6\times10^{-4}$ T, cioè 160 µT, circa sei volte i 26 µT orizzontali del pianeta.
:::

::: esercizio Il centro della bobina [base]
Una bobina piatta di 50 spire, con 10 cm di raggio, è percorsa da 2,0 A. Quale campo produce nel suo centro?
>>> soluzione
$B = N\mu_0 I/(2R) = 50\times4\pi\times10^{-7}\times2{,}0/0{,}20 \approx 6{,}3\times10^{-4}$ T.
:::

::: esercizio Il solenoide di prova [base]
Un solenoide ha 800 spire per metro ed è percorso da 1,5 A. Quale campo c'è al suo interno, lontano dalle estremità?
>>> soluzione
$B = \mu_0 nI = 4\pi\times10^{-7}\times800\times1{,}5 \approx 1{,}5\times10^{-3}$ T.
:::

::: esercizio Le sbarre concordi [base]
Due sbarre lunghe 2,0 m, a 8,0 cm l'una dall'altra, portano ciascuna 600 A nello stesso verso. Quale forza si esercitano, e in quale verso?
>>> soluzione
$F = 2\times10^{-7}\times600^2\times2{,}0/0{,}080 = 1{,}8$ N, attrattiva perché le correnti sono concordi.
:::

::: esercizio Il momento della bobina [base]
Una bobina quadrata di 20 cm di lato, con 100 spire e 0,30 A, ha il momento perpendicolare alla componente orizzontale del campo, 26 µT. Calcola il momento magnetico e il momento torcente.
>>> soluzione
$\mu = NIA = 100\times0{,}30\times0{,}040 = 1{,}2$ A·m², e $\tau = \mu B = 1{,}2\times2{,}6\times10^{-5} \approx 3{,}1\times10^{-5}$ N·m.
:::

## Livello medio {#medio}

::: esercizio Il cavo coassiale [medio]
Un cavo coassiale ha un conduttore centrale di 2,0 mm di raggio, che porta 10 A distribuiti in modo uniforme, e un tubo esterno, da 6,0 a 7,0 mm, che riporta la stessa corrente. Quanto vale il campo a 1,0 mm, a 4,0 mm e a 10 mm dall'asse?
>>> soluzione
A 1,0 mm, dentro il conduttore, $B = 2\times10^{-7}\times10\times0{,}0010/(0{,}0020)^2 = 5{,}0\times10^{-4}$ T. A 4,0 mm, fra i conduttori, $2\times10^{-7}\times10/0{,}0040 = 5{,}0\times10^{-4}$ T. A 10 mm la corrente racchiusa è nulla, e il campo anche.
:::

::: esercizio Il toroide del sensore [medio]
Un toroide di 500 spire, con raggio interno 2,0 cm e raggio esterno 3,0 cm, è percorso da 0,20 A. Fra quali valori varia il campo al suo interno?
>>> soluzione
$B = \mu_0 NI/(2\pi r) = 2\times10^{-7}\times500\times0{,}20/r$: $1{,}0\times10^{-3}$ T a 2,0 cm e $6{,}7\times10^{-4}$ T a 3,0 cm.
:::

::: esercizio I due fili a mezza strada [medio]
Due fili paralleli distano 20 cm e portano 50 A ciascuno. Quale campo c'è a metà strada se le correnti sono opposte, e quale se sono concordi?
>>> soluzione
Con correnti opposte i due campi hanno lo stesso verso: $2\times2\times10^{-7}\times50/0{,}10 = 2{,}0\times10^{-4}$ T. Con correnti concordi i campi si cancellano, e il campo è nullo.
:::

::: esercizio La lava inclinata [medio]
Una colata di lava del pianeta conserva una magnetizzazione inclinata di 40° sull'orizzonte. A quale latitudine magnetica si trovava quando si raffreddò, se il campo era di dipolo?
>>> soluzione
Da $\tan I = 2\tan\lambda$ si ha $\tan\lambda = \tan40°/2 \approx 0{,}42$, cioè $\lambda \approx 23°$.
:::

::: esercizio Il campo in orbita [medio]
Quale campo misura un satellite che passa a 1000 km di quota sopra il polo magnetico del pianeta?
>>> soluzione
Sull'asse il campo vale $68\ \mu\text{T}\times[R_p/(R_p + 1000\ \text{km})]^3$, circa {{b10|1}} µT.
:::

## Livello avanzato {#avanzato}

::: esercizio La spira vista da vicino [avanzato]
Confronta il campo sull'asse di una spira a una distanza dal centro pari a due raggi con quello previsto dall'approssimazione di dipolo. Di quanto sbaglia l'approssimazione?
>>> soluzione
Il campo esatto vale $\mu_0 IR^2/[2(5R^2)^{3/2}] = (\mu_0 I/2R)\times5^{-3/2} \approx 0{,}089\,\mu_0 I/(2R)$; il dipolo dà $\mu_0 IR^2/(2\times8R^3) = 0{,}125\,\mu_0 I/(2R)$. L'approssimazione sovrastima il campo di circa il 40 per cento.
:::

::: esercizio La corrente del nucleo [avanzato]
Dal campo equatoriale di 34 µT ricava il momento di dipolo del pianeta, $\mu = 4\pi B_0R_p^3/\mu_0$, e la corrente che dovrebbe percorrere una spira grande come il nucleo per produrlo.
>>> soluzione
Il momento vale circa {{mu12|2}} × 10²² A·m². Una spira di 3300 km di raggio ha un'area di $\pi\times(3{,}3\times10^{6})^2 \approx 3{,}4\times10^{13}$ m², e la corrente vale circa {{i12|1}} × 10⁹ A.
:::

::: esercizio La magnetopausa in tempesta [avanzato]
Durante una tempesta il vento della stella arriva con 300 protoni per cm³ a 700 km/s. Dove si sposta la magnetopausa?
>>> soluzione
La pressione dinamica vale $3\times10^{8}\times1{,}673\times10^{-27}\times(7\times10^{5})^2 \approx 2{,}5\times10^{-7}$ Pa, e la magnetopausa si trova a $(1{,}84\times10^{-3}/2{,}5\times10^{-7})^{1/6}$, circa {{m13|1}} raggi planetari.
:::

::: esercizio Il pianeta piccolo [avanzato]
Un pianeta piccolo ha un nucleo di ferro di 1000 km di raggio, con conducibilità $10^{6}$ S/m. In quanto tempo si spegnerebbe il suo campo senza dinamo? Confrontalo con quello di {{pianeta}}.
>>> soluzione
$\tau = \mu_0\sigma L^2/\pi^2 = 4\pi\times10^{-7}\times10^{6}\times10^{12}/\pi^2 \approx 1{,}27\times10^{11}$ s, circa 4000 anni. Il tempo va come il quadrato del raggio: con un nucleo 3,3 volte più grande, su {{pianeta}} è circa undici volte più lungo, circa 44 000 anni.
:::

::: esercizio Il satellite che oscilla [avanzato]
Un satellite con un magnete permanente di momento 1,0 A·m² e momento d'inerzia 0,020 kg·m² oscilla attorno alla direzione del campo, 27 µT. Per piccoli angoli il momento di richiamo vale $\mu B\theta$. Quale periodo ha l'oscillazione?
>>> soluzione
È un pendolo di torsione con costante $\mu B$: $T = 2\pi\sqrt{I/(\mu B)} = 2\pi\sqrt{0{,}020/2{,}7\times10^{-5}} \approx 2\pi\times27{,}2 \approx 170$ s.
:::
