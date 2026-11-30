---
id: m05
titolo: Il cerchio azzurro
sottotitolo: Esperimento nel campo della prima spedizione, dove un tubo di vetro pieno di gas rarefatto e due grandi bobine trovati in una cassa di strumenti didattici rendono visibile la traiettoria di un fascio di elettroni, per misurare il rapporto fra carica e massa dell'elettrone dal raggio del cerchio, stimare gli errori della misura e usare lo stesso tubo per pesare il campo magnetico del pianeta
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: raggio di Larmor; frequenza di ciclotrone; forza di Lorentz
fonti: Libro della galassia, capitolo «Particelle cariche nei campi magnetici», paragrafi «Campi incrociati: l'elettrone di Thomson» e «Moto circolare: raggio e frequenza di ciclotrone»
c-bk: 0.7155*4*pi*1e-7*130/0.15*1e4
---
## La cassa della spedizione {#cassa}

Il campo della prima spedizione è un gruppo di container sbiaditi su una spianata di ghiaia, a mezza giornata di cammino da {{colonia}}. I primi coloni vi vissero per un anno del pianeta prima di costruire la base, e vi lasciarono gli strumenti che non servivano più. In una cassa marcata «didattica» Aino Lehtinen e Leandro Bassetti trovano un tubo di vetro sferico, grande come un melone, montato fra due bobine circolari di trenta centimetri di diametro, con un alimentatore e un regolo scorrevole. Aino riconosce l'apparecchio: un tubo a fascio filiforme, usato nelle scuole per misurare il rapporto fra carica e massa dell'elettrone. Dentro il vetro c'è un cannone elettronico e un gas a bassissima pressione; gli elettroni del fascio urtano qualche molecola lungo il percorso, la eccitano, e la traiettoria diventa visibile come una sottile traccia luminosa azzurrina.

## Il principio {#principio}

Una tensione $V$ accelera gli elettroni da fermi, e ciascuno acquista l'energia cinetica

$$eV = \tfrac12 m_e v^2.$$

Le due bobine, percorse dalla stessa corrente $I$ e poste a una distanza uguale al loro raggio, formano una coppia di Helmholtz, che produce fra di esse un campo quasi uniforme:

$$B = \left(\frac45\right)^{3/2}\frac{\mu_0 N I}{R_b},$$

con $N$ numero di spire di ciascuna bobina e $R_b$ loro raggio. Il fascio entra nel campo perpendicolarmente alle linee e percorre un cerchio di raggio $r = m_ev/(eB)$. Eliminando la velocità fra le due relazioni si ottiene

$$\frac{e}{m_e} = \frac{2V}{B^2 r^2}.$$

Sulla targhetta delle bobine Leandro legge 130 spire e un raggio di 15 centimetri. Il campo al centro vale circa {{bk|2}} decimillesimi di tesla per ogni ampere di corrente.

## Il campo del pianeta {#campo}

Aino avverte Leandro di un problema prima di accendere. Il campo del pianeta, circa 42 microtesla, si somma a quello delle bobine, che con un ampere e mezzo vale poco più di un millitesla: un contributo del 3 o 4 per cento, abbastanza da falsare il risultato. Con la bussola d'inclinazione orientano l'asse delle bobine lungo il campo del pianeta. Il campo locale si somma allora a quello delle bobine o se ne sottrae, secondo il verso della corrente. Per ogni coppia di valori Leandro misura il diametro del cerchio con la corrente in un verso e nell'altro, e annota la media dei due diametri.

## Le misure {#misure}

Leandro abbassa le tende del container, perché la traccia è debole, e misura il diametro con il regolo, allineando l'occhio con i due cursori per evitare la parallasse. Ecco le medie delle sue letture.

| Tensione (V) | Corrente (A) | Diametro (cm) |
|---|---|---|
| 150 | 1,20 | 8,8 |
| 200 | 1,20 | 10,1 |
| 250 | 1,50 | 9,2 |
| 300 | 1,50 | 10,0 |
| 300 | 2,00 | 7,5 |

Con 200 volt e 1,20 ampere, il diametro vale 9,8 centimetri con la corrente in un verso e 10,7 centimetri con la corrente nel verso opposto.

## L'analisi {#analisi}

Per la prima riga il campo vale $7{,}79\times10^{-4}\times1{,}20 \approx 9{,}35\times10^{-4}$ T e il raggio 4,4 cm; il rapporto risulta

$$\frac{e}{m_e} = \frac{2\times150}{(9{,}35\times10^{-4})^2\times(0{,}044)^2} \approx 1{,}77\times10^{11}\ \text{C/kg}.$$

Le altre righe danno $1{,}79$, $1{,}73$, $1{,}76$ e $1{,}76\times10^{11}$ C/kg, e la media vale circa $1{,}76\times10^{11}$ C/kg, a meno dell'uno per cento dal valore accettato di $1{,}759\times10^{11}$ C/kg. Leandro è soddisfatto, e Aino gli chiede di stimare l'incertezza prima di festeggiare. Il diametro si legge con un errore di circa un millimetro su nove o dieci, cioè l'uno per cento; poiché il raggio compare al quadrato, l'errore sul rapporto è del 2 per cento. Il campo dipende dalla corrente, letta con un amperometro preciso all'uno per cento, e compare anch'esso al quadrato. Una dispersione di qualche per cento fra le righe è quindi attesa, e la terza riga, la più lontana, resta dentro questa incertezza.

## Gli errori sistematici {#sistematici}

Aino elenca altri due effetti, meno evidenti. Gli elettroni escono dal filamento con una piccola energia propria e attraversano differenze di potenziale di contatto fra i metalli del cannone, e l'energia reale del fascio può differire dalla tensione letta di qualche decimo di volt, a volte di un volt: a 150 volt è un errore inferiore all'uno per cento, che cresce alle tensioni basse. Poi c'è il gas: gli urti che rendono visibile la traccia tolgono agli elettroni un poco di energia, e il cerchio si stringe leggermente lungo il percorso. Per questo conviene misurare il diametro del cerchio vicino al cannone, prima che gli urti si accumulino, e preferire tensioni alte e cerchi grandi.

## La bilancia del campo {#bilancia}

Resta la coppia di letture con la corrente invertita. Con le bobine allineate al campo del pianeta, il campo totale vale $B_b + B_p$ in un verso e $B_b - B_p$ nell'altro. A 200 volt gli elettroni hanno sempre la stessa quantità di moto, e il campo totale si ricava dal raggio: $B = m_ev/(er)$, con $m_ev/e = \sqrt{2V m_e/e} \approx 4{,}77\times10^{-5}$ T·m. Con il raggio di 4,9 cm il campo vale circa $9{,}73\times10^{-4}$ T, con il raggio di 5,35 cm circa $8{,}91\times10^{-4}$ T. Metà della differenza, circa 41 microtesla, è il campo del pianeta, in accordo con i 42 microtesla del magnetometro della base. Leandro scrive sul quaderno che un fascio di elettroni in un tubo di vetro può fare da bussola e da magnetometro insieme.

## Due strade per lo stesso numero {#strade}

Mentre richiudono la cassa, Aino confronta il tubo della spedizione con quello di Thomson. Nel 1897 il fascio era invisibile lungo il percorso: Thomson vedeva soltanto la macchia sul vetro in fondo al tubo, e ricavava la curvatura dallo spostamento della macchia. Per conoscere la velocità usava il selettore, regolando il campo elettrico fino a riportare la macchia al centro. Nel tubo della cassa il gas rarefatto rende visibile il cerchio intero, e la velocità si ricava dalla tensione di accelerazione, senza bisogno del selettore. Le due strade arrivano allo stesso rapporto perché misurano la stessa cosa, la quantità di moto divisa per la carica, con un campo noto. Aino aggiunge che lo spettrometro del suo laboratorio fa lo stesso conto con gli ioni, migliaia di volte più pesanti, e con un campo magnetico più intenso.

## Domande di controllo {#controllo}

::: esercizio Il campo delle bobine [base]
Calcola il campo al centro della coppia di Helmholtz con 130 spire per bobina, raggio 0,15 m e corrente 1,50 A.
>>> soluzione
$B = 0{,}7155\times4\pi\times10^{-7}\times130\times1{,}50/0{,}15 \approx 1{,}17\times10^{-3}$ T.
:::

::: esercizio La velocità del fascio [medio]
Quale velocità hanno gli elettroni accelerati da 250 V? Quale raggio prevedi con il campo dell'esercizio precedente?
>>> soluzione
$v = \sqrt{2\times1{,}759\times10^{11}\times250} \approx 9{,}38\times10^{6}$ m/s. Il raggio vale $v/[(e/m_e)B] = 9{,}38\times10^{6}/(1{,}759\times10^{11}\times1{,}17\times10^{-3}) \approx 4{,}6$ cm, in accordo con il diametro misurato di 9,2 cm.
:::

::: esercizio Il periodo del giro [avanzato]
Quanto dura un giro completo del fascio con 1,50 A, e da che cosa dipende? Che cosa succede al cerchio se si raddoppia la tensione?
>>> soluzione
$T = 2\pi m_e/(eB) = 2\pi/(1{,}759\times10^{11}\times1{,}17\times10^{-3}) \approx 3{,}1\times10^{-8}$ s, cioè circa 31 ns, e dipende soltanto dal campo. Raddoppiando la tensione la velocità cresce di $\sqrt2$, e il raggio cresce dello stesso fattore, mentre il periodo resta uguale.
:::
