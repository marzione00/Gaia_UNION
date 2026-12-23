---
id: m03
titolo: Riconoscere molecole a mille anni luce
sottotitolo: Spettroscopia rotazionale e chimica a dieci kelvin
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: spettroscopia rotazionale; righe spettrali; transizioni molecolari; chimica a bassa temperatura; reazioni ione-molecola; energia di attivazione
fonti: C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, capitoli 1 e 4; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, capitoli 1, 4 e 10; E. Herbst, E. F. van Dishoeck, Complex Organic Interstellar Molecules, Annual Review of Astronomy and Astrophysics 47 (2009) 427-480; B. A. McGuire, 2021 Census of Interstellar Molecules, Astrophysical Journal Supplement 259 (2022) 30; Libro della galassia, capitolo «Elementi e molecole della vita nello spazio», sezioni «Riconoscere le molecole a distanza» e «Chimica a dieci kelvin»
---

## Il problema {#problema}

Una nube molecolare sta a migliaia di anni luce, ha una densità di mille particelle per centimetro cubo e una temperatura di dieci kelvin.

Nessuno può prelevarne un campione, e la sua composizione è nota con precisione maggiore di quella di molti minerali terrestri.

Il metodo è la spettroscopia, e la sua potenza dipende da un fatto: ogni molecola ha uno spettro proprio, determinato dalla sua struttura, che nessun'altra molecola riproduce.

## La rotazione di una molecola {#rotazione}

Una molecola può ruotare, e la meccanica quantistica impone che il momento angolare sia quantizzato.

Per una molecola lineare, l'energia dei livelli rotazionali vale

$$E_J = B\,J(J+1) , \qquad B = \frac{h^2}{8\pi^2 I} ,$$

con $J$ il numero quantico rotazionale, intero non negativo, e $I$ il momento d'inerzia.

Le transizioni permesse cambiano $J$ di una unità, quindi le frequenze emesse valgono

$$\nu_{J \to J-1} = \frac{2BJ}{h} ,$$

cioè una successione di righe equispaziate, separate da $2B/h$.

La successione è la firma: misurando la spaziatura si ricava il momento d'inerzia, e da questo la massa e la geometria della molecola.

## Un esempio {#esempio}

Il monossido di carbonio è la molecola più usata per tracciare le nubi, dopo l'idrogeno molecolare che è quasi invisibile.

Il suo momento d'inerzia vale $1{,}45\times10^{-46}$ kg·m², quindi

$$\frac{2B}{h} = \frac{h}{4\pi^2 I} = \frac{6{,}626\times10^{-34}}{4\pi^2 \times 1{,}45\times10^{-46}} = 1{,}158\times10^{11} \ \text{Hz} ,$$

cioè 115,8 gigahertz.

La riga osservata, la transizione da $J=1$ a $J=0$, sta a 115,271 gigahertz, e lo scarto dello 0,5 per cento rispetto al conto deriva dalla vibrazione di punto zero, che allunga in media il legame rispetto alla distanza di equilibrio usata qui.

Le transizioni successive stanno a 230,5, 345,8, 461,0 gigahertz, cioè a multipli interi della prima, e la regolarità è ciò che rende l'identificazione sicura.

## Perché servono le microonde {#microonde}

Le energie rotazionali sono piccolissime: la transizione del monossido di carbonio corrisponde a 5,5 kelvin di energia, cioè a una lunghezza d'onda di 2,6 millimetri.

Le righe cadono quindi nelle microonde e nel submillimetrico, intervalli che richiedono radiotelescopi invece di telescopi ottici.

La scelta è fortunata per due ragioni.

**Le nubi sono trasparenti.** La polvere assorbe l'ultravioletto e il visibile e lascia passare le microonde, quindi si vede dentro le nubi invece che soltanto la loro superficie.

**Le molecole sono eccitate.** A dieci kelvin i livelli rotazionali bassi sono popolati, quindi le molecole emettono. A energie maggiori servirebbero temperature che le nubi non hanno.

## La chimica a dieci kelvin {#chimica}

Resta il problema più difficile: come possano avvenire reazioni a dieci kelvin.

L'energia termica a quella temperatura vale $k_BT = 1{,}4\times10^{-22}$ joule, cioè 0,083 chilojoule per mole.

Una reazione ordinaria ha un'energia di attivazione di decine di chilojoule per mole, quindi la sua velocità a dieci kelvin è nulla per qualunque scopo pratico.

Il fattore di Boltzmann per una barriera di 20 chilojoule per mole a 10 kelvin vale

$$e^{-E_a/RT} = e^{-20\,000/(8{,}314 \times 10)} = e^{-241} = 10^{-105} ,$$

un numero che rende la reazione impossibile anche su tempi cosmologici.

## Le reazioni che funzionano {#funzionano}

La chimica delle nubi procede attraverso reazioni senza barriera, e ne esistono tre classi.

**Le reazioni ione-molecola.** Uno ione polarizza la molecola neutra che si avvicina, e l'attrazione che ne risulta accelera l'incontro invece di ostacolarlo. La velocità è alta e indipendente dalla temperatura.

**Le reazioni fra radicali.** Due specie con elettroni spaiati si legano senza barriera, perché il legame si forma appena si toccano.

**Le reazioni sulle superfici.** Gli atomi depositati sui grani migrano e si incontrano, e il grano assorbe l'energia liberata.

| Tipo di reazione | Costante di velocità tipica (cm³/s) | Dipendenza dalla temperatura |
|---|---|---|
| ione-molecola | 10⁻⁹ | nessuna o debole |
| radicale-radicale | 10⁻¹⁰ | nessuna |
| neutro-neutro con barriera | 10⁻³⁰ a 10 K | fortissima |
| su superficie di grano | dipende dalla migrazione | moderata |

La terza riga spiega perché la chimica delle nubi sia dominata da ioni e radicali: le reazioni ordinarie sono venti ordini di grandezza più lente.

## La catena dell'idrogeno molecolare {#catena}

Il punto di partenza di quasi tutta la chimica interstellare è lo ione $\mathrm{H_3^+}$, che si forma in due passi.

Un raggio cosmico ionizza l'idrogeno molecolare, producendo $\mathrm{H_2^+}$, che reagisce immediatamente con un'altra molecola di idrogeno dando $\mathrm{H_3^+}$ e un atomo di idrogeno.

Lo ione $\mathrm{H_3^+}$ cede facilmente un protone a quasi tutto, e questo avvia le catene che producono acqua, ammoniaca, metanolo e le molecole più complesse.

La velocità complessiva è limitata dal tasso di ionizzazione da raggi cosmici, misurato in circa $10^{-16}$ ionizzazioni per molecola al secondo, cioè una ogni trecento milioni di anni per molecola.

Il numero sembra irrisorio e basta comunque, perché le nubi durano a lungo. In dieci milioni di anni una molecola su trenta viene ionizzata, e ogni ione reagisce in pochi anni rigenerando idrogeno molecolare, quindi il ciclo si ripete.

## Il bilancio di una specie {#bilancio}

Per sapere quanto di una molecola ci sia in una nube serve un bilancio fra formazione e distruzione, e la struttura del conto è sempre la stessa.

La concentrazione stazionaria vale

$$n_X = \frac{\text{velocità di formazione}}{\text{velocità di distruzione per molecola}} .$$

Per una molecola formata da una reazione ione-molecola e distrutta dalla fotodissociazione, si ottiene

$$n_X = \frac{k\,n_A n_B}{G\,e^{-\gamma A_V}} ,$$

con $G$ il tasso di fotodissociazione nel campo di radiazione non schermato, $A_V$ l'estinzione visuale e $\gamma$ un coefficiente che dipende dalla molecola.

L'esponenziale è la ragione per cui le molecole esistono soltanto dentro le nubi: con $\gamma = 2$ e $A_V = 5$ magnitudini, il tasso di distruzione cala di un fattore $e^{10} = 2{,}2\times10^{4}$.

## Un conto completo {#completo}

Vale la pena di seguire un caso.

Il monossido di carbonio si forma, in una nube densa, prevalentemente dalla reazione fra lo ione $\mathrm{HCO^+}$ e un elettrone, con costante $k = 2{,}0\times10^{-7}$ centimetri cubi al secondo.

Con una concentrazione di $\mathrm{HCO^+}$ di $10^{-4}$ per centimetro cubo e di elettroni di $10^{-4}$, la velocità di formazione vale $2{,}0\times10^{-15}$ molecole per centimetro cubo al secondo.

La distruzione avviene per fotodissociazione, con tasso non schermato di $2{,}0\times10^{-10}$ al secondo, ridotto a $9{,}1\times10^{-15}$ a cinque magnitudini di estinzione.

La concentrazione stazionaria vale quindi

$$n_{\mathrm{CO}} = \frac{2{,}0\times10^{-15}}{9{,}1\times10^{-15}} = 0{,}22 \ \text{cm}^{-3} ,$$

che per una nube con $10^{3}$ idrogeni molecolari per centimetro cubo corrisponde a un'abbondanza relativa di $2{,}2\times10^{-4}$.

Il valore osservato è $10^{-4}$, quindi il conto, pur grossolano, coglie l'ordine di grandezza.

La concordanza entro un fattore due è il tipo di accordo che i modelli di astrochimica considerano buono, e il modulo sui limiti spiega perché.

## Il tempo per arrivare allo stato stazionario {#tempo}

Un bilancio stazionario vale soltanto se il sistema ha avuto il tempo di raggiungerlo.

Il tempo caratteristico è l'inverso della velocità di distruzione per molecola, cioè $1/(9{,}1\times10^{-15}) = 1{,}1\times10^{14}$ secondi, pari a 3,5 milioni di anni.

Le nubi vivono dieci milioni di anni, quindi il monossido di carbonio ha il tempo di equilibrarsi, appena.

Per molecole con tempi più lunghi lo stato stazionario non si raggiunge, e le abbondanze osservate dipendono dalla storia della nube invece che dalle condizioni attuali.

Fatima Al-Rashid insegna la regola come criterio di lettura: prima di interpretare un'abbondanza, si confronta il tempo di equilibrio con l'età della regione.

## Le molecole che il modello sbaglia {#sbaglia}

I modelli di astrochimica risolvono sistemi di migliaia di equazioni differenziali accoppiate, una per specie, con decine di migliaia di reazioni.

Il confronto con le osservazioni dà risultati molto diversi secondo la classe di molecole.

| Classe | Accordo fra modello e osservazione |
|---|---|
| specie biatomiche semplici | entro un fattore 2 |
| specie con 3-4 atomi | entro un fattore 5 |
| specie con 5-6 atomi | entro un fattore 10 |
| specie con 7 atomi o più | sottostimate di 10-1 000 volte |
| ioni | entro un fattore 3 |
| specie contenenti zolfo | sovrastimate di 10-100 volte |

La quarta riga e l'ultima sono i problemi aperti del campo.

**Le molecole grandi.** I modelli le producono soltanto nelle fasi calde, quando i ghiacci evaporano, e le osservazioni le trovano anche in nuclei freddi che non si sono mai scaldati.

**Lo zolfo.** Nelle nubi dense si trova soltanto l'uno per cento dello zolfo atteso dalle abbondanze cosmiche, e nessuno sa dove sia il resto. Le ipotesi includono zolfo elementare nei grani e catene di zolfo nei ghiacci, nessuna delle due confermata.

Fatima Al-Rashid considera il problema dello zolfo il più imbarazzante della disciplina, perché riguarda un elemento abbondante e un novantanove per cento mancante.

## Perché sulle molecole grandi i modelli sbagliano in un verso solo {#verso}

La sottostima sistematica delle molecole grandi ha una causa probabile.

I modelli includono le reazioni misurate in laboratorio, e le reazioni misurate sono quelle che qualcuno ha pensato di misurare.

Una reazione che nessuno ha studiato non compare nel modello, quindi il modello produce meno di quanto la natura faccia.

L'errore è quindi asimmetrico per costruzione, e questa è la ragione per cui gli astrochimici considerano la sottostima un indizio di reazioni mancanti invece che di osservazioni sbagliate.

Negli ultimi anni diverse reazioni neutro-neutro a bassa temperatura, ritenute impossibili, sono state misurate in laboratorio e sono risultate veloci, grazie a stati intermedi legati che aggirano la barriera.

Ogni reazione del genere aggiunta al modello alza le abbondanze previste, e la differenza con le osservazioni si riduce.

## Domande {#esercizi}

::: esercizio Le righe equispaziate [avanzato]
Perché lo spettro rotazionale di una molecola lineare è una successione di righe equispaziate?
>>> soluzione
Perché l'energia dei livelli vale $BJ(J+1)$ e le transizioni permesse cambiano $J$ di uno, quindi la frequenza emessa vale $2BJ/h$, proporzionale a $J$. Le righe cadono a multipli interi della prima.
:::

::: esercizio La frequenza del monossido di carbonio [avanzato]
Calcola la frequenza della transizione $J=1 \to 0$ con $I = 1{,}45\times10^{-46}$ kg·m².
>>> soluzione
$\nu = h/(4\pi^2 I) = 6{,}626\times10^{-34}/(4\pi^2 \times 1{,}45\times10^{-46}) = 1{,}16\times10^{11}$ hertz, cioè 116 gigahertz, contro i 115,271 osservati.
:::

::: esercizio La barriera impossibile [medio]
Perché una reazione con energia di attivazione di 20 kJ/mol è impossibile a 10 K?
>>> soluzione
Perché il fattore di Boltzmann vale $e^{-20\,000/(8{,}314 \times 10)} = e^{-241}$, cioè circa $10^{-105}$, un numero che rende la reazione inosservabile su qualunque tempo.
:::

::: esercizio Lo ione che avvia tutto [medio]
Come si forma lo ione $\mathrm{H_3^+}$ e perché è importante?
>>> soluzione
Un raggio cosmico ionizza l'idrogeno molecolare dando $\mathrm{H_2^+}$, che reagisce con un'altra molecola di idrogeno producendo $\mathrm{H_3^+}$. Lo ione cede facilmente un protone a quasi tutte le molecole, avviando le catene che producono acqua, ammoniaca e molecole complesse.
:::
