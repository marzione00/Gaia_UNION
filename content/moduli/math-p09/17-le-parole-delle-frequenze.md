---
id: m17
titolo: Le parole delle frequenze
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dalle radici dell'unità al problema delle fasi, con il significato di ogni termine, un esempio preso dai luoghi visitati e l'equivoco più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: radici dell'unità e ortogonalità; trasformata discreta di Fourier; ricostruzione e identità di Parseval; traslazioni, fasi e filtri; trasformata veloce di Fourier; convoluzione e prodotto di polinomi; fasori, interferenza e battimenti; esponenziale complesso e oscillatore armonico; serie di Fourier e fenomeno di Gibbs; campionamento e aliasing; cammino casuale e diffusione; legge di Fick e bilancio di conservazione; decadimento dei modi nell'equazione del calore; nucleo gaussiano e convoluzione continua; schema esplicito e condizione di stabilità; legge di Bragg; reticolo reciproco e somme geometriche; fattore di struttura e problema delle fasi
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi da «Somme che si cancellano per simmetria» a «La cella elementare, le estinzioni e le fasi mancanti»
---
Olindo Ceccarelli ha tenuto, per tutto il percorso, un elenco dei termini che gli avevano creato difficoltà, annotando accanto a ciascuno l'esempio che glieli aveva chiariti. Gelsomina Rapisarda gli ha proposto di trasformare l'elenco in trenta voci per la scuola della colonia {{colonia}}, ciascuna con la definizione, un esempio tratto dal pianeta e l'equivoco da cui guardarsi.

## Come sono ordinate le voci {#ordine}

Il primo gruppo raccoglie i termini che fanno di una sequenza di campioni un vettore da scomporre lungo oscillazioni; il secondo, le operazioni che si leggono meglio nelle frequenze; il terzo, le oscillazioni continue e le serie. Il quarto gruppo riguarda il campionamento e la diffusione, il quinto il calore e i cristalli. Le voci di ciascun gruppo si appoggiano a quelle dei gruppi che lo precedono, così che la lettura in ordine non richieda di saltare avanti.

## Oscillazioni come coordinate {#coordinate}

**Radice dell'unità.** Un numero complesso $\zeta$ con $\zeta^N=1$; le $N$ radici sono i vertici di un poligono regolare sulla circonferenza unitaria. La loro somma è zero, e la somma delle loro potenze $m$-esime vale $N$ o zero secondo che $N$ divida $m$. La somma nulla dipende dall'equilibrio dei vertici, e vale anche per $N$ dispari, quando le radici non si compensano a coppie.

**Ortogonalità.** La proprietà per cui le sequenze $e^{2\pi ikj/N}$, con $k$ diversi fra 0 e $N-1$, hanno prodotto nullo quando una delle due viene coniugata. Le oscillazioni sono direzioni perpendicolari nello spazio delle sequenze. Senza il coniugio il prodotto di due oscillazioni uguali sarebbe in generale diverso da $N$.

**Trasformata discreta di Fourier.** La successione dei coefficienti $X_k=\sum_jx_je^{-2\pi ikj/N}$, che misurano le componenti di una sequenza lungo le oscillazioni. Le otto temperature del tetto del centro di controllo danno coefficienti non nulli soltanto per la media, per un giro al giorno e per due giri. Le convenzioni sul segno e sul fattore $1/N$ cambiano da un testo all'altro.

**Formula di inversione.** La formula $x_j=\frac1N\sum_kX_ke^{2\pi ikj/N}$, che ricostruisce esattamente i campioni dai coefficienti. È un'identità fra somme finite, valida per ogni sequenza. Ricostruisce i campioni e tace sui valori del fenomeno fra un campione e l'altro.

**Identità di Parseval.** L'uguaglianza fra l'energia dei campioni e quella dei coefficienti, $\sum|x_j|^2=\frac1N\sum|X_k|^2$ con la convenzione del percorso. Misura l'errore di una compressione: l'energia persa è $1/N$ volte la somma dei quadrati dei coefficienti scartati. Dimenticare il fattore $1/N$ fa credere a un errore di calcolo che non c'è.

**Coppia coniugata.** I coefficienti $X_k$ e $X_{N-k}$ di una sequenza reale, l'uno il coniugato dell'altro. Un coseno occupa sempre due frequenze opposte. Scartare uno solo dei due coefficienti rende complessa la sequenza ricostruita.

## Operazioni sulle frequenze {#operazioni}

**Traslazione circolare.** Lo spostamento dei campioni di $m$ posti, con gli ultimi che rientrano all'inizio; moltiplica il coefficiente $X_k$ per $e^{-2\pi ikm/N}$. Cambia le fasi e lascia invariati i moduli, come il registratore della stazione Raora acceso qualche ora più tardi. Per questo i soli moduli non bastano a ricostruire una sequenza.

**Filtro.** Un'operazione sui campioni che moltiplica ogni frequenza per un proprio fattore. La media di due campioni consecutivi conserva la costante, attenua le frequenze medie e cancella l'alternanza. Un filtro analogico, davanti al registratore, è l'unico modo di eliminare le frequenze troppo alte prima che si travestano.

**Trasformata veloce di Fourier.** L'algoritmo che calcola la trasformata discreta dividendo ripetutamente i campioni pari da quelli dispari, con un numero di operazioni proporzionale a $N\log_2N$ invece che a $N^2$. Produce gli stessi coefficienti del calcolo diretto: cambia soltanto l'organizzazione delle operazioni.

**Convoluzione circolare.** La sequenza $c_j=\sum_ra_rb_{(j-r)\bmod N}$, la cui trasformata è il prodotto delle trasformate. Permette di moltiplicare polinomi con l'algoritmo veloce. Gli indici che superano $N-1$ tornano all'inizio, e mescolano coefficienti di grado diverso.

**Completamento con zeri.** L'aggiunta di zeri a una sequenza per allungarla fino a una lunghezza scelta. Serve a far coincidere la convoluzione circolare con quella ordinaria, quando la lunghezza supera la somma dei gradi dei polinomi. Allungare una registrazione con zeri non migliora la risoluzione delle frequenze, che dipende dalla durata della misura.

**Periodogramma.** Il grafico dei quadrati dei moduli dei coefficienti in funzione della frequenza. Nel fotometro dell'osservatorio Lora fa emergere dal rumore il periodo di quasi cinque ore di una stella variabile. I picchi secondari possono essere copie prodotte dalle interruzioni delle osservazioni.

## Oscillazioni continue {#continue}

**Fasore.** Il numero complesso $Ae^{i\varphi}$ che porta ampiezza e fase di un'oscillazione $A\cos(\omega t+\varphi)$. Oscillazioni con la stessa pulsazione si sommano sommando i fasori, e l'ampiezza della somma dipende dallo sfasamento. Due contributi forti possono annullarsi se sono in opposizione di fase.

**Battimenti.** L'oscillazione rapida modulata da un fattore lento che risulta dalla somma di due oscillazioni con frequenze vicine. Il fattore lento ha la frequenza della metà della differenza, e l'intensità pulsa con la differenza intera. Spiega perché due stazioni vicine si separano soltanto con un ascolto abbastanza lungo.

**Oscillatore armonico.** Un sistema che obbedisce a $x''+\omega^2x=0$, la cui soluzione è una combinazione di coseno e seno di pulsazione $\omega$. È la proiezione di un punto che ruota con l'esponenziale $e^{i\omega t}$. Il periodo dipende soltanto da $\omega$ ed è lo stesso per ogni ampiezza.

**Serie di Fourier.** La rappresentazione di una funzione periodica come somma infinita di oscillazioni, con coefficienti calcolati da un integrale. Per funzioni regolari a tratti converge in ogni punto alla media dei limiti destro e sinistro. La formula dei coefficienti da sola non garantisce la convergenza.

**Fenomeno di Gibbs.** Il superamento di circa il 9 per cento dell'altezza di un salto da parte delle somme parziali di una serie di Fourier. Si stringe verso il salto aggiungendo termini, ma non scompare. Compare come alone vicino ai contorni delle immagini compresse e nella telemetria compressa della sonda Moca.

**Profondità di penetrazione.** La profondità $\delta=\sqrt{\alpha P/\pi}$ a cui l'ampiezza di un'oscillazione di periodo $P$ si riduce di un fattore $e$ in un mezzo con diffusività $\alpha$. Per il giorno del pianeta, nel suolo del cratere Ossa, vale pochi centimetri. Cresce con la radice del periodo: l'anno penetra dieci volte più a fondo del giorno.

## Campionamento e diffusione {#campionamento}

**Frequenza di campionamento.** Il numero di misure per unità di tempo. Rappresenta fedelmente soltanto le frequenze inferiori alla propria metà. La capacità di separare frequenze vicine dipende invece dalla durata della registrazione.

**Aliasing.** La confusione fra frequenze che differiscono di un multiplo della frequenza di campionamento, che danno gli stessi campioni. Nella miniera Vaora un difetto a 130 cicli al secondo, campionato a 100, comparve sulla frequenza del motore. Dopo la misura nessun calcolo può separare le frequenze confuse.

**Funzione finestra.** La funzione che moltiplica un segnale per limitarlo a un intervallo di osservazione, o per smorzarne i bordi. Il suo spettro, convoluto con quello del segnale, sparpaglia l'energia e crea copie dei picchi. Una finestra dolce riduce lo sparpagliamento lontano dal picco e lo allarga.

**Cammino casuale.** La successione di passi indipendenti a destra o a sinistra, la cui varianza cresce in proporzione al numero di passi. Nel limite di passi piccoli e frequenti porta all'equazione della diffusione. Lo spostamento tipico cresce come la radice del tempo: raddoppiarlo richiede quattro volte il tempo.

**Legge di Fick.** La relazione $J=-D\,c_x$, che lega il flusso di una sostanza al gradiente della concentrazione. Unita al bilancio di conservazione dà l'equazione della diffusione. È una legge del materiale, valida entro certe condizioni, distinta dalla conservazione.

**Condizione di stabilità.** Per lo schema esplicito della diffusione, la richiesta $r=D\Delta t/(\Delta x)^2\le\frac12$, che garantisce che nessuna frequenza della griglia venga amplificata. Ridurre il passo spaziale impone di ridurre il passo temporale con il quadrato. Una simulazione instabile non è un guasto del calcolatore.

## Calore e cristalli {#cristalli}

**Modo di decadimento.** Una soluzione dell'equazione del calore della forma $e^{-D\kappa^2t}$ per un'oscillazione spaziale di frequenza $\kappa$. Raddoppiare la frequenza quadruplica la velocità di decadimento: i dettagli fini scompaiono per primi, come nei letti delle serre di Pamar. Le condizioni al bordo decidono quali modi sono ammessi.

**Nucleo gaussiano.** La funzione $(4\pi Dt)^{-1/2}e^{-x^2/(4Dt)}$, che descrive una quantità concentrata in un punto che si diffonde sulla retta. Ha area 1, varianza $2Dt$ e altezza che diminuisce come $1/\sqrt t$. È positivo ovunque, una proprietà del modello estranea alle molecole vere, che hanno velocità finita.

**Legge di Bragg.** La condizione $2d\sin\theta=n\lambda$ per l'accordo delle fasi dei raggi diffusi da piani distanti $d$. Sul gesso dei cristalli di Lervel dà piani distanti circa 0,76 nanometri. L'angolo $\theta$ si misura rispetto ai piani; lo strumento registra $2\theta$.

**Reticolo reciproco.** L'insieme dei vettori $G$ per cui $e^{-iG\cdot R}=1$ per ogni traslazione $R$ del reticolo. Una distanza reale grande corrisponde a una distanza reciproca piccola. Le macchie della trasformata delle increspature delle barcane di Lerbe cadono sui punti di un reticolo reciproco in una dimensione.

**Fattore di struttura.** L'ampiezza diffusa da una cella, $F=\sum_sf_se^{-iq\cdot r_s}$, che dipende dalle posizioni e dai tipi degli atomi nella cella. Due centri uguali a mezza cella estinguono i riflessi dispari. Un riflesso assente può dipendere dalla composizione della cella, oltre che dal reticolo.

**Problema delle fasi.** La perdita della fase dei coefficienti quando si misurano soltanto le intensità. L'inversa delle intensità restituisce l'autocorrelazione, che contiene le distanze fra i contributi e ignora le loro posizioni. Esistono strutture diverse con le stesse distanze, e quindi le stesse intensità.

## Per verificare le voci {#verifica}

::: esercizio Una coppia mancante [base]
Una sequenza reale di quattro campioni ha coefficienti $(0,2,0,2)$. Che cosa si ottiene ricostruendo dopo aver azzerato soltanto $X_3$? Quale voce spiega il risultato?
>>> soluzione
La ricostruzione dà $x_j=\frac14\cdot2\,i^j=\frac12i^j$, cioè $(\frac12,\frac i2,-\frac12,-\frac i2)$, una sequenza complessa. La voce sulla coppia coniugata: i due coefficienti vanno tenuti o scartati insieme.
:::

::: esercizio Un tempo da quadruplicare [base]
Una macchia di colorante ha una deviazione standard di 3 millimetri dopo 20 minuti, partendo da un punto. Dopo quanto tempo raggiungerà 6 millimetri? Quale voce serve?
>>> soluzione
La voce sul cammino casuale: la varianza cresce in proporzione al tempo. Per raddoppiare la deviazione standard serve un tempo quattro volte maggiore, 80 minuti.
:::
