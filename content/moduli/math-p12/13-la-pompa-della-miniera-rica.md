---
id: m13
titolo: La pompa della miniera Rica
sottotitolo: Il caso di una pompa che vibrava sul suo telaio in una miniera oggi abbandonata; la diagnosi di una risonanza con la velocità del motore, quattro rimedi confrontati con il modello dell'oscillatore forzato, e lo smorzatore a massa accordata che aggiunge un modo normale per togliere il moto alla macchina
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: oscillazioni forzate e risonanza; modi normali di oscillatori accoppiati; smorzamento e risposta libera
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Smorzamento e forza periodica» e «Due masse e due movimenti collettivi»; notizie storiche sullo smorzatore a massa accordata proposto da Hermann Frahm nel 1909 e sullo smorzatore di 660 tonnellate del grattacielo Taipei 101; la pompa, il telaio e i registri della miniera sono di fantasia
---
## Un registro dentro un container {#registro}

La miniera Rica fu abbandonata quando il filone dei fondali costieri si esaurì, e da allora restano serbatoi, container e macchine ferme. In uno dei container Filiberto Ferrigno, che da giovane vi lavorò come manutentore, ha ritrovato il registro degli interventi. Una sequenza di pagine racconta un problema durato settimane: la pompa principale, che aspirava l'acqua dalle gallerie, vibrava così tanto sul suo telaio da allentare i bulloni a ogni turno. Filiberto porta il registro alla scuola della colonia {{colonia}} e lo usa come caso di studio, perché la soluzione adottata allora contiene quasi tutta la teoria delle oscillazioni forzate.

## La diagnosi {#diagnosi}

Il motore della pompa girava a 1470 giri al minuto, cioè 24,5 giri al secondo. Un rotore non perfettamente bilanciato produce una forza che ruota con lui, e la sua componente verticale è una forza periodica con pulsazione $\Omega=2\pi\cdot24{,}5\approx154$ radianti al secondo. L'ampiezza della forza vale $m_ee\,\Omega^2$, dove $m_ee$ misura lo sbilanciamento: con uno sbilanciamento equivalente a due chilogrammi fuori centro di un millimetro, cioè $m_ee=2\cdot10^{-3}$ chilogrammi per metro, si ottengono circa 47 newton.

Dopo uno dei tanti fermi, i tecnici colpirono il telaio con un martello di gomma e ne registrarono la risposta libera: un'oscillazione a 25,0 hertz, con un rapporto di smorzamento di circa 0,02. La frequenza propria del telaio con la pompa era quindi a due per cento dalla frequenza della forza. Con una massa vibrante di circa 400 chilogrammi la rigidità del telaio era di circa $10^7$ newton al metro, e lo spostamento statico sotto 47 newton appena cinque micrometri. L'oscillatore forzato, con rapporto fra le frequenze $r=0{,}98$, amplifica quello spostamento del fattore
$$\frac1{\sqrt{(1-r^2)^2+(2\zeta r)^2}}\approx18,$$
e l'ampiezza diventa di circa 86 micrometri. Rosolino Landolfi obietta che meno di un decimo di millimetro sembra poco. Filiberto risponde che a 24,5 oscillazioni al secondo corrisponde una velocità di 13 millimetri al secondo e un'accelerazione di circa due metri al secondo quadrato: abbastanza per allentare i bulloni e far cantare tutta la struttura.

## Quattro rimedi {#rimedi}

Il registro elenca le possibilità discusse allora, e Filiberto le confronta con il modello.

**Cambiare la velocità.** Un motore più lento allontanerebbe la forza dalla risonanza e ridurrebbe anche la forza, che cresce con il quadrato della velocità. La pompa, però, era stata scelta per quella portata, e un motore diverso avrebbe richiesto settimane.

**Irrigidire il telaio.** Raddoppiando la rigidità con travi di rinforzo, la frequenza propria sale di un fattore $\sqrt2$, a circa 35 hertz. Il rapporto fra le frequenze scende a 0,69, il fattore di amplificazione a circa 1,9, e lo spostamento a circa cinque micrometri. È una soluzione efficace, purché nessuna altra frequenza della macchina cada vicino al nuovo valore.

**Aggiungere smorzamento.** Con giunti dissipativi che portassero il rapporto di smorzamento a 0,1, il fattore alla stessa frequenza scenderebbe a circa 5, e lo spostamento a 24 micrometri. Il miglioramento è reale ma parziale, e la risonanza rimane.

**Uno smorzatore a massa accordata.** La soluzione scelta fu la più elegante. Sotto il telaio venne appesa, con molle tarate, una massa di 20 chilogrammi, il cinque per cento della massa vibrante, con una frequenza propria regolata esattamente su 24,5 hertz.

## Un modo in più {#massa-accordata}

Con la massa aggiunta il sistema ha due coordinate, lo spostamento del telaio e quello della massa, e diventa un problema di oscillatori accoppiati. Le sue equazioni, con la forza applicata al telaio, sono
$$m_1\ddot x_1=-k_1x_1-k_2(x_1-x_2)+F_0\cos\Omega t,\qquad m_2\ddot x_2=-k_2(x_2-x_1).$$
Cercando una risposta alla pulsazione $\Omega$ si trova un risultato notevole. Se $k_2/m_2=\Omega^2$, la seconda equazione impone che la massa aggiunta oscilli con un'ampiezza tale che la sua molla eserciti sul telaio una forza uguale e opposta a quella del rotore. Lo spostamento del telaio si annulla, nel modello senza attrito, mentre la massa aggiunta oscilla con ampiezza $F_0/k_2$, circa un decimo di millimetro. Il moto viene trasferito dalla macchina a un oggetto costruito apposta per muoversi.

Clementina Bertolini chiede che cosa accada alle frequenze proprie. Il problema generalizzato con le due masse dà due modi, a circa 22,2 e 27,7 hertz: la frequenza originaria di 25 hertz si è divisa in due, una sotto e una sopra la velocità del motore. Nel modo lento la massa aggiunta si muove nello stesso verso del telaio con un'ampiezza 5,5 volte maggiore; nel modo rapido in verso opposto, con un'ampiezza 3,7 volte maggiore. È qui il limite del rimedio. Se il motore cambiasse velocità di qualche giro al secondo, finirebbe vicino a uno dei due nuovi modi; per questo gli smorzatori reali hanno anche un elemento dissipativo, che allarga e abbassa i due picchi. Nella miniera la velocità del motore era fissa, e la soluzione funzionò fino alla chiusura.

Filiberto ricorda un effetto collaterale che il registro annota con cura. All'avviamento il motore partiva da fermo e accelerava fino a 24,5 giri al secondo, attraversando per qualche istante la frequenza del modo lento, 22,2 hertz. Per un paio di secondi la macchina vibrava, poi si calmava; allo spegnimento accadeva lo stesso. Il passaggio era breve, e la risposta non aveva il tempo di crescere fino al valore di regime, perché un oscillatore poco smorzato impiega molti cicli a raggiungere l'ampiezza stazionaria. I tecnici impararono comunque ad avviare la pompa con una rampa rapida, per restare il meno possibile vicino al modo lento.

## Una storia più lunga {#storia}

L'idea risale al 1909, quando l'ingegnere tedesco Hermann Frahm propose un dispositivo di questo tipo per smorzare le oscillazioni delle navi. Oggi gli smorzatori a massa accordata stanno anche nei grattacieli: nel Taipei 101 una sfera d'acciaio di 660 tonnellate, appesa vicino alla sommità, oscilla in modo da ridurre le oscillazioni dell'edificio causate dal vento. La massa è grande in assoluto, ma piccola rispetto all'edificio, come i venti chilogrammi della miniera rispetto al telaio.

::: esercizio Il fattore di amplificazione [base]
Calcola il fattore di amplificazione per un rapporto fra le frequenze $r=0{,}5$ e uno smorzamento trascurabile, e per $r=2$.
>>> soluzione
Per $r=0{,}5$: $1/(1-0{,}25)\approx1{,}33$. Per $r=2$: $1/|1-4|\approx0{,}33$. Sopra la risonanza lo spostamento è minore di quello statico.
:::

::: esercizio Accordare la massa [medio]
Uno smorzatore di 15 chilogrammi deve essere accordato su una forza a 30 hertz. Trova la costante della sua molla e l'ampiezza del suo moto se la forza ha ampiezza 60 newton.
>>> soluzione
$k_2=m_2\Omega^2=15\cdot(2\pi\cdot30)^2\approx5{,}3\cdot10^5$ newton al metro; ampiezza $F_0/k_2\approx0{,}11$ millimetri.
:::

::: esercizio Verificare l'annullamento [avanzato]
Nelle equazioni del sistema con la massa accordata, sostituisci $x_1=0$ e $x_2=X_2\cos\Omega t$. Ricava $X_2$ dalla prima equazione e mostra che la seconda è soddisfatta se e solo se $k_2=m_2\Omega^2$.
>>> soluzione
La prima dà $0=k_2X_2+F_0$, quindi $X_2=-F_0/k_2$. La seconda diventa $-m_2\Omega^2X_2=-k_2X_2$, vera con $X_2\neq0$ soltanto se $k_2=m_2\Omega^2$.
:::
