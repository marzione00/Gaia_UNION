---
id: m09
titolo: Dalla terza legge di Keplero ai periodi di pochi giorni
sottotitolo: Derivazione della legge e della sua forma pratica
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:arco
concetti: terza legge di Keplero; periodo orbitale; massa stellare; zona abitabile; nana rossa
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11ª ed., appendice; registro delle nane di {{colonia}}; Libro della galassia, capitolo «Abitabilità attorno alle nane rosse», sezione Anni di pochi giorni
c-gr: g/9.81
---

L'arco di roccia sul bordo orientale del cratere offre il punto da cui si osserva l'intero campo di telescopi, e il programma vi tiene le esercitazioni di calcolo in tuta.

## Il punto di partenza {#partenza}

| Elemento | Contenuto |
|---|---|
| forza gravitazionale | $GMm/a^2$ |
| forza centripeta per un'orbita circolare | $m\omega^2a$ |
| velocità angolare | $\omega=2\pi/P$ |
| condizione di orbita | le due forze si eguagliano |

La quarta riga è la condizione che genera la legge, e il registro delle nane annota che vale per orbite circolari, mentre per quelle ellittiche $a$ è il semiasse maggiore.

## La derivazione {#derivazione}

| Passo | Risultato |
|---|---|
| uguaglianza delle forze | $GMm/a^2=m\omega^2a$ |
| semplificazione della massa del pianeta | $GM/a^2=\omega^2a$ |
| sostituzione della velocità angolare | $GM/a^2=4\pi^2a/P^2$ |
| soluzione per il periodo | $P^2=4\pi^2a^3/(GM)$ |

La seconda riga contiene la proprietà notevole della derivazione: la massa del pianeta scompare, quindi il periodo dipende solo dalla massa della stella e dal semiasse.

| Verifica dimensionale | Contenuto |
|---|---|
| primo membro | secondi al quadrato |
| secondo membro | metri cubi diviso per metri cubi al secondo meno due |
| esito | le due parti hanno le stesse unità |

La terza riga chiude il controllo, e il quaderno prescrive di eseguirlo prima di ogni sostituzione numerica.

## La forma pratica {#pratica}

| Passo | Risultato |
|---|---|
| scrittura per la Terra | $P_\oplus^2=4\pi^2a_\oplus^3/(GM_\odot)$ |
| rapporto fra i due casi | $(P/P_\oplus)^2=(a/a_\oplus)^3(M_\odot/M)$ |
| con le unità opportune | $P=365{,}25\sqrt{a^3/M}$ giorni |
| condizioni | $a$ in unità astronomiche, $M$ in masse solari |

La terza riga è la forma che il programma usa per ogni voce del censimento, e il registro delle nane annota che elimina tutte le costanti fisiche.

| Grandezza | Verifica sulla Terra |
|---|---|
| semiasse | 1 unità astronomica |
| massa stellare | 1 massa solare |
| periodo calcolato | 365,25 giorni |
| esito | la formula si riduce all'identità |

La quarta riga è il controllo più semplice, e il quaderno lo richiede ogni volta che si riscrive la formula a memoria.

## L'applicazione alle nane rosse {#applicazione}

| Stella | Massa | Bordo interno conservativo | Periodo |
|---|---|---|---|
| TRAPPIST-1 | 0,090 masse solari | 0,0223 unità astronomiche | 4,1 giorni |
| Proxima Centauri | 0,122 | 0,038 | 7,7 |
| nana rossa di 0,3 masse solari | 0,30 | 0,139 | 34,7 |
| il Sole | 1,00 | 0,950 | 338 |

Le quattro righe mostrano che il periodo al bordo interno cresce con la massa della stella, e il registro delle nane spiega perché nella sezione seguente.

| Passo | Risultato |
|---|---|
| bordo interno | $a=\sqrt{L/S_{eff}}$ |
| sostituzione nella terza legge | $P=365{,}25\sqrt{L^{3/2}/(S_{eff}^{3/2}M)}$ |
| relazione fra massa e luminosità per le stelle piccole | $L\propto M^{2{,}5}$ circa |
| esito | $P\propto M^{2{,}75}$ |

L'ultima riga è il risultato notevole di questa combinazione: il periodo al bordo della zona abitabile cresce quasi come la massa stellare elevata alla terza, quindi una stella dieci volte meno massiccia dà un periodo circa cinquecentosessanta volte più breve.

## Verifica sui dati del censimento {#verifica}

| Stella | Massa | Periodo misurato del pianeta nella zona | Periodo previsto dalla relazione |
|---|---|---|---|
| TRAPPIST-1 | 0,090 | 6,09 giorni | 5,9 |
| Proxima Centauri | 0,122 | 11,17 | 12,2 |
| una M3 del censimento | 0,31 | 19,4 | 18,6 |
| una M1 del censimento | 0,48 | 61,2 | 59,8 |

Le quattro righe concordano entro il nove per cento, e il registro delle nane annota che la relazione fra massa e luminosità introduce la dispersione maggiore.

## Le ipotesi della derivazione {#ipotesi}

| Ipotesi | Contenuto | Validità per i pianeti censiti |
|---|---|---|
| orbita circolare | semplificazione | buona, eccentricità mediana 0,004 |
| massa del pianeta trascurabile | si semplifica comunque | esatta nella forma usata |
| nessuna perturbazione da altri pianeti | approssimazione | debole, nei sistemi risonanti |
| stella puntiforme | approssimazione | buona oltre pochi raggi stellari |

La terza riga è l'ipotesi più debole nei sistemi come TRAPPIST-1, dove i pianeti si perturbano a vicenda, e il programma ne trae vantaggio invece di subirla.

| Conseguenza delle perturbazioni | Contenuto |
|---|---|
| i tempi di transito variano | di minuti, con periodicità propria |
| le variazioni dipendono dalle masse | sì |
| si possono invertire per ricavare le masse | sì |
| precisione ottenibile sulle masse | fino al sei per cento |

L'ultima riga è il risultato che nessun altro metodo raggiunge su pianeti terrestri, e il registro delle nane annota che la violazione dell'ipotesi è diventata lo strumento di misura principale.

## Un controllo numerico {#controllo}

| Sistema | Semiasse | Massa stellare | Periodo calcolato | Periodo misurato |
|---|---|---|---|---|
| Terra attorno al Sole | 1 unità astronomica | 1 massa solare | 365,25 giorni | 365,26 |
| Proxima b | 0,0485 | 0,122 | 11,17 | 11,19 |
| pianeta e di TRAPPIST-1 | 0,02925 | 0,090 | 6,09 | 6,10 |
| {{pianeta}} attorno a {{stella}} | {{a|4}} | 1,88 | {{year|2}} | {{year|2}} |

Le prime tre righe concordano entro il due per mille, e il registro delle nane annota che la relazione vale perché la massa del pianeta è trascurabile rispetto a quella della stella.

| Grandezza | Proxima b | Pianeta e di TRAPPIST-1 |
|---|---|---|
| massa del pianeta | circa 1,1 masse terrestri | circa 0,69 |
| massa in unità di massa stellare | 2,7×10⁻⁵ | 2,3×10⁻⁵ |
| errore commesso trascurandola | 0,0013 per cento | 0,0011 |

L'ultima riga è inferiore all'errore di misura dei periodi, e questo giustifica la forma semplificata della relazione.

## La forma pratica della relazione {#pratica}

| Forma | Espressione | Unità |
|---|---|---|
| generale | $P^2=4\pi^2 a^3/(GM)$ | secondi, metri, chilogrammi |
| pratica | $P=365{,}25\sqrt{a^3/M}$ | giorni, unità astronomiche, masse solari |
| invertita per il semiasse | $a=(P/365{,}25)^{2/3}M^{1/3}$ | le stesse |
| invertita per la massa | $M=a^3/(P/365{,}25)^2$ | le stesse |

La quarta riga è la forma che il programma usa più spesso, perché i periodi si misurano con precisione molto maggiore delle masse stellari.

| Grandezza | Precisione tipica nel censimento |
|---|---|
| periodo orbitale | una parte su centomila |
| semiasse maggiore | un per cento |
| massa stellare | dal tre al dieci per cento |

La prima riga discende dall'accumulo di molti transiti, e il registro delle nane annota che la relazione trasferisce quella precisione alla massa stellare quando il semiasse è noto per altra via.

## Domande {#esercizi}

::: esercizio La massa che scompare [base]
Perché il periodo orbitale non dipende dalla massa del pianeta?
>>> soluzione
Perché compare a entrambi i membri dell'uguaglianza fra forza gravitazionale e forza centripeta, e si semplifica.
:::

::: esercizio Il periodo al bordo interno [medio]
Calcola il periodo al bordo interno conservativo di una nana rossa di 0,3 masse solari e luminosità 0,0215 solari.
>>> soluzione
$a=\sqrt{0{,}0215/1{,}107}=0{,}139$ unità astronomiche, quindi $P=365{,}25\sqrt{0{,}139^3/0{,}30}=34{,}7$ giorni.
:::

::: esercizio La dipendenza dalla massa [avanzato]
Perché il periodo al bordo della zona abitabile cresce quasi come il cubo della massa stellare?
>>> soluzione
Perché due dipendenze si compongono. La distanza del bordo scala come la radice della luminosità, e per le stelle di piccola massa la luminosità scala come la massa elevata a circa 2,5, quindi la distanza va come $M^{1{,}25}$. Il periodo scala come la radice del cubo della distanza diviso la massa, cioè come $a^{1{,}5}M^{-0{,}5}$, e sostituendo si ottiene $M^{1{,}875}M^{-0{,}5}=M^{1{,}375}$ per il periodo al quadrato, quindi $M^{2{,}75}$ per il periodo. Una stella dieci volte meno massiccia dà quindi un periodo circa cinquecentosessanta volte più breve.
:::
