---
id: m03
titolo: Dalle coppie agli orbitali
sottotitolo: La forma della buca di energia e la vibrazione delle molecole, le entalpie di legame usate per stimare l'energia delle reazioni, i legami sigma e pi greco e gli orbitali molecolari che spiegano il magnetismo dell'ossigeno
tipo: capitolo
livello: approfondisci
minuti: 75
luogo: sito:faro
concetti: funzione di Morse e vibrazione molecolare; energia di dissociazione ed energia di punto zero; entalpie di legame ed entalpie di reazione; teoria del legame di valenza; legami sigma e pi greco; orbitali molecolari e ordine di legame; paramagnetismo dell'ossigeno
fonti: P. M. Morse, Diatomic molecules according to the wave mechanics. II. Vibrational levels, Physical Review 34 (1929) 57-64; R. S. Mulliken, Spectroscopy, molecular orbitals, and chemical bonding, Nobel Lecture, 1966; B. Ruscic e altri, Active Thermochemical Tables, Argonne National Laboratory, versione 1.122; P. W. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 9; Libro della galassia, capitolo «Legame covalente ed energia di legame», sezioni da «La forma della buca di potenziale» a «Gli orbitali molecolari»
---
## La torre del faro {#faro}

Il faro del porto di {{colonia}} è una torre di metallo alta una ventina di metri, che guida le navette in atterraggio con luci e segnali radio. Alla sua base ci sono i serbatoi di idrogeno e ossigeno liquidi che alimentano i motori, e una piccola sala tecnica dove Lautaro Salgado controlla ogni giorno la purezza dei propellenti. Sulla parete della sala è appeso un diagramma con due livelli di energia e quattro frecce, che Lautaro mostra a chi lo visita: è il diagramma degli orbitali molecolari dell'ossigeno, e spiega una proprietà che i tecnici del porto osservano ogni volta che riempiono un serbatoio. Questo capitolo segue il legame covalente dalla sua descrizione con le coppie di Lewis a quella con gli orbitali.

## La forma della buca {#morse}

La curva dell'energia di una molecola biatomica in funzione della distanza fra i nuclei contiene più informazione della sola lunghezza e della sola energia di legame. Nel 1929 Philip Morse propose di descriverla con la funzione

$$V(r) = D_e\left[1 - e^{-a(r - r_e)}\right]^2 - D_e,$$

che vale $-D_e$ nel minimo, a $r = r_e$, e tende a zero a grande distanza. Per l'idrogeno, con $D_e = 4{,}748$ elettronvolt, il parametro $a$ che fissa la larghezza della buca vale $0{,}01944$ per picometro. Vicino al minimo la funzione si comporta come l'energia di una molla, con costante elastica $k = 2D_e a^2$, circa 575 newton per metro. Nel moto di vibrazione conta la massa ridotta dei due nuclei, metà della massa di un atomo di idrogeno, e la pulsazione vale circa $8{,}29\cdot10^{14}$ radianti al secondo.

La meccanica quantistica assegna a un oscillatore livelli di energia $(v + \tfrac12)\hbar\omega$, e il livello più basso ha energia $\tfrac12\hbar\omega$. Per una mole di molecole di idrogeno vale circa 26,3 kilojoule, vicinissimo alla differenza fra la profondità della buca e l'energia di dissociazione misurata, 26,0. Nella molecola di deuterio la curva è la stessa, perché dipende dagli elettroni e dalle cariche dei nuclei, mentre la massa ridotta è doppia: l'energia di punto zero è minore di un fattore $\sqrt2$, e il legame richiede qualche kilojoule in più per essere spezzato.

## La molla e lo spettro {#vibrazioni}

La costante elastica di un legame si misura nello spettro infrarosso. Una molecola che vibra assorbe fotoni la cui frequenza coincide con quella della sua vibrazione, e il numero d'onda della riga di assorbimento dà la pulsazione $\omega$; dalla massa ridotta si ricava $k = m_r\omega^2$. I valori raccontano la forza dei legami in un'altra lingua: circa 480 newton per metro per il legame fra idrogeno e cloro, circa 1200 per il doppio legame fra carbonio e ossigeno dei carbonili, circa 2300 per il triplo legame dell'azoto. Un legame più forte è anche una molla più rigida. L'azoto, però, è trasparente all'infrarosso, perché la vibrazione di una molecola formata da due atomi uguali lascia invariato il momento dipolare; la sua frequenza si misura con un'altra tecnica, la spettroscopia Raman, che osserva la luce diffusa dalle molecole e i piccoli spostamenti di colore che le vibrazioni le imprimono.

## Le energie di legame e le reazioni {#energie}

Le entalpie di legame permettono di capire da dove viene l'energia di una reazione. Nella reazione fra idrogeno e cloro gassosi si rompono un legame fra idrogeni, 436,0 kilojoule per mole, e un legame fra cloro, 243,4, e si formano due legami fra idrogeno e cloro, 432,0 ciascuno. Il bilancio è

$$\Delta_\mathrm{r}H = 436{,}0 + 243{,}4 - 2 \times 432{,}0 = -184{,}6\un{kJ},$$

esattamente il doppio dell'entalpia di formazione dell'acido cloridrico. La reazione libera energia perché al posto del legame debole del cloro si forma un secondo legame forte quasi quanto quello dell'idrogeno.

Per le molecole poliatomiche i legami di uno stesso tipo non sono equivalenti. Le quattro energie necessarie per staccare uno dopo l'altro gli atomi di idrogeno del metano variano fra circa 340 e circa 460 kilojoule per mole, e la loro media, 416, è l'entalpia media del legame fra carbonio e idrogeno. Le tabelle di entalpie medie danno stime con un errore tipico di qualche decina di kilojoule; per calcoli più precisi conviene usare le energie dei legami che si rompono e si formano davvero, o le entalpie di formazione. Le entalpie mostrano anche l'effetto delle coppie solitarie: il legame semplice fra due ossigeni del perossido di idrogeno vale circa 144 kilojoule per mole, ed è per questo che i perossidi si decompongono facilmente.

## La sovrapposizione degli orbitali {#valenza}

La teoria di Heitler e London, estesa da Linus Pauling e John Slater, descrive il legame come la sovrapposizione di due orbitali atomici, ciascuno con un elettrone, nella regione fra i nuclei. Nel legame $\sigma$ gli orbitali si sovrappongono lungo l'asse che unisce i nuclei, e la densità elettronica ha simmetria cilindrica attorno all'asse: sono legami $\sigma$ quello dell'idrogeno, fra due orbitali $1s$, e quello del cloro, fra due orbitali $3p$ orientati l'uno verso l'altro. Nel legame $\pi$ due orbitali $p$ paralleli si sovrappongono lateralmente, sopra e sotto l'asse, e sull'asse stesso la densità è nulla.

Un legame semplice è sempre $\sigma$. Nei legami multipli il primo è $\sigma$ e gli altri sono $\pi$: il doppio legame contiene un $\sigma$ e un $\pi$, il triplo un $\sigma$ e due $\pi$ perpendicolari. La sovrapposizione laterale è meno efficace di quella frontale, e un legame $\pi$ è di solito più debole del $\sigma$ fra gli stessi atomi: è la ragione per cui un doppio legame vale meno di due semplici. Il legame $\pi$ ha però una conseguenza strutturale: per conservare la sovrapposizione gli orbitali devono restare paralleli, e la rotazione attorno a un doppio legame è bloccata.

## La rotazione bloccata {#rotazione}

Per far ruotare di novanta gradi le due metà della molecola di etilene attorno al doppio legame bisogna rompere il legame $\pi$, cioè spendere circa 270 kilojoule per mole. A temperatura ambiente l'energia termica è cento volte più piccola, e la rotazione non avviene. Per questo esistono molecole che differiscono soltanto per la disposizione dei gruppi attorno a un doppio legame, gli isomeri geometrici, con proprietà diverse e stabili. Un fotone di luce visibile, con un'energia di duecento o trecento kilojoule per mole, può invece indebolire il legame $\pi$ quanto basta per permettere la rotazione: è il meccanismo con cui le molecole dell'occhio catturano la luce, raccontato in un altro modulo di questo pianeta.

## Gli orbitali molecolari {#orbitali-molecolari}

Friedrich Hund e Robert Mulliken svilupparono negli stessi anni una descrizione diversa, che tratta la molecola come un tutto. Gli elettroni occupano orbitali molecolari, estesi su tutti i nuclei, costruiti combinando gli orbitali atomici. Due orbitali $1s$ di due atomi di idrogeno si combinano in due modi: sommandoli si ottiene un orbitale di legame $\sigma_{1s}$, con la densità concentrata fra i nuclei e un'energia più bassa degli orbitali atomici; sottraendoli si ottiene un orbitale di antilegame $\sigma^*_{1s}$, con un piano nodale fra i nuclei e un'energia più alta. L'ordine di legame si definisce come metà della differenza fra gli elettroni negli orbitali di legame e in quelli di antilegame. Per l'idrogeno vale uno; per lo ione $\mathrm{H_2^+}$, con un solo elettrone, un mezzo, e infatti la sua energia di dissociazione, 256 kilojoule per mole, è poco più della metà di quella dell'idrogeno; per l'elio, con due elettroni di legame e due di antilegame, zero, e la molecola $\mathrm{He_2}$ non si forma.

## L'ossigeno magnetico {#ossigeno}

Per le molecole del secondo periodo si combinano gli orbitali $2s$ e $2p$. Nell'ossigeno i dodici elettroni di valenza occupano, in ordine, $\sigma_{2s}$, $\sigma^*_{2s}$, $\sigma_{2p}$ e i due $\pi_{2p}$; restano due elettroni per i due orbitali $\pi^*_{2p}$, di uguale energia, e per la regola di Hund li occupano separatamente con spin paralleli. L'ordine di legame vale due, come nella struttura di Lewis, ma la molecola ha due elettroni spaiati: è paramagnetica. Lautaro lo mostra ai visitatori della sala tecnica: l'ossigeno liquido versato fra i poli di una calamita resta sospeso fra di essi, mentre l'azoto liquido scorre via. Nessuna struttura di Lewis con l'ottetto per entrambi gli atomi prevede elettroni spaiati. Il paramagnetismo dell'ossigeno fu uno dei primi successi della teoria degli orbitali molecolari, e resta l'esempio più semplice di una proprietà che le coppie localizzate non sanno spiegare.

La teoria prevede anche come cambia il legame togliendo o aggiungendo elettroni. Lo ione $\mathrm{O_2^+}$ perde un elettrone di antilegame e ha ordine due e mezzo, con un legame più corto, 112 picometri contro 121; lo ione superossido $\mathrm{O_2^-}$ ha ordine uno e mezzo, lo ione perossido $\mathrm{O_2^{2-}}$ ordine uno, con legami sempre più lunghi.

## Esercizi {#esercizi}

::: esercizio L'azoto e i suoi ioni [medio]
Usando l'ordine degli orbitali molecolari dell'azoto, in cui i $\pi_{2p}$ precedono il $\sigma_{2p}$, calcola l'ordine di legame di $\mathrm{N_2}$ e di $\mathrm{N_2^+}$. Quale dei due ha il legame più lungo?
>>> soluzione
$\mathrm{N_2}$: otto elettroni di legame e due di antilegame, ordine tre. $\mathrm{N_2^+}$ perde un elettrone di legame: ordine due e mezzo, legame più lungo.
:::

::: esercizio Stima con le entalpie [medio]
Stima l'entalpia della reazione $\mathrm{N_2} + 3\,\mathrm{H_2} \rightarrow 2\,\mathrm{NH_3}$ con le entalpie di legame: N≡N 945, H–H 436, N–H 391 kilojoule per mole.
>>> soluzione
$945 + 3 \times 436 - 6 \times 391 = -93$ kilojoule, vicino al valore che si ricava dalle entalpie di formazione, circa $-92$.
:::

::: esercizio La molla del cloruro di idrogeno [avanzato]
La vibrazione del cloruro di idrogeno assorbe a circa 2886 per centimetro. Calcola la costante elastica del legame, con massa ridotta di circa $1{,}63\cdot10^{-27}$ chilogrammi.
>>> soluzione
$\omega = 2\pi c\tilde\nu \approx 5{,}44\cdot10^{14}$ radianti al secondo; $k = m_r\omega^2 \approx 482$ newton per metro.
:::
