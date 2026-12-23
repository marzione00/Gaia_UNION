---
id: m09
titolo: Da dove viene l'entalpia
sottotitolo: In un impianto abbandonato di {{pianeta}}, Kiran Mehta ricava le tre formule che i moduli usano senza dimostrarle: il lavoro di espansione come $-\Delta n RT$, la relazione fra entalpia ed energia interna, e la legge di Hess come conseguenza del fatto che l'entalpia è una funzione di stato
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: primo principio della termodinamica; lavoro di espansione; entalpia e variazione di entalpia; legge di Hess; sistema e ambiente; bomba calorimetrica
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 2A, 2B e 2C; E. Fermi, Thermodynamics, Dover, 1956, capitoli 1 e 2; Libro della galassia, capitolo «Termochimica e calorimetria», sezioni «Il primo principio della termodinamica» e «L'entalpia»
c-rt: 8.314*T/1000
---
## Il cilindro {#cilindro}

Nell'impianto abbandonato lungo la galleria est, dove la colonia teneva la prima caldaia, è rimasto un cilindro con il pistone libero, usato un tempo per compensare le dilatazioni del circuito. Kiran Mehta ci porta gli studenti più grandi di Tiago Ferreira perché quel pistone, dice, è il disegno che si trova in ogni libro di termodinamica, e qui è di metallo.

«Le formule del capitolo le avete usate», comincia. «Oggi le ricaviamo, perché una formula ricavata una volta si ricorda meglio di una imparata dieci.»

## Prima: il lavoro di espansione {#lavoro}

Il pistone ha area $A$ e sopra di esso l'aria del pianeta preme con pressione $p_{\text{est}}$, esercitando una forza $F = p_{\text{est}} A$. Se il gas dentro il cilindro si espande e il pistone sale di un tratto $\mathrm{d}x$, il sistema compie contro quella forza un lavoro $F\,\mathrm{d}x$, e per la convenzione dei segni il lavoro fatto sul sistema è

$$\mathrm{d}w = -F\,\mathrm{d}x = -p_{\text{est}} A\,\mathrm{d}x = -p_{\text{est}}\,\mathrm{d}V .$$

Se la pressione esterna resta costante durante tutta l'espansione, l'integrazione è immediata:

$$w = -p_{\text{est}}\,\Delta V .$$

Per una reazione chimica che avviene all'aria aperta, la variazione di volume è dovuta quasi interamente ai gas, perché un litro di gas contiene centinaia di volte meno materia di un litro di solido o di liquido. Trattando i gas come ideali, $pV = nRT$, e a pressione e temperatura costanti si ha $p\,\Delta V = \Delta n_{\text{gas}} RT$, da cui

$$w = -\Delta n_{\text{gas}}\,R\,T .$$

Kiran fa osservare che del volume e dell'area del pistone nel risultato resta nulla, e che vi compaiono soltanto le moli di gas che nascono o spariscono. Alla temperatura di {{pianeta}}, $RT$ vale {{rt|2}} kilojoule per mole, ed è il lavoro associato a ogni mole di gas che nasce o sparisce.

::: figura libro-lavoro
{"w":640,"h":270,"items":[{"t":"line","p":[60,60,60,230],"c":"ax","w":2.4},{"t":"line","p":[60,230,200,230],"c":"ax","w":2.4},{"t":"line","p":[200,60,200,230],"c":"ax","w":2.4},{"t":"rect","p":[62,120,136,14],"c":"muted","r":1},{"t":"line","p":[130,120,130,70],"c":"ax","w":2},{"t":"rect","p":[62,90,136,14],"c":"muted","r":1,"dash":true},{"t":"arrow","p":[215,127,215,97],"c":"force2","w":2,"head":7},{"t":"text","p":[222,116],"s":"Δh","c":"force2","size":13,"a":"start"},{"t":"text","p":[130,185],"s":"gas","c":"ax","size":14},{"t":"arrow","p":[100,40,100,86],"c":"force4","w":2,"head":7},{"t":"text","p":[106,40],"s":"Pₑₛₜ","c":"force4","size":13,"a":"start"},{"t":"text","p":[130,255],"s":"il pistone sale contro Pₑₛₜ","c":"muted","size":11},{"t":"axes","o":[320,230],"x":[300,"V"],"y":[190,"P"],"sx":28,"sy":40},{"t":"poly","pts":[[376,230],[376,130.0],[544,130.0],[544,230]],"close":true,"fill":true,"c":"muted"},{"t":"line","p":[376,130.0,544,130.0],"c":"force4","w":2.6},{"t":"text","p":[460,185.0],"s":"|w| = Pₑₛₜ ΔV","c":"ax","size":13},{"t":"text","p":[376,248],"s":"V₁","c":"muted","size":12},{"t":"text","p":[544,248],"s":"V₂","c":"muted","size":12},{"t":"text","p":[312,134.0],"s":"Pₑₛₜ","c":"force4","size":12,"a":"end"}]}
---
Il lavoro di espansione contro una pressione esterna costante. A sinistra il gas spinge il pistone verso l'alto; a destra, nel piano pressione-volume, il lavoro ceduto all'ambiente è l'area del rettangolo di altezza $P_\mathrm{est}$ e base $\Delta V$.
:::

## Seconda: entalpia ed energia interna {#entalpia}

L'entalpia è definita da $H = U + pV$. Per una trasformazione a pressione costante,

$$\Delta H = \Delta U + p\,\Delta V .$$

Sostituendo il primo principio, $\Delta U = q + w$, e il lavoro appena ricavato, $w = -p\Delta V$, si ottiene

$$\Delta H = (q - p\,\Delta V) + p\,\Delta V = q_p .$$

La variazione d'entalpia a pressione costante coincide quindi con il calore scambiato: è questa la ragione per cui i chimici, che lavorano in recipienti aperti, tabulano entalpie invece di energie interne.

La stessa definizione, applicata ai gas con $p\Delta V = \Delta n_{\text{gas}} RT$, dà il legame fra le due grandezze:

$$\Delta H = \Delta U + \Delta n_{\text{gas}}\,R\,T ,$$

che serve a convertire la misura di una bomba calorimetrica, fatta a volume costante, nel valore tabulato. Kiran sottolinea una conseguenza che gli studenti trovano controintuitiva: in una reazione in cui il numero di moli di gas non cambia, le due grandezze coincidono, qualunque sia la pressione.

## Terza: la legge di Hess {#hess}

Resta la legge che l'esperimento delle serre ha verificato. Sia $H$ una funzione di stato, cioè una grandezza il cui valore dipende soltanto dallo stato del sistema. Si considerino tre stati, $A$, $B$ e $C$. Per definizione di differenza,

$$(H_B - H_A) + (H_C - H_B) = H_C - H_A ,$$

perché $H_B$ compare due volte con segni opposti e si cancella. Il primo termine è la variazione d'entalpia del passaggio da $A$ a $B$, il secondo quella da $B$ a $C$, il terzo quella diretta da $A$ a $C$: la somma delle tappe uguaglia il passaggio diretto.

La dimostrazione sta in una riga e di chimico non usa niente. Vale per qualunque funzione di stato, ed è per questo che la stessa proprietà si ritrova nelle quote di una carta topografica. Tutta la forza della legge di Hess sta nella premessa, cioè nel fatto che l'entalpia sia una funzione di stato, e quella premessa discende dalla sua definizione a partire da $U$, $p$ e $V$, che funzioni di stato sono.

Due corollari seguono subito. Invertire una reazione cambia il segno della sua entalpia, perché scambia gli estremi della differenza. Moltiplicare i coefficienti per un numero moltiplica l'entalpia per lo stesso numero, perché la grandezza è estensiva, cioè proporzionale alla quantità di materia che si trasforma.

## Quarta: l'equazione del calorimetro {#calorimetro}

Kiran aggiunge una dimostrazione breve, che serve in ogni relazione di laboratorio. In un calorimetro il sistema che reagisce e il contenuto del calorimetro, cioè la soluzione e le pareti, formano insieme un sistema isolato: il calore ceduto dall'uno è assorbito dall'altro, e la somma è nulla.

$$q_{\text{reazione}} + q_{\text{soluzione}} + q_{\text{calorimetro}} = 0$$

Con $q_{\text{soluzione}} = m c \Delta T$ e $q_{\text{calorimetro}} = C_{\text{cal}} \Delta T$ si ottiene

$$q_{\text{reazione}} = -(m c + C_{\text{cal}})\,\Delta T ,$$

che è la formula usata nelle misure. Il segno meno dice che se la temperatura sale il calore della reazione è negativo, cioè la reazione è esotermica. La costante del calorimetro compare perché le pareti fanno parte di ciò che si scalda, e trascurarla equivale a dire che il bicchiere resta freddo mentre il liquido dentro si scalda.

## Che cosa hanno richiesto le dimostrazioni {#richiesto}

Kiran chiude elencando le ipotesi, come fa sempre. Il lavoro $-p\Delta V$ richiede che la pressione esterna sia costante, condizione soddisfatta in un recipiente aperto. Il passaggio a $-\Delta n RT$ richiede che i gas siano ideali e che i volumi dei solidi e dei liquidi siano trascurabili: la prima ipotesi è buona alle pressioni di {{pianeta}}, la seconda lo è sempre, salvo nelle reazioni fra soli condensati, dove però il termine è minuscolo. L'uguaglianza $\Delta H = q_p$ richiede che l'unico lavoro sia quello di espansione, e cade in una cella elettrochimica, dove il sistema compie anche lavoro elettrico. La legge di Hess richiede soltanto che gli stati iniziale e finale delle due strade coincidano davvero, condizione che in laboratorio si traduce nell'indicare stati fisici e concentrazioni.

## Domande {#esercizi}

::: esercizio Il lavoro di una decomposizione [avanzato]
Nella decomposizione di una mole di calcare si forma una mole d'anidride carbonica, a pressione costante e alla temperatura media di {{pianeta}}. Quanto lavoro compie il sistema, e di quanto $\Delta H$ differisce da $\Delta U$?
>>> soluzione
$\Delta n_{\text{gas}} = +1$, quindi $w = -{{rt|2}}$ kilojoule e $\Delta H = \Delta U + {{rt|2}}$ kilojoule per mole: su 179 kilojoule, poco più dell'uno per cento.
:::

::: esercizio La bomba e la tazza [avanzato]
Una combustione misurata nella bomba dà $\Delta U = -2650$ kilojoule per mole, con tre moli di gas che diventano due. Quanto vale $\Delta H$?
>>> soluzione
$\Delta n_{\text{gas}} = -1$, quindi $\Delta H = -2650 - {{rt|2}} \approx -2652$ kilojoule per mole.
:::

::: esercizio La costante trascurata [avanzato]
Un calorimetro con costante 30 joule per kelvin contiene cento grammi di soluzione. Di quale percentuale si sbaglia l'entalpia di reazione trascurando la costante?
>>> soluzione
La capacità termica della soluzione è 418,6 joule per kelvin: trascurare 30 significa sottostimare il calore del $30/448{,}6 \approx 6{,}7$ per cento.
:::
