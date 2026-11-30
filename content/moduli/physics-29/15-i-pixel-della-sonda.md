---
id: m15
titolo: I pixel della sonda
sottotitolo: Ponte fra fisica e teoria dell'informazione accanto ai resti della sonda di Caver, la cui fotocamera aveva pixel un poco troppo grandi per il suo telescopio, per seguire il teorema del campionamento dai suoni dei dischi musicali alle immagini dei telescopi, capire che cosa si perde quando i pixel sono troppo grandi, come lo si recupera spostando la fotocamera di frazioni di pixel e quanta informazione può davvero scendere da un'orbita lungo un collegamento radio
tipo: ponte
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: campionamento e pixel; criterio di Rayleigh; disco di Airy
fonti: Libro della galassia, capitolo «Diffrazione e potere risolutivo», paragrafo «Pixel e campionamento»; per i lavori di Nyquist e di Shannon, le loro pubblicazioni del 1928, del 1948 e del 1949; la sonda e le sue immagini sono di fantasia
---
## I resti di Caver {#resti}

La sonda di Caver è la stessa che la prima spedizione mise in orbita per fotografare il pianeta, e che anni dopo, esaurito il propellente, cadde su una piana a qualche ora dalla base di {{colonia}}. I suoi resti sono sparsi su qualche centinaio di metri; la fotocamera, protetta da un involucro robusto, è quasi intatta. Ettore Valsecchi, che con Ludovica Ferrandi ha già stimato che cosa la sonda poteva vedere del cratere di Gisil, ne studia ora il cuore: il sensore, una griglia di milioni di pixel, ciascuno dei quali registrava sul suolo un quadrato di quaranta centimetri di lato. Il telescopio della sonda distingueva dettagli più fini. Che cosa si perdeva fra un pixel e l'altro?

## Il teorema del campionamento {#teorema}

La domanda è antica, e la risposta venne dagli ingegneri delle telecomunicazioni. Negli anni Venti e Quaranta del Novecento, studiando come trasmettere segnali lungo le linee telegrafiche e telefoniche, Harry Nyquist e poi Claude Shannon dimostrarono un teorema di sorprendente generalità. Un segnale che non contiene oscillazioni più rapide di una certa frequenza massima si ricostruisce senza perdite dai suoi valori presi a intervalli regolari, purché i campioni siano almeno due per ogni ciclo della frequenza massima. Con meno campioni, le oscillazioni rapide si travestono da oscillazioni lente assenti dal segnale vero, un fenomeno chiamato aliasing.

Il teorema è dappertutto nella tecnica. L'orecchio umano sente suoni fino a circa ventimila oscillazioni al secondo, e i dischi musicali digitali registrano il suono con 44 100 campioni al secondo, poco più del doppio. Nei film, le ruote dei carri che girano sembrano a volte ferme o girare all'indietro: la cinepresa campiona il moto dei raggi troppo lentamente, e una rotazione rapida si traveste da rotazione lenta. Nelle fotografie digitali di un tessuto a trama fitta compaiono a volte bande ondulate inesistenti, figlie dello stesso fenomeno.

## Il campionamento di un'immagine {#immagine}

Per un telescopio la frequenza massima è fissata dalla diffrazione. L'apertura circolare di diametro $D$ trasmette dettagli fino a una frequenza spaziale massima di $D/\lambda$ cicli per radiante: le strutture con un periodo più corto di $\lambda/D$ vengono cancellate dall'ottica stessa, prima di arrivare al sensore. Applicato all'immagine, il teorema del campionamento chiede almeno due pixel per ogni periodo $\lambda/D$, cioè pixel con una dimensione angolare

$$p \le \frac{\lambda}{2D}.$$

Il telescopio di Caver, di 25 centimetri, aveva a 550 nanometri un rapporto $\lambda/D$ di circa $2{,}2 \times 10^{-6}$ radianti, e il limite di Nyquist chiedeva pixel di $1{,}1 \times 10^{-6}$ radianti. I pixel della sonda, quaranta centimetri visti da 250 chilometri, coprivano $1{,}6 \times 10^{-6}$ radianti: circa una volta e mezza troppo. L'immagine era sottocampionata, e i dettagli più fini che il telescopio trasmetteva venivano in parte confusi.

## Lo stesso problema di Hubble {#hubble}

Ettore scopre che la sonda era in buona compagnia. Il canale per la luce visibile della fotocamera principale del telescopio spaziale Hubble ha pixel di circa $0{,}0395''$ sul cielo, mentre a 550 nanometri il rapporto $\lambda/D$ di Hubble vale $0{,}047''$ e il limite di Nyquist $0{,}024''$: nel visibile la fotocamera sottocampiona di un fattore vicino a 1,7, e il campionamento diventa completo soltanto oltre circa 920 nanometri. I progettisti scelgono pixel più grandi del limite per buone ragioni: pixel piccoli raccolgono pochi fotoni ciascuno, aggiungono rumore elettronico e riducono il campo inquadrato da un sensore di dimensioni date.

## Spostarsi di mezzo pixel {#dithering}

L'informazione perduta si recupera con un trucco. Fra una posa e l'altra si sposta il telescopio di una frazione di pixel, mezzo pixel in una direzione, mezzo nell'altra. Ogni posa campiona la stessa immagine in punti diversi, e l'insieme delle pose contiene campioni più fitti di quelli di una posa sola. Gli astronomi chiamano la procedura dithering, e combinano le pose con algoritmi che ricostruiscono una griglia più fine di quella del sensore. Il più usato, chiamato drizzle, nacque a metà degli anni Novanta per combinare le centinaia di pose del Campo Profondo di Hubble, la prima immagine profonda di una zona di cielo quasi vuota, piena di galassie lontane.

La sonda di Caver, per fortuna, passava sulla stessa regione molte volte, con orbite spostate di poco. Ettore raccoglie dall'archivio dodici immagini del cratere di Gisil, prese da posizioni leggermente diverse, e le combina con un programma di tipo drizzle su una griglia di venti centimetri. Le due tracce dei rover, che nelle immagini singole erano righe un poco seghettate, diventano righe nette, e accanto a una di esse compare il segno di una sosta, che le immagini singole confondevano.

## L'informazione che scende {#canale}

Shannon non si fermò al campionamento. Nel 1948 trovò anche quanta informazione può passare lungo un canale di comunicazione disturbato dal rumore: con una banda di frequenze $B$ e un rapporto fra la potenza del segnale e quella del rumore $S/N$, al massimo

$$C = B\log_2\!\left(1 + \frac{S}{N}\right)$$

bit al secondo. Per la sonda il limite era concreto. Il suo trasmettitore lavorava con una banda di un milione di hertz, e alla stazione di terra il segnale era una decina di volte più potente del rumore: al massimo circa tre milioni e mezzo di bit al secondo. Un'immagine di sedici milioni di pixel, con dodici bit per pixel, contiene circa duecento milioni di bit, e richiedeva quasi un minuto di trasmissione nelle condizioni migliori. Per questo la sonda comprimeva le immagini prima di mandarle, eliminando le ripetizioni senza perdere dettagli, e conservava a bordo soltanto le zone più interessanti.

## Due facce della stessa idea {#facce}

Ettore nota che la diffrazione e il teorema di Shannon dicono la stessa cosa con parole diverse. L'apertura di un telescopio è un filtro che lascia passare le frequenze spaziali fino a $D/\lambda$, come una linea telefonica lascia passare le frequenze fino a un limite. Il sensore campiona, come un registratore digitale. Il rumore limita quanta informazione si estrae da ogni campione. Un'immagine astronomica è un messaggio arrivato dalla stella attraverso un canale fatto di ottica, pixel e rumore, e la teoria dell'informazione misura quanto di quel messaggio si conserva.

## Riassunto {#riassunto}

Il teorema del campionamento, dimostrato da Nyquist e da Shannon, afferma che un segnale senza frequenze più alte di un massimo si ricostruisce da almeno due campioni per ciclo; con meno campioni compare l'aliasing, come nelle ruote che sembrano girare all'indietro. Un telescopio di diametro $D$ trasmette frequenze spaziali fino a $D/\lambda$, e i pixel devono essere al massimo $\lambda/(2D)$: la sonda di Caver sottocampionava di circa 1,5, Hubble nel visibile di circa 1,7. Spostando le pose di frazioni di pixel e combinandole con algoritmi come drizzle, nato per il Campo Profondo di Hubble, si recupera l'informazione. Il teorema di Shannon sui canali, $C = B\log_2(1 + S/N)$, limita quanta informazione scende dall'orbita.

## Domande di controllo {#controllo}

::: esercizio Il disco musicale [base]
Con 44 100 campioni al secondo, quale frequenza massima può registrare un disco musicale digitale?
>>> soluzione
La metà, 22 050 hertz, un poco oltre il limite dell'udito.
:::

::: esercizio Il campionamento completo [medio]
Da quale lunghezza d'onda in su i pixel della sonda di Caver, di $1{,}6 \times 10^{-6}$ radianti, campionavano completamente l'immagine del telescopio di 25 cm?
>>> soluzione
Serve $\lambda/(2D) \ge p$, cioè $\lambda \ge 2Dp = 2 \times 0{,}25 \times 1{,}6 \times 10^{-6} = 8 \times 10^{-7}$ m, 800 nm.
:::

::: esercizio Il canale più rumoroso [avanzato]
Se il segnale della sonda fosse stato potente quanto il rumore, quanto tempo avrebbe richiesto la stessa immagine di duecento milioni di bit, con la stessa banda?
>>> soluzione
$C = 10^{6}\log_2 2 = 10^{6}$ bit al secondo, e l'immagine avrebbe richiesto circa 200 secondi, più di tre minuti.
:::
