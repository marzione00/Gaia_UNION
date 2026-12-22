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

::: figura libro-elica
{"w":760,"h":270,"items":[{"t":"arrow","p":[40,150,720,150],"c":"muted","w":1.6,"head":9},{"t":"text","p":[725,154],"s":"B","c":"muted","size":13,"a":"start"},{"t":"poly","pts":[[70.0,95.0],[71.8,95.3],[73.7,96.2],[75.5,97.7],[77.3,99.8],[79.2,102.4],[81.0,105.5],[82.8,109.1],[84.7,113.2],[86.5,117.7],[88.3,122.5],[90.2,127.6],[92.0,133.0],[93.8,138.6],[95.7,144.3],[97.5,150.0],[99.3,155.7],[101.2,161.4],[103.0,167.0],[104.8,172.4],[106.7,177.5],[108.5,182.3],[110.3,186.8],[112.2,190.9],[114.0,194.5],[115.8,197.6],[117.7,200.2],[119.5,202.3],[121.3,203.8],[123.2,204.7],[125.0,205.0]],"c":"force2","w":2.2},{"t":"poly","pts":[[125.0,205.0],[126.8,204.7],[128.7,203.8],[130.5,202.3],[132.3,200.2],[134.2,197.6],[136.0,194.5],[137.8,190.9],[139.7,186.8],[141.5,182.3],[143.3,177.5],[145.2,172.4],[147.0,167.0],[148.8,161.4],[150.7,155.7],[152.5,150.0],[154.3,144.3],[156.2,138.6],[158.0,133.0],[159.8,127.6],[161.7,122.5],[163.5,117.7],[165.3,113.2],[167.2,109.1],[169.0,105.5],[170.8,102.4],[172.7,99.8],[174.5,97.7],[176.3,96.2],[178.2,95.3],[180.0,95.0]],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[180.0,95.0],[181.8,95.3],[183.7,96.2],[185.5,97.7],[187.3,99.8],[189.2,102.4],[191.0,105.5],[192.8,109.1],[194.7,113.2],[196.5,117.7],[198.3,122.5],[200.2,127.6],[202.0,133.0],[203.8,138.6],[205.7,144.3],[207.5,150.0],[209.3,155.7],[211.2,161.4],[213.0,167.0],[214.8,172.4],[216.7,177.5],[218.5,182.3],[220.3,186.8],[222.2,190.9],[224.0,194.5],[225.8,197.6],[227.7,200.2],[229.5,202.3],[231.3,203.8],[233.2,204.7],[235.0,205.0]],"c":"force2","w":2.2},{"t":"poly","pts":[[235.0,205.0],[236.8,204.7],[238.7,203.8],[240.5,202.3],[242.3,200.2],[244.2,197.6],[246.0,194.5],[247.8,190.9],[249.7,186.8],[251.5,182.3],[253.3,177.5],[255.2,172.4],[257.0,167.0],[258.8,161.4],[260.7,155.7],[262.5,150.0],[264.3,144.3],[266.2,138.6],[268.0,133.0],[269.8,127.6],[271.7,122.5],[273.5,117.7],[275.3,113.2],[277.2,109.1],[279.0,105.5],[280.8,102.4],[282.7,99.8],[284.5,97.7],[286.3,96.2],[288.2,95.3],[290.0,95.0]],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[290.0,95.0],[291.8,95.3],[293.7,96.2],[295.5,97.7],[297.3,99.8],[299.2,102.4],[301.0,105.5],[302.8,109.1],[304.7,113.2],[306.5,117.7],[308.3,122.5],[310.2,127.6],[312.0,133.0],[313.8,138.6],[315.7,144.3],[317.5,150.0],[319.3,155.7],[321.2,161.4],[323.0,167.0],[324.8,172.4],[326.7,177.5],[328.5,182.3],[330.3,186.8],[332.2,190.9],[334.0,194.5],[335.8,197.6],[337.7,200.2],[339.5,202.3],[341.3,203.8],[343.2,204.7],[345.0,205.0]],"c":"force2","w":2.2},{"t":"poly","pts":[[345.0,205.0],[346.8,204.7],[348.7,203.8],[350.5,202.3],[352.3,200.2],[354.2,197.6],[356.0,194.5],[357.8,190.9],[359.7,186.8],[361.5,182.3],[363.3,177.5],[365.2,172.4],[367.0,167.0],[368.8,161.4],[370.7,155.7],[372.5,150.0],[374.3,144.3],[376.2,138.6],[378.0,133.0],[379.8,127.6],[381.7,122.5],[383.5,117.7],[385.3,113.2],[387.2,109.1],[389.0,105.5],[390.8,102.4],[392.7,99.8],[394.5,97.7],[396.3,96.2],[398.2,95.3],[400.0,95.0]],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[400.0,95.0],[401.8,95.3],[403.7,96.2],[405.5,97.7],[407.3,99.8],[409.2,102.4],[411.0,105.5],[412.8,109.1],[414.7,113.2],[416.5,117.7],[418.3,122.5],[420.2,127.6],[422.0,133.0],[423.8,138.6],[425.7,144.3],[427.5,150.0],[429.3,155.7],[431.2,161.4],[433.0,167.0],[434.8,172.4],[436.7,177.5],[438.5,182.3],[440.3,186.8],[442.2,190.9],[444.0,194.5],[445.8,197.6],[447.7,200.2],[449.5,202.3],[451.3,203.8],[453.2,204.7],[455.0,205.0]],"c":"force2","w":2.2},{"t":"poly","pts":[[455.0,205.0],[456.8,204.7],[458.7,203.8],[460.5,202.3],[462.3,200.2],[464.2,197.6],[466.0,194.5],[467.8,190.9],[469.7,186.8],[471.5,182.3],[473.3,177.5],[475.2,172.4],[477.0,167.0],[478.8,161.4],[480.7,155.7],[482.5,150.0],[484.3,144.3],[486.2,138.6],[488.0,133.0],[489.8,127.6],[491.7,122.5],[493.5,117.7],[495.3,113.2],[497.2,109.1],[499.0,105.5],[500.8,102.4],[502.7,99.8],[504.5,97.7],[506.3,96.2],[508.2,95.3],[510.0,95.0]],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[510.0,95.0],[511.8,95.3],[513.7,96.2],[515.5,97.7],[517.3,99.8],[519.2,102.4],[521.0,105.5],[522.8,109.1],[524.7,113.2],[526.5,117.7],[528.3,122.5],[530.2,127.6],[532.0,133.0],[533.8,138.6],[535.7,144.3],[537.5,150.0],[539.3,155.7],[541.2,161.4],[543.0,167.0],[544.8,172.4],[546.7,177.5],[548.5,182.3],[550.3,186.8],[552.2,190.9],[554.0,194.5],[555.8,197.6],[557.7,200.2],[559.5,202.3],[561.3,203.8],[563.2,204.7],[565.0,205.0]],"c":"force2","w":2.2},{"t":"poly","pts":[[565.0,205.0],[566.8,204.7],[568.7,203.8],[570.5,202.3],[572.3,200.2],[574.2,197.6],[576.0,194.5],[577.8,190.9],[579.7,186.8],[581.5,182.3],[583.3,177.5],[585.2,172.4],[587.0,167.0],[588.8,161.4],[590.7,155.7],[592.5,150.0],[594.3,144.3],[596.2,138.6],[598.0,133.0],[599.8,127.6],[601.7,122.5],[603.5,117.7],[605.3,113.2],[607.2,109.1],[609.0,105.5],[610.8,102.4],[612.7,99.8],[614.5,97.7],[616.3,96.2],[618.2,95.3],[620.0,95.0]],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[70,232,180,232],"c":"ax","w":1.4},{"t":"line","p":[70,226,70,238],"c":"ax","w":1.4},{"t":"line","p":[180,226,180,238],"c":"ax","w":1.4},{"t":"text","p":[125.0,252],"s":"passo","c":"ax","size":11},{"t":"line","p":[620,150,620,95],"c":"force","w":1.6},{"t":"text","p":[628,128],"s":"r","c":"force","size":12,"a":"start"},{"t":"text","p":[380,40],"s":"v∥ costante lungo il campo, v⊥ produce il cerchio","c":"ax","size":11}]}
---
Moto elicoidale di una carica in un campo magnetico uniforme. La componente della velocità parallela al campo resta costante e trasporta la carica lungo le linee di campo; la componente perpendicolare produce il moto circolare. Il passo dell'elica è la distanza percorsa lungo il campo in un periodo di ciclotrone.
:::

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
