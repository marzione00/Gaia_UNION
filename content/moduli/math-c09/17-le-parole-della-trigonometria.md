---
id: m17
titolo: Le parole della trigonometria
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dall'angolo orientato alla fase di una sinusoide, con la definizione di ciascun termine, un esempio breve e lo sbaglio più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: angoli orientati; radianti e lunghezza dell'arco; circonferenza goniometrica; seno e coseno; tangente; relazione fondamentale; angoli associati; valori notevoli; triangolo rettangolo; funzioni goniometriche inverse; area di un triangolo; teorema dei seni; teorema del coseno; formule di addizione; duplicazione e bisezione; equazioni goniometriche; selezione delle soluzioni in un intervallo; disequazioni goniometriche; sinusoidi, ampiezza, periodo e fase
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi da «Angoli orientati e radianti» a «Ripasso e collegamenti»; unità «Trigonometria» del percorso guidato
---
Ottavia Lanzoni ha scritto queste trenta voci per la scuola di {{colonia}}, raccogliendo i termini che Nicolò Fabbriani aveva sottolineato nei quaderni del radar, della gola, della marea e del sestante. Per ogni termine la voce dà la definizione, un esempio e, quando serve, lo sbaglio che la classe ha commesso più spesso.

## Come sono ordinate le voci {#ordine}

L'ordine va dagli angoli alle funzioni periodiche. Il primo gruppo riguarda la misura degli angoli, il secondo la circonferenza goniometrica e le funzioni definite su di essa, il terzo i triangoli rettangoli e le funzioni inverse. Il quarto gruppo raccoglie i teoremi sui triangoli qualunque e le identità, il quinto le equazioni, le disequazioni e le sinusoidi. Ogni gruppo comprende sei voci.

## Angoli e misure {#angoli}

**Angolo orientato.** Una rotazione con un verso: positivo in senso antiorario, negativo in senso orario. Angoli che differiscono di un giro indicano la stessa direzione e restano rotazioni diverse.

**Radiante.** L'unità che misura un angolo con il rapporto fra l'arco che sottende e il raggio, $\theta=s/r$. L'angolo giro vale $2\pi$ radianti, e $180°=\pi$; le formule della trigonometria con variabile reale usano i radianti.

**Lunghezza dell'arco.** Il prodotto del raggio per l'angolo al centro in radianti, $s=r\theta$. Con l'angolo in gradi la formula diventa $s=r\theta\pi/180$, e dimenticare la conversione moltiplica l'arco per circa 57.

**Velocità angolare.** L'angolo percorso nell'unità di tempo, in radianti al secondo o all'ora. Tutti i punti di un corpo rigido che ruota hanno la stessa velocità angolare, mentre la velocità lungo l'arco cresce con la distanza dall'asse, $v=\omega r$.

**Rilevamento.** L'angolo usato in navigazione, contato dal nord in senso orario. Si passa all'angolo della circonferenza goniometrica, contato dall'est in senso antiorario, con $\theta=90°-\text{rilevamento}$.

**Approssimazione degli angoli piccoli.** Per un angolo piccolo $x$ in radianti, $\sin x\approx x\approx\tan x$, con errori relativi circa $x^2/6$ e $x^2/3$. Vale con l'angolo in radianti, e sopra i 10 o 15 gradi va abbandonata.

## La circonferenza goniometrica {#circonferenza}

**Circonferenza goniometrica.** La circonferenza di raggio 1 con centro nell'origine, sulla quale una rotazione $\theta$ dal semiasse positivo delle $x$ individua il punto $(\cos\theta;\sin\theta)$. Sul grafico del seno l'ascissa è l'angolo, sulla circonferenza l'ascissa è il coseno.

**Seno.** L'ordinata del punto della circonferenza goniometrica, positiva nella metà superiore; in un triangolo rettangolo, il rapporto fra il cateto opposto e l'ipotenusa. Ha periodo $2\pi$ ed è una funzione dispari, $\sin(-\theta)=-\sin\theta$.

**Coseno.** L'ascissa del punto della circonferenza goniometrica, positiva nella metà destra; in un triangolo rettangolo, il rapporto fra il cateto adiacente e l'ipotenusa. Ha periodo $2\pi$ ed è una funzione pari.

**Tangente.** Il rapporto $\sin\theta/\cos\theta$, definito dove il coseno è diverso da zero; geometricamente, l'ordinata del punto in cui il raggio prolungato incontra la retta $x=1$, e la pendenza della direzione $\theta$. Ha periodo $\pi$.

**Relazione fondamentale.** L'identità $\cos^2\theta+\sin^2\theta=1$, che segue dal teorema di Pitagora applicato alle coordinate del punto. Dal seno e dal quadrante dà il coseno, e il quadrante decide il segno.

**Angoli associati.** Angoli come $-\theta$, $\pi-\theta$, $\pi+\theta$ e $\theta+\pi/2$, legati a $\theta$ da simmetrie o rotazioni della circonferenza. Hanno seno e coseno uguali a quelli di $\theta$ in valore assoluto, con segni dettati dal quadrante, o scambiati fra loro.

## Triangoli e funzioni inverse {#triangoli}

**Valori notevoli.** I valori esatti di seno, coseno e tangente per 0, 30, 45, 60 e 90 gradi, ricavati dal triangolo rettangolo isoscele e dal mezzo triangolo equilatero. Usarli evita gli arrotondamenti intermedi.

**Angolo di elevazione.** L'angolo fra l'orizzontale e la direzione di un punto più alto dell'osservatore; quello verso un punto più basso si chiama angolo di depressione. Il dislivello è la distanza orizzontale per la tangente, da sommare all'altezza dell'occhio.

**Arcoseno.** La funzione che a un numero $s$ con $|s|\le1$ associa l'angolo fra $-\pi/2$ e $\pi/2$ con seno $s$. Restituisce un solo angolo, e un problema può ammettere anche il supplementare.

**Arcocoseno.** La funzione che a un numero $c$ con $|c|\le1$ associa l'angolo fra $0$ e $\pi$ con coseno $c$. Fra $0$ e $\pi$ il coseno distingue gli angoli acuti dagli ottusi, e per questo l'arcocoseno risolve senza ambiguità gli angoli di un triangolo.

**Arcotangente.** La funzione che a ogni numero reale $t$ associa l'angolo fra $-\pi/2$ e $\pi/2$, estremi esclusi, con tangente $t$. Dà l'inclinazione di una pendenza; per una direzione nel piano il quadrante va deciso con i segni delle componenti.

**Triangolazione.** Il metodo che ricava la posizione di un punto irraggiungibile da una base di lunghezza nota e da due angoli misurati ai suoi estremi, con il teorema dei seni. La base va scelta in modo che il triangolo non abbia angoli troppo piccoli.

## Teoremi e identità {#teoremi}

**Formula dell'area.** L'area di un triangolo è metà del prodotto di due lati per il seno dell'angolo compreso, $K=\tfrac12bc\sin A$. Angoli supplementari danno la stessa area.

**Teorema dei seni.** In ogni triangolo $a/\sin A=b/\sin B=c/\sin C$, e il rapporto comune è il diametro della circonferenza circoscritta. Risolve un triangolo noti un lato e due angoli.

**Teorema del coseno.** In ogni triangolo $a^2=b^2+c^2-2bc\cos A$; per un angolo retto si riduce al teorema di Pitagora. Risolve un triangolo noti due lati e l'angolo compreso, oppure tre lati; il segno del coseno segnala gli angoli ottusi.

**Caso ambiguo.** La situazione in cui sono noti due lati e un angolo non compreso, e il teorema dei seni dà per un angolo due valori supplementari. Entrambi vanno controllati: possono esistere due triangoli, uno solo o nessuno.

**Formule di addizione.** Le identità $\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$ e $\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$, conseguenza di una rotazione. Il seno di una somma è diverso dalla somma dei seni.

**Formule di duplicazione e bisezione.** Le identità $\sin2x=2\sin x\cos x$ e $\cos2x=1-2\sin^2x=2\cos^2x-1$, e quelle che ne derivano per la metà di un angolo, $\cos^2(x/2)=(1+\cos x)/2$. Nella bisezione il segno della radice si sceglie dal quadrante di $x/2$.

## Equazioni e sinusoidi {#sinusoidi}

**Equazione goniometrica.** Un'equazione in cui l'incognita compare nell'argomento di funzioni goniometriche. Si risolve trovando gli angoli di un giro e aggiungendo la periodicità; prima di dividere per un'espressione si controllano i valori che la annullano.

**Famiglia di soluzioni.** L'insieme delle soluzioni ottenute da un angolo aggiungendo multipli interi del periodo, come $x=\pi/6+2k\pi$. Un'equazione con il seno o con il coseno ha di solito due famiglie per giro; se l'argomento è $2x$, si divide per 2 anche il termine periodico.

**Disequazione goniometrica.** Una disuguaglianza fra espressioni goniometriche, che si risolve leggendo un arco della circonferenza o un tratto del grafico in un periodo, e aggiungendo poi la periodicità. In un intervallo assegnato si selezionano gli interi ammessi.

**Sinusoide.** Il grafico di una funzione del tipo $D+A\sin(\omega t+\varphi)$, che descrive i fenomeni periodici regolari: maree, temperature giornaliere, ore di luce. Nasce dalla proiezione di un moto circolare uniforme.

**Periodo.** L'intervallo dopo il quale una funzione periodica ripete i suoi valori; per $\sin(\omega t)$ vale $2\pi/|\omega|$. Moltiplicare l'argomento per $\omega$ divide il periodo per $\omega$, e lo sbaglio più frequente è moltiplicarlo.

**Fase.** Il termine $\varphi$ che colloca l'inizio del ciclo di una sinusoide; scritta come $\sin(\omega(t-t_0))$, la sinusoide è spostata di $t_0$ nel tempo. Insieme al livello medio, all'ampiezza e al periodo, la fase completa la descrizione.

## Per verificare le voci {#verifica}

::: esercizio Un angolo associato [base]
Calcola seno e coseno di $5\pi/6$ con l'angolo associato del primo quadrante, e controlla la relazione fondamentale.
>>> soluzione
$5\pi/6=\pi-\pi/6$: il seno resta, il coseno cambia segno. $\sin\tfrac{5\pi}6=\tfrac12$, $\cos\tfrac{5\pi}6=-\tfrac{\sqrt3}2$, e $\tfrac14+\tfrac34=1$.
:::

::: esercizio Ampiezza e periodo [base]
Indica livello medio, ampiezza e periodo di $y=4+3\sin(2t)$.
>>> soluzione
Livello medio 4, ampiezza 3, periodo $2\pi/2=\pi$. La funzione oscilla fra 1 e 7.
:::
