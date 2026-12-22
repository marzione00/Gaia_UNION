---
id: m17
titolo: Le parole della radiazione
sottotitolo: Trenta termini della radiazione termica e della luce delle stelle, dall'irraggiamento al fondo cosmico, ciascuno con il significato che ha in questi moduli e, dove serve, con l'equivoco in cui si cade più spesso fra una parete gelata, una stella arancione e il cielo di un pianeta freddo
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: irraggiamento ed emissività; corpo nero; legge di Planck e quanti; legge di Wien; legge di Stefan-Boltzmann; fotoni di una sorgente; temperatura, raggio e luminosità delle stelle; indice di colore e classi spettrali; diagramma di Hertzsprung-Russell; temperatura di equilibrio dei pianeti; effetto serra; fondo cosmico di microonde
fonti: Libro della galassia, capitolo «Radiazione termica e luce delle stelle», dal paragrafo «Prima di cominciare» al paragrafo «Un'esperienza: misurare la costante solare», glossario e sintesi
---
## Come sono ordinate le voci {#ordine}

Le voci seguono il percorso dei moduli del pianeta: il calore che viaggia come radiazione, il corpo nero e le sue leggi, le stelle, i pianeti e gli strumenti che misurano la radiazione. Elin Gustafsson le ha raccolte per i nuovi tecnici di {{colonia}}, che prima di lavorare sulle cupole devono saper spiegare perché una parete lucida resta calda e una parete nera si raffredda.

## Il calore che viaggia {#viaggia}

**Irraggiamento.** Il trasferimento di energia per mezzo di onde elettromagnetiche, l'unico possibile nel vuoto; è il modo in cui la luce della stella arriva al pianeta.

**Emissività.** Il rapporto fra la potenza emessa da una superficie e quella di un corpo nero alla stessa temperatura, fra zero e uno; può cambiare con la lunghezza d'onda.

**Legge di Kirchhoff.** La regola, stabilita nel 1860, per cui l'emissività di una superficie a una lunghezza d'onda è uguale alla sua capacità di assorbire quella stessa lunghezza d'onda: un buon assorbitore è un buon emettitore.

**Potenza netta irraggiata.** La differenza fra la potenza emessa e quella assorbita dall'ambiente, $\varepsilon\sigma A(T^4 - T_a^4)$, positiva per un corpo più caldo dell'ambiente.

**Teoria degli scambi.** L'idea, proposta da Prévost nel 1791, che ogni corpo irraggi di continuo e riceva la radiazione degli altri, e che la sua temperatura segua il saldo. *Equivoco comune:* credere che i corpi freddi emettano «freddo»; emettono meno radiazione dei corpi caldi intorno, e questi si raffreddano perché ne ricevono meno di quanta ne emettono.

## Il corpo nero {#corponero}

**Corpo nero.** Un corpo ideale che assorbe tutta la radiazione che lo colpisce, a ogni lunghezza d'onda, e il cui spettro di emissione dipende soltanto dalla temperatura.

**Cavità.** Un recipiente chiuso con un piccolo foro, la migliore realizzazione pratica di un corpo nero: la luce che entra rimbalza molte volte e viene assorbita, e il foro irraggia come un corpo nero.

**Radianza spettrale.** La potenza emessa per unità di superficie, di angolo solido e di intervallo di lunghezza d'onda o di frequenza.

**Legge di Planck.** La formula del 1900 che descrive lo spettro di un corpo nero, ottenuta supponendo che l'energia sia scambiata in quanti $hf$.

**Catastrofe ultravioletta.** La previsione della fisica classica, la legge di Rayleigh-Jeans, di una radianza infinita alle lunghezze d'onda corte, smentita dalle misure.

::: figura libro-catastrofe
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[640,"lunghezza d'onda, μm"],"y":[220,"radianza relativa"],"sx":220,"sy":40,"xt":[[0,"0,1"],[1,"1"],[2,"10"]],"yt":[[0,"10⁻⁴"],[1,"10⁻³"],[2,"10⁻²"],[3,"10⁻¹"],[4,"10⁰"],[5,"10¹"]]},{"t":"plot","o":[90,250],"sx":220,"sy":40,"pts":[[0.07,0.0929018],[0.08,0.2526396],[0.09,0.4076032],[0.1,0.5579013],[0.11,0.70364],[0.12,0.8449231],[0.13,0.9818522],[0.14,1.1145261],[0.15,1.243042],[0.16,1.3674943],[0.17,1.4879756],[0.18,1.6045763],[0.19,1.7173846],[0.2,1.8264871],[0.21,1.9319679],[0.22,2.0339095],[0.23,2.1323926],[0.24,2.2274957],[0.25,2.319296],[0.26,2.4078685],[0.27,2.4932868],[0.28,2.5756227],[0.29,2.6549463],[0.3,2.7313262],[0.31,2.8048295],[0.32,2.8755217],[0.33,2.9434668],[0.34,3.0087275],[0.35,3.0713648],[0.36,3.1314386],[0.37,3.1890073],[0.38,3.2441281],[0.39,3.2968568],[0.4,3.347248],[0.41,3.3953551],[0.42,3.4412304],[0.43,3.4849248],[0.44,3.5264884],[0.45,3.5659699],[0.46,3.6034172],[0.47,3.6388769],[0.48,3.6723948],[0.49,3.7040156],[0.5,3.7337832],[0.51,3.7617404],[0.52,3.7879292],[0.53,3.8123906],[0.54,3.835165],[0.55,3.8562918],[0.56,3.8758095],[0.57,3.8937561],[0.58,3.9101685],[0.59,3.9250832],[0.6,3.9385357],[0.61,3.9505609],[0.62,3.9611932],[0.63,3.970466],[0.64,3.9784122],[0.65,3.9850642],[0.66,3.9904536],[0.67,3.9946114],[0.68,3.9975681],[0.69,3.9993535],[0.7,3.999997],[0.71,3.9995271],[0.72,3.9979722],[0.73,3.9953597],[0.74,3.9917168],[0.75,3.98707],[0.76,3.9814453],[0.77,3.9748681],[0.78,3.9673634],[0.79,3.9589557],[0.8,3.9496689],[0.81,3.9395264],[0.82,3.9285512],[0.83,3.9167657],[0.84,3.9041919],[0.85,3.8908512],[0.86,3.8767647],[0.87,3.8619529],[0.88,3.8464357],[0.89,3.8302329],[0.9,3.8133635],[0.91,3.7958462],[0.92,3.7776991],[0.93,3.7589401],[0.94,3.7395865],[0.95,3.7196552],[0.96,3.6991627],[0.97,3.6781249],[0.98,3.6565575],[0.99,3.6344758],[1.0,3.6118945],[1.01,3.5888281],[1.02,3.5652906],[1.03,3.5412955],[1.04,3.5168563],[1.05,3.4919858],[1.06,3.4666966],[1.07,3.4410007],[1.08,3.4149101],[1.09,3.3884363],[1.1,3.3615905],[1.11,3.3343834],[1.12,3.3068256],[1.13,3.2789275],[1.14,3.2506987],[1.15,3.2221491],[1.16,3.193288],[1.17,3.1641244],[1.18,3.1346671],[1.19,3.1049247],[1.2,3.0749054],[1.21,3.0446172],[1.22,3.0140681],[1.23,2.9832654],[1.24,2.9522165],[1.25,2.9209286],[1.26,2.8894085],[1.27,2.8576629],[1.28,2.8256982],[1.29,2.7935208],[1.3,2.7611367],[1.31,2.7285518],[1.32,2.6957718],[1.33,2.6628022],[1.34,2.6296486],[1.35,2.5963159],[1.36,2.5628094],[1.37,2.5291339],[1.38,2.4952941],[1.39,2.4612947],[1.4,2.4271401],[1.41,2.3928346],[1.42,2.3583825],[1.43,2.3237878],[1.44,2.2890545],[1.45,2.2541863],[1.46,2.2191871],[1.47,2.1840604],[1.48,2.1488096],[1.49,2.1134383],[1.5,2.0779497],[1.51,2.0423469],[1.52,2.0066332],[1.53,1.9708114],[1.54,1.9348845],[1.55,1.8988553],[1.56,1.8627266],[1.57,1.8265011],[1.58,1.7901812],[1.59,1.7537697],[1.6,1.7172688],[1.61,1.680681],[1.62,1.6440085],[1.63,1.6072536],[1.64,1.5704185],[1.65,1.5335053],[1.66,1.4965159],[1.67,1.4594525],[1.68,1.422317],[1.69,1.3851111],[1.7,1.3478368],[1.71,1.3104958],[1.72,1.2730899],[1.73,1.2356207],[1.74,1.1980898],[1.75,1.1604989],[1.76,1.1228494],[1.77,1.0851429],[1.78,1.0473809],[1.79,1.0095646],[1.8,0.9716956],[1.81,0.9337752],[1.82,0.8958046],[1.83,0.8577851],[1.84,0.819718],[1.85,0.7816044],[1.86,0.7434456],[1.87,0.7052426],[1.88,0.6669966],[1.89,0.6287086],[1.9,0.5903797],[1.91,0.5520109],[1.92,0.5136032],[1.93,0.4751575],[1.94,0.4366749],[1.95,0.3981561],[1.96,0.3596022],[1.97,0.3210139],[1.98,0.2823922],[1.99,0.2437378],[2.0,0.2050515],[2.01,0.1663342],[2.02,0.1275865],[2.03,0.0888093],[2.04,0.0500032],[2.05,0.0111689]],"c":"force2","w":2.4},{"t":"plot","o":[90,250],"sx":220,"sy":40,"pts":[[0.82,4.9803032],[0.83,4.9403032],[0.84,4.9003032],[0.85,4.8603032],[0.86,4.8203032],[0.87,4.7803032],[0.88,4.7403032],[0.89,4.7003032],[0.9,4.6603032],[0.91,4.6203032],[0.92,4.5803032],[0.93,4.5403032],[0.94,4.5003032],[0.95,4.4603032],[0.96,4.4203032],[0.97,4.3803032],[0.98,4.3403032],[0.99,4.3003032],[1.0,4.2603032],[1.01,4.2203032],[1.02,4.1803032],[1.03,4.1403032],[1.04,4.1003032],[1.05,4.0603032],[1.06,4.0203032],[1.07,3.9803032],[1.08,3.9403032],[1.09,3.9003032],[1.1,3.8603032],[1.11,3.8203032],[1.12,3.7803032],[1.13,3.7403032],[1.14,3.7003032],[1.15,3.6603032],[1.16,3.6203032],[1.17,3.5803032],[1.18,3.5403032],[1.19,3.5003032],[1.2,3.4603032],[1.21,3.4203032],[1.22,3.3803032],[1.23,3.3403032],[1.24,3.3003032],[1.25,3.2603032],[1.26,3.2203032],[1.27,3.1803032],[1.28,3.1403032],[1.29,3.1003032],[1.3,3.0603032],[1.31,3.0203032],[1.32,2.9803032],[1.33,2.9403032],[1.34,2.9003032],[1.35,2.8603032],[1.36,2.8203032],[1.37,2.7803032],[1.38,2.7403032],[1.39,2.7003032],[1.4,2.6603032],[1.41,2.6203032],[1.42,2.5803032],[1.43,2.5403032],[1.44,2.5003032],[1.45,2.4603032],[1.46,2.4203032],[1.47,2.3803032],[1.48,2.3403032],[1.49,2.3003032],[1.5,2.2603032],[1.51,2.2203032],[1.52,2.1803032],[1.53,2.1403032],[1.54,2.1003032],[1.55,2.0603032],[1.56,2.0203032],[1.57,1.9803032],[1.58,1.9403032],[1.59,1.9003032],[1.6,1.8603032],[1.61,1.8203032],[1.62,1.7803032],[1.63,1.7403032],[1.64,1.7003032],[1.65,1.6603032],[1.66,1.6203032],[1.67,1.5803032],[1.68,1.5403032],[1.69,1.5003032],[1.7,1.4603032],[1.71,1.4203032],[1.72,1.3803032],[1.73,1.3403032],[1.74,1.3003032],[1.75,1.2603032],[1.76,1.2203032],[1.77,1.1803032],[1.78,1.1403032],[1.79,1.1003032],[1.8,1.0603032],[1.81,1.0203032],[1.82,0.9803032],[1.83,0.9403032],[1.84,0.9003032],[1.85,0.8603032],[1.86,0.8203032],[1.87,0.7803032],[1.88,0.7403032],[1.89,0.7003032],[1.9,0.6603032],[1.91,0.6203032],[1.92,0.5803032],[1.93,0.5403032],[1.94,0.5003032],[1.95,0.4603032],[1.96,0.4203032],[1.97,0.3803032],[1.98,0.3403032],[1.99,0.3003032],[2.0,0.2603032],[2.01,0.2203032],[2.02,0.1803032],[2.03,0.1403032],[2.04,0.1003032],[2.05,0.0603032],[2.06,0.0203032]],"c":"force4","w":2.2,"dash":true},{"t":"text","p":[189.0,138.0],"s":"Planck","c":"force2","size":11,"a":"start"},{"t":"text","p":[280.4,54],"s":"Rayleigh-Jeans","c":"force4","size":11,"a":"start"},{"t":"text","p":[541.0,206.0],"s":"le curve coincidono","c":"ax","size":10,"a":"start"}]}
---
Radianza spettrale di un corpo nero a $5772$ K secondo la legge di Planck e secondo la legge classica di Rayleigh-Jeans, in unità del massimo della curva di Planck e su scale logaritmiche. Le due curve coincidono a lunghezze d'onda lunghe; a lunghezze d'onda corte la previsione classica cresce senza limite. A $500$ nm supera il valore vero di circa trenta volte.
:::

## Le leggi {#leggi}

**Legge di Wien.** La relazione $\lambda_{\max}T = 2{,}898 \times 10^{-3}$ m·K fra la temperatura di un corpo nero e la lunghezza d'onda del massimo della sua radianza. *Equivoco comune:* leggere il massimo come il colore che si vede; il Sole ha il massimo nel verde azzurro e appare bianco.

**Legge di Stefan-Boltzmann.** La relazione $F = \sigma T^4$ fra la temperatura assoluta e la potenza emessa per unità di superficie da un corpo nero. *Equivoco comune:* usarla con i gradi Celsius; la temperatura va in kelvin.

**Costante di Stefan-Boltzmann.** La costante $\sigma = 5{,}670 \times 10^{-8}$ W/(m²K⁴), che la legge di Planck esprime con $h$, $k$ e $c$ come $2\pi^5k^4/(15h^3c^2)$.

**Energia media dei fotoni.** L'energia media dei fotoni di un corpo nero, circa $2{,}70\,kT$: 1,34 elettronvolt per il Sole, circa 1,8 per la stella del pianeta.

## Le stelle {#stelle}

**Temperatura efficace.** La temperatura del corpo nero che emette la stessa potenza per unità di superficie di una stella.

**Luminosità.** La potenza totale emessa da una stella, $4\pi R^2\sigma T^4$; quella del Sole vale $3{,}83 \times 10^{26}$ W. *Equivoco comune:* dedurla dal colore; il colore dice la temperatura, e la luminosità dipende anche dal raggio.

**Indice di colore.** La differenza fra le magnitudini di una stella in due filtri, come $B - V$, che misura la temperatura indipendentemente dalla distanza; vale circa zero per Vega e 0,65 per il Sole.

**Temperatura di colore.** La temperatura del corpo nero che ha lo stesso rapporto fra due colori di una sorgente; per una stella può differire dalla temperatura efficace, e per una lampada a diodi è soltanto un'etichetta.

**Classe spettrale.** Una lettera della sequenza O B A F G K M, con una cifra da zero a nove, che classifica le stelle secondo le righe del loro spettro e quindi secondo la temperatura.

**Diagramma di Hertzsprung-Russell.** Il grafico della luminosità delle stelle in funzione della temperatura, crescente verso sinistra, in cui le stelle occupano soltanto alcune regioni.

**Sequenza principale.** La fascia diagonale del diagramma di Hertzsprung-Russell su cui si trovano circa nove stelle su dieci, quelle che fondono idrogeno nel nucleo.

**Nana bianca.** Una stella calda e debolissima, piccola come un pianeta e massiccia come una stella, che rappresenta il nucleo spento di una stella come il Sole.

## I pianeti {#pianeti}

**Albedo.** La frazione della luce incidente riflessa da un pianeta o da una superficie: circa 0,30 per la Terra, 0,57 per il pianeta coperto di ghiaccio.

**Temperatura di equilibrio.** La temperatura per cui un pianeta emette quanto assorbe dalla sua stella, $[S(1 - A)/(4\sigma)]^{1/4}$, se il calore si distribuisce su tutta la superficie.

**Effetto serra.** Il riscaldamento della superficie di un pianeta prodotto da un'atmosfera trasparente alla luce della stella e in parte opaca all'infrarosso emesso dal suolo: circa 33 K sulla Terra, una decina sul pianeta, circa 500 su Venere.

**Effetto serra allo stato solido.** Il riscaldamento sotto una lastra di ghiaccio trasparente alla luce e opaca all'infrarosso, che fa sublimare il ghiaccio dal basso e produce i getti dei ragni.

**Effetto antiserra.** Il raffreddamento della superficie prodotto da una foschia alta che assorbe la luce della stella e la riemette verso lo spazio, come su Titano.

## Gli strumenti e il cielo {#strumenti}

**Temperatura di brillanza.** La temperatura del corpo nero che emetterebbe la stessa radiazione di una sorgente a una data lunghezza d'onda; coincide con la temperatura vera soltanto per un corpo nero.

**Microbolometro.** Un sensore fatto di piccole membrane sospese la cui resistenza cambia con la temperatura, usato nelle termocamere fra 8 e 14 micrometri.

**Fondo cosmico di microonde.** La radiazione di corpo nero a 2,725 K che riempie l'universo, emessa quando l'universo divenne trasparente e misurata dallo strumento FIRAS di COBE entro cinquanta parti per milione.

## Per verificare le voci {#verifica}

::: esercizio Il massimo di un corpo caldo [base]
Dove cade il massimo di Wien per un corpo a 1000 K?
>>> soluzione
$\lambda_{\max} = 2{,}898 \times 10^{-3}/1000 \approx 2{,}9$ µm, nell'infrarosso.
:::

::: esercizio La potenza di un metro quadrato [base]
Quanta potenza emette un metro quadrato di corpo nero a 600 K?
>>> soluzione
$\sigma T^4 = 5{,}67 \times 10^{-8} \times 600^4 \approx 7{,}3 \times 10^{3}$ W.
:::
