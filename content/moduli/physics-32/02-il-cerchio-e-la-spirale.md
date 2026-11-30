---
id: m02
titolo: Il cerchio e la spirale
sottotitolo: Capitolo di campo nella stazione di Vasol, dove un magnetometro registra giorno e notte le variazioni del campo del pianeta e i dati di un satellite misurano il vento della stella, per capire perché una carica in un campo uniforme gira con un periodo indipendente dalla velocità, come una componente lungo il campo trasforma il cerchio in un'elica, che cos'è la rigidità magnetica e dove il campo del pianeta ferma il vento
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: frequenza di ciclotrone; raggio di Larmor; moto elicoidale; rigidità magnetica; vento stellare e magnetosfera
fonti: Libro della galassia, capitolo «Particelle cariche nei campi magnetici», paragrafi «Moto circolare: raggio e frequenza di ciclotrone», «Spirali e rigidità magnetica» e «Il vento solare e la magnetosfera»
c-fe: 1.759e11*42e-6/(2*pi)/1e6
c-fp: 9.579e7*42e-6/(2*pi)
c-rl: 1.673e-27*4.2e5/(1.602e-19*2.8e-8)/1e3
c-mp: (2*(2.6e-5)^2/(4*pi*1e-7*35e6*1.673e-27*(4.2e5)^2))^(1/6)
c-mpk: mp*R/1000
c-dh: dayH
---
## La stazione sul promontorio {#stazione}

La stazione di Vasol sta su un promontorio di roccia nuda, lontana dai cavi e dalle macchine di {{colonia}}, che con le loro correnti disturberebbero le misure. Ginevra Montaldi vi accompagna Leandro Bassetti in un pomeriggio senza vento. In una capanna interrata, su un pilastro di pietra, c'è il magnetometro: tre bobine avvolte attorno a nuclei di lega magnetica, orientate lungo tre direzioni perpendicolari, che misurano le tre componenti del campo con la precisione di un decimo di nanotesla. Sullo schermo scorre la registrazione dell'ultimo giorno del pianeta, lungo {{dh|1}} ore. Il campo vale circa 42 microtesla e oscilla di poche decine di nanotesla, con un andamento che si ripete ogni giorno. Accanto, un secondo schermo riceve i dati del satellite che la base tiene fuori dalla magnetosfera, sulla linea fra il pianeta e la stella: la velocità del vento stellare, la sua densità e il campo magnetico che trasporta.

## Il periodo che non cambia {#periodo}

Ginevra riprende il cerchio visto nell'aula. Una carica con velocità perpendicolare a un campo uniforme percorre un cerchio di raggio $r = mv/(|q|B)$. Dividendo la lunghezza del cerchio per la velocità si ottiene la durata di un giro:

$$T = \frac{2\pi r}{v} = \frac{2\pi m}{|q|B}.$$

La velocità è scomparsa. Una particella più veloce percorre un cerchio più grande, in proporzione esatta alla sua velocità, e impiega lo stesso tempo di una più lenta. La frequenza corrispondente,

$$f = \frac{|q|B}{2\pi m},$$

si chiama **frequenza di ciclotrone** e dipende soltanto dal rapporto fra carica e massa e dal campo. Per un elettrone vale circa 28 gigahertz per tesla, per un protone 15,2 megahertz per tesla. Leandro calcola i valori nel campo della stazione: un elettrone gira circa {{fe|2}} milioni di volte al secondo, un protone circa {{fp|0}} volte. La frequenza di ciclotrone degli elettroni cade nella banda delle onde radio medie, e in certi plasmi gli elettroni che girano emettono proprio a quella frequenza; su Giove, dove il campo vicino alle nubi è una trentina di volte più intenso del campo terrestre, l'emissione arriva a decine di megahertz.

## Raggi grandi e raggi piccoli {#raggi}

Il raggio di Larmor, invece, dipende dalla quantità di moto. Ginevra mostra a Leandro i dati del satellite: il vento della stella soffia oggi a 420 chilometri al secondo, con circa 35 protoni per centimetro cubo e un campo di 28 nanotesla. Un protone con quella velocità, perpendicolare al campo, percorre cerchi di circa {{rl|0}} chilometri di raggio. Un elettrone alla stessa velocità, con una massa 1836 volte minore, percorre cerchi di meno di cento metri. Nel campo della stazione, circa millecinquecento volte più intenso, lo stesso protone girerebbe su un cerchio di un centinaio di metri. Leandro osserva che i raggi sono piccoli rispetto alle distanze del sistema planetario, e Ginevra ne trae la conseguenza principale: nello spazio le particelle cariche restano legate alle linee del campo, attorno a cui girano strette, e possono allontanarsene soltanto di pochi raggi di Larmor.

## L'elica {#elica}

Una particella che si muove obliquamente rispetto al campo ha una velocità che si può scomporre in due parti. La componente parallela al campo, $v_\parallel$, resta costante, perché il campo esercita forza soltanto perpendicolarmente a se stesso. La componente perpendicolare, $v_\perp$, produce il moto circolare. La combinazione dei due moti è un'**elica** avvolta attorno alla linea di campo, come il filetto di una vite. Il raggio dell'elica dipende dalla sola componente perpendicolare,

$$r = \frac{m v_\perp}{|q|B},$$

e il passo, la distanza percorsa lungo il campo in un giro, vale $p = v_\parallel T$. L'angolo $\alpha$ fra la velocità e il campo si chiama **angolo di passo**: con $\alpha$ vicino a 90 gradi l'elica è quasi un cerchio, con $\alpha$ piccolo è una spirale molto allungata. Leandro disegna sul quaderno una molla tirata e una molla compressa, e Ginevra approva: le linee del campo fanno da binari, e lungo di esse le particelle scorrono libere.

## La rigidità magnetica {#rigidita}

Nello spazio si incontrano particelle di ogni tipo, dagli elettroni ai nuclei di ferro, con energie che vanno da pochi elettronvolt a miliardi di miliardi di elettronvolt. Per confrontarle si usa la **rigidità magnetica**, il rapporto fra la quantità di moto e la carica, espresso in volt moltiplicando per la velocità della luce:

$$R = \frac{pc}{|q|}.$$

Il raggio di Larmor si scrive allora $r = R/(cB)$: due particelle con la stessa rigidità seguono la stessa traiettoria in qualunque campo magnetico, anche se hanno masse e cariche diverse. Un nucleo di elio con il doppio della quantità di moto di un protone e il doppio della carica curva esattamente come il protone. Ginevra scrive alla lavagna il valore per un protone con un'energia cinetica di un gigaelettronvolt, circa 1,7 gigavolt, e Leandro calcola il suo raggio nel vento della stella: con 28 nanotesla, circa duecentomila chilometri. Un raggio così supera di molto le dimensioni della magnetosfera del pianeta, e i raggi cosmici di quell'energia non seguono le linee del campo come i protoni lenti del vento.

## Il vento della stella {#vento}

Il vento che il satellite misura nasce nella corona della stella, l'atmosfera esterna a più di un milione di kelvin, che come la corona del Sole non riesce a restare legata alla stella e si espande nello spazio. Nel 1958 Eugene Parker previde questo flusso per il Sole e mostrò che doveva diventare supersonico; nel 1962 la sonda Mariner 2 lo misurò direttamente. Il plasma del vento conduce l'elettricità così bene che le particelle e le linee del campo si muovono insieme, come se il campo fosse congelato nel plasma: la stella, ruotando, avvolge le linee in una spirale, e il vento le trascina fino al pianeta. La stella di {{pianeta}} è più piccola e meno luminosa del Sole, e il suo vento, alla distanza del pianeta, ha velocità simili a quelle del vento solare vicino alla Terra e una densità parecchie volte maggiore, perché il pianeta orbita molto più vicino.

## Dove il vento si ferma {#magnetopausa}

Il campo del pianeta devia il vento e scava nello spazio una cavità, la **magnetosfera**. Il suo confine verso la stella, la magnetopausa, si trova dove la pressione del vento uguaglia la pressione magnetica del campo planetario. La pressione dinamica del vento vale $\rho v^2$, con $\rho$ densità di massa; la pressione magnetica vale $B^2/(2\mu_0)$. Il campo di un dipolo cala come il cubo della distanza, $B = B_0 (R_p/r)^3$, con $B_0$ campo all'equatore magnetico sulla superficie, e sul confine le correnti della magnetopausa lo raddoppiano all'incirca. Uguagliando le due pressioni si ottiene

$$\frac{r_{\rm mp}}{R_p} = \left(\frac{2B_0^2}{\mu_0\rho v^2}\right)^{1/6}.$$

Ginevra inserisce i valori del pianeta, con $B_0$ di circa 26 microtesla all'equatore e i dati del satellite, e Leandro ottiene circa {{mpk|0}} mila chilometri, pari a {{mp|1}} raggi planetari. Per la Terra lo stesso calcolo dà circa dieci raggi terrestri. Leandro nota l'esponente: per spingere la magnetopausa alla metà della distanza, la pressione del vento dovrebbe crescere di sessantaquattro volte. La magnetosfera resiste bene alle raffiche, e si comprime sul serio soltanto nelle tempeste più violente.

## Perché il pianeta tiene l'aria {#aria}

Dentro la magnetopausa i protoni del vento, con raggi di Larmor di qualche centinaio di chilometri, scivolano attorno alla magnetosfera seguendo le linee di campo e raramente arrivano all'atmosfera. Ginevra ricorda a Leandro il caso di Marte, che ha perso il suo campo globale circa quattro miliardi di anni fa: il vento solare vi tocca direttamente l'alta atmosfera e ne strappa ioni, e la sonda MAVEN, in orbita dal 2014, ha mostrato che questa fuga ha contribuito ad assottigliare l'atmosfera marziana. Il campo di {{pianeta}} protegge la sua aria densa da una stella vicina e dal suo vento fitto. Per questo, dice Ginevra, la stazione di Vasol sorveglia il campo con la stessa cura con cui sorveglia le piogge.

## Riassunto {#riassunto}

In un campo uniforme una carica con velocità perpendicolare gira con periodo $2\pi m/(|q|B)$ e frequenza di ciclotrone $|q|B/(2\pi m)$, indipendenti dalla velocità; il raggio di Larmor $mv/(|q|B)$ cresce invece con la quantità di moto. Con una componente parallela, che resta costante, il moto diventa un'elica di raggio $mv_\perp/(|q|B)$ e passo $v_\parallel T$; l'angolo fra velocità e campo è l'angolo di passo. La rigidità $R = pc/|q|$ fissa la traiettoria indipendentemente da massa e carica, con $r = R/(cB)$. Il vento della stella trasporta un campo congelato nel plasma; la magnetopausa sta dove la pressione $\rho v^2$ uguaglia la pressione magnetica del dipolo, a circa {{mp|1}} raggi planetari.

## Domande di controllo {#controllo}

::: esercizio La frequenza del protone [base]
Quanto vale la frequenza di ciclotrone di un protone in un campo di 28 nT? Quanto dura un giro?
>>> soluzione
$f = 15{,}2\times10^{6}\times2{,}8\times10^{-8} \approx 0{,}43$ Hz, e un giro dura $1/f \approx 2{,}3$ s.
:::

::: esercizio L'elica dell'elettrone [medio]
Un elettrone a $2{,}0\times10^{6}$ m/s si muove con un angolo di passo di 45° in un campo di 42 µT. Calcola il raggio e il passo dell'elica.
>>> soluzione
$\omega = (e/m_e)B = 1{,}759\times10^{11}\times4{,}2\times10^{-5} \approx 7{,}39\times10^{6}$ rad/s. Il raggio vale $v\sin45°/\omega \approx 1{,}41\times10^{6}/7{,}39\times10^{6} \approx 0{,}19$ m; il periodo $2\pi/\omega \approx 8{,}5\times10^{-7}$ s, e il passo $v\cos45°\,T \approx 1{,}2$ m.
:::

::: esercizio La magnetopausa in tempesta [avanzato]
Durante una tempesta il vento della stella arriva a 750 km/s con 90 protoni per cm³. Di quanto cresce la pressione dinamica rispetto ai valori di oggi, 420 km/s e 35 protoni per cm³, e dove si sposta la magnetopausa?
>>> soluzione
Il rapporto delle pressioni è $(90/35)\times(750/420)^2 \approx 2{,}57\times3{,}19 \approx 8{,}2$. La distanza cala come la potenza $-1/6$ della pressione: $8{,}2^{-1/6} \approx 0{,}70$, e la magnetopausa scende da circa {{mp|1}} a circa 4,8 raggi planetari.
:::
