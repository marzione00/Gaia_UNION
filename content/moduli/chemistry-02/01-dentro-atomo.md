---
id: m01
titolo: Dentro l'atomo
sottotitolo: Protoni, neutroni ed elettroni, numero atomico e numero di massa, isotopi e ioni, con il vento della stella che arriva sul suolo di {{pianeta}}
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: protoni, neutroni ed elettroni; numero atomico e numero di massa; notazione dei nuclidi; isotopi; ioni; dimensioni dell'atomo e del nucleo; modello nucleare; frazionamento isotopico
fonti: E. Tiesinga, P. J. Mohr, D. B. Newell, B. N. Taylor, CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; R. H. Petrucci, F. G. Herring, J. D. Madura, C. Bissonnette, General Chemistry, 11ª edizione, Pearson, 2017, capitolo 2; Libro della galassia, capitolo «Atomi, isotopi e massa media»
c-rn: 1.2*28^(1/3)
c-ra: 111
c-rat: ra*1000/rn
c-vrat: rat^3
c-sc: rat/100
c-mn: 28*1.66054e-27
c-rho: mn/(4/3*pi*(rn*1e-15)^3)
c-fsw: 1/a^2
---
## La domanda di Matteo {#domanda}

Il primo giorno nel laboratorio di analisi di {{colonia}}, Matteo Brizzi osserva Ingrid Solheim mentre prepara un campione di regolito per lo spettrometro di massa. Il campione è una manciata di polvere grigia raccolta a pochi passi dalla cupola. Ingrid spiega che quella polvere contiene atomi arrivati dalla stella, trasportati dal vento stellare e conficcati nei granelli. Matteo chiede come si possa distinguere un atomo arrivato dalla stella da un atomo che stava già nella roccia, se sono atomi dello stesso elemento. La risposta richiede di guardare dentro l'atomo: atomi dello stesso elemento possono avere masse diverse, e le loro proporzioni dipendono dall'origine.

Questo capitolo descrive i costituenti dell'atomo, i numeri che lo identificano e le due varianti più importanti di un atomo neutro: gli isotopi, che differiscono nel nucleo, e gli ioni, che differiscono nel numero di elettroni.

## Tre particelle {#particelle}

Ogni atomo è formato da un nucleo piccolissimo, dove è concentrata quasi tutta la massa, circondato da elettroni. Il nucleo contiene due tipi di particelle, i protoni e i neutroni, chiamati insieme nucleoni. Le loro proprietà principali sono riassunte nella tabella.

| Particella | Carica | Massa (kg) | Massa (u) |
|---|---:|---:|---:|
| Protone | $+e$ | $1{,}6726\cdot10^{-27}$ | 1,00728 |
| Neutrone | 0 | $1{,}6749\cdot10^{-27}$ | 1,00866 |
| Elettrone | $-e$ | $9{,}109\cdot10^{-31}$ | 0,000549 |

La carica elementare $e$ vale esattamente $1{,}602176634\cdot10^{-19}$ coulomb, un valore fissato nel 2019 con la ridefinizione delle unità del Sistema internazionale. Protone ed elettrone hanno cariche uguali e opposte; il neutrone è neutro. La massa del protone e quella del neutrone sono quasi uguali, e circa 1836 volte quella dell'elettrone. L'unità di massa atomica $u$, usata nell'ultima colonna, è un dodicesimo della massa di un atomo di carbonio 12 e vale circa $1{,}66054\cdot10^{-27}$ chilogrammi: protoni e neutroni hanno una massa vicina a una unità.

::: figura libro-atomo
{"w":660,"h":290,"items":[{"t":"circle","p":[320,140,110],"c":"muted"},{"t":"text","p":[320,40],"s":"nube elettronica, raggio circa 10⁻¹⁰ m","c":"ax","size":12},{"t":"circle","p":[258.3,79.9,1.6],"c":"force2"},{"t":"circle","p":[347.2,46.8,1.6],"c":"force2"},{"t":"circle","p":[313.9,44.2,1.6],"c":"force2"},{"t":"circle","p":[387.1,152.4,1.6],"c":"force2"},{"t":"circle","p":[395.5,111.9,1.6],"c":"force2"},{"t":"circle","p":[347.3,120.4,1.6],"c":"force2"},{"t":"circle","p":[271.3,149.6,1.6],"c":"force2"},{"t":"circle","p":[247.1,119.4,1.6],"c":"force2"},{"t":"circle","p":[366.4,143.8,1.6],"c":"force2"},{"t":"circle","p":[302.4,234.1,1.6],"c":"force2"},{"t":"circle","p":[323.9,100.2,1.6],"c":"force2"},{"t":"circle","p":[330.9,104.4,1.6],"c":"force2"},{"t":"circle","p":[293.7,116.1,1.6],"c":"force2"},{"t":"circle","p":[413.3,141.0,1.6],"c":"force2"},{"t":"circle","p":[331.7,184.9,1.6],"c":"force2"},{"t":"circle","p":[412.8,129.7,1.6],"c":"force2"},{"t":"circle","p":[296.0,235.1,1.6],"c":"force2"},{"t":"circle","p":[240.2,119.9,1.6],"c":"force2"},{"t":"circle","p":[347.2,233.1,1.6],"c":"force2"},{"t":"circle","p":[284.2,48.4,1.6],"c":"force2"},{"t":"circle","p":[362.9,106.2,1.6],"c":"force2"},{"t":"circle","p":[293.8,171.2,1.6],"c":"force2"},{"t":"circle","p":[335.6,160.2,1.6],"c":"force2"},{"t":"circle","p":[295.4,213.7,1.6],"c":"force2"},{"t":"circle","p":[402.3,141.8,1.6],"c":"force2"},{"t":"circle","p":[290.8,187.4,1.6],"c":"force2"},{"t":"circle","p":[348.9,77.0,1.6],"c":"force2"},{"t":"circle","p":[292.1,203.5,1.6],"c":"force2"},{"t":"circle","p":[313.3,117.1,1.6],"c":"force2"},{"t":"circle","p":[334.9,137.6,1.6],"c":"force2"},{"t":"circle","p":[319.9,48.1,1.6],"c":"force2"},{"t":"circle","p":[408.2,150.1,1.6],"c":"force2"},{"t":"circle","p":[269.3,196.7,1.6],"c":"force2"},{"t":"circle","p":[341.6,141.2,1.6],"c":"force2"},{"t":"circle","p":[361.1,228.7,1.6],"c":"force2"},{"t":"circle","p":[348.7,222.1,1.6],"c":"force2"},{"t":"circle","p":[407.7,98.5,1.6],"c":"force2"},{"t":"circle","p":[286.7,189.4,1.6],"c":"force2"},{"t":"circle","p":[233.0,126.4,1.6],"c":"force2"},{"t":"circle","p":[387.3,194.3,1.6],"c":"force2"},{"t":"circle","p":[347.1,51.3,1.6],"c":"force2"},{"t":"circle","p":[414.7,162.2,1.6],"c":"force2"},{"t":"circle","p":[369.1,171.6,1.6],"c":"force2"},{"t":"circle","p":[246.5,78.5,1.6],"c":"force2"},{"t":"circle","p":[268.5,221.2,1.6],"c":"force2"},{"t":"circle","p":[266.3,124.4,1.6],"c":"force2"},{"t":"circle","p":[302.8,178.5,1.6],"c":"force2"},{"t":"circle","p":[354.0,158.2,1.6],"c":"force2"},{"t":"circle","p":[282.8,47.4,1.6],"c":"force2"},{"t":"circle","p":[331.6,158.7,1.6],"c":"force2"},{"t":"circle","p":[392.8,133.9,1.6],"c":"force2"},{"t":"circle","p":[279.6,167.2,1.6],"c":"force2"},{"t":"circle","p":[244.5,89.4,1.6],"c":"force2"},{"t":"circle","p":[257.6,157.9,1.6],"c":"force2"},{"t":"circle","p":[409.9,172.8,1.6],"c":"force2"},{"t":"circle","p":[388.8,154.3,1.6],"c":"force2"},{"t":"circle","p":[339.1,109.3,1.6],"c":"force2"},{"t":"circle","p":[308.8,43.2,1.6],"c":"force2"},{"t":"circle","p":[259.4,75.1,1.6],"c":"force2"},{"t":"circle","p":[371.7,180.9,1.6],"c":"force2"},{"t":"circle","p":[374.4,214.1,1.6],"c":"force2"},{"t":"circle","p":[301.3,204.7,1.6],"c":"force2"},{"t":"circle","p":[412.3,139.6,1.6],"c":"force2"},{"t":"circle","p":[386.6,129.9,1.6],"c":"force2"},{"t":"circle","p":[234.8,146.3,1.6],"c":"force2"},{"t":"circle","p":[266.5,147.1,1.6],"c":"force2"},{"t":"circle","p":[288.5,161.8,1.6],"c":"force2"},{"t":"circle","p":[248.8,209.4,1.6],"c":"force2"},{"t":"circle","p":[396.7,120.2,1.6],"c":"force2"},{"t":"circle","p":[261.8,140.2,1.6],"c":"force2"},{"t":"circle","p":[315.8,136.5,5],"c":"force4"},{"t":"circle","p":[324.2,136.5,5],"c":"ax"},{"t":"circle","p":[320.0,143.5,5],"c":"force4"},{"t":"circle","p":[315.1,144.9,5],"c":"ax"},{"t":"circle","p":[324.9,144.9,5],"c":"force4"},{"t":"circle","p":[320.0,133.0,5],"c":"ax"},{"t":"arrow","p":[450,140,335,140],"c":"force","w":1.6,"head":7},{"t":"text","p":[458,128],"s":"nucleo, raggio","c":"force","size":12,"a":"start"},{"t":"text","p":[458,144],"s":"circa 10⁻¹⁵ m","c":"force","size":12,"a":"start"},{"t":"text","p":[458,162],"s":"(ingrandito)","c":"muted","size":11,"a":"start"},{"t":"circle","p":[200,272,5],"c":"force4"},{"t":"text","p":[212,276],"s":"protone","c":"ax","size":11,"a":"start"},{"t":"circle","p":[300,272,5],"c":"ax"},{"t":"text","p":[312,276],"s":"neutrone","c":"ax","size":11,"a":"start"},{"t":"circle","p":[400,272,2],"c":"force2"},{"t":"text","p":[410,276],"s":"elettrone","c":"ax","size":11,"a":"start"}]}
---
Una rappresentazione dell'atomo che non rispetta le proporzioni. Il nucleo, che contiene protoni e neutroni, è stato ingrandito migliaia di volte; disegnato in scala con la nube elettronica sarebbe un punto invisibile.
:::

## Un nucleo minuscolo {#dimensioni}

Il nucleo ha un raggio di pochi femtometri, cioè milionesimi di miliardesimo di metro. Una formula empirica dà il raggio di un nucleo con $A$ nucleoni:

$$r \approx 1{,}2\un{fm}\cdot A^{1/3} .$$

Per un nucleo di silicio 28, uno dei più comuni nelle rocce di {{pianeta}}, il raggio è di circa {{rn|2}} femtometri. L'atomo di silicio, con i suoi elettroni, ha invece un raggio di circa {{ra|0}} picometri: circa {{rat|0}} volte quello del nucleo. Se il nucleo fosse una biglia di un centimetro di raggio, l'atomo sarebbe una sfera di circa {{sc|0}} metri di raggio, e quasi tutto il suo volume sarebbe occupato soltanto dagli elettroni in movimento. Il rapporto fra i volumi supera {{vrat}}.

La conseguenza è che la materia del nucleo ha una densità enorme. La massa di un nucleo di silicio 28, circa $4{,}65\cdot10^{-26}$ chilogrammi, divisa per il suo volume dà circa {{rho}} chilogrammi per metro cubo, centinaia di migliaia di miliardi di volte la densità dell'acqua. Le rocce hanno densità di qualche migliaio di chilogrammi per metro cubo perché la loro massa è concentrata in nuclei separati da spazi immensi, rispetto alla loro grandezza, riempiti dagli elettroni.

## Numero atomico e numero di massa {#numeri}

Due numeri interi identificano il nucleo di un atomo. Il numero atomico $Z$ è il numero dei protoni; il numero di massa $A$ è il numero totale dei nucleoni, protoni più neutroni. Il numero dei neutroni è quindi $N = A - Z$.

Il numero atomico determina l'elemento. Tutti gli atomi con sei protoni sono di carbonio, tutti quelli con dieci protoni sono di neon. In un atomo neutro il numero degli elettroni è uguale a $Z$, e sono gli elettroni a determinare il comportamento chimico: per questo il numero atomico decide la posizione di un elemento nella tavola periodica e le reazioni a cui partecipa.

Un tipo di nucleo, definito da $Z$ e da $A$, si chiama nuclide e si indica con il simbolo dell'elemento preceduto in alto dal numero di massa e in basso dal numero atomico:

$$^{A}_{Z}\mathrm{X}, \qquad \text{per esempio} \quad ^{20}_{10}\mathrm{Ne}, \quad ^{22}_{10}\mathrm{Ne}, \quad ^{40}_{18}\mathrm{Ar}, \quad ^{40}_{19}\mathrm{K} .$$

Poiché il simbolo dell'elemento determina già $Z$, il numero in basso si omette spesso, e si scrive neon 20 o $^{20}\mathrm{Ne}$. Il paragrafo [Numero atomico e numero di massa](unit:chemistry-02#notazione) del libro riporta altri esempi.

::: figura libro-notazione
{"w":640,"h":220,"items":[{"t":"text","p":[330,150],"s":"Cl","c":"ax","size":64},{"t":"text","p":[276,96],"s":"35","c":"force","size":30,"a":"end"},{"t":"text","p":[276,168],"s":"17","c":"force2","size":30,"a":"end"},{"t":"arrow","p":[200,85,250,88],"c":"force","w":1.6,"head":7},{"t":"text","p":[194,82],"s":"numero di massa A","c":"force","size":13,"a":"end"},{"t":"text","p":[194,100],"s":"protoni + neutroni","c":"muted","size":11,"a":"end"},{"t":"arrow","p":[200,175,250,162],"c":"force2","w":1.6,"head":7},{"t":"text","p":[194,178],"s":"numero atomico Z","c":"force2","size":13,"a":"end"},{"t":"text","p":[194,196],"s":"protoni","c":"muted","size":11,"a":"end"},{"t":"text","p":[410,100],"s":"cloro-35","c":"ax","size":14,"a":"start"},{"t":"text","p":[410,126],"s":"17 protoni","c":"muted","size":12,"a":"start"},{"t":"text","p":[410,146],"s":"18 neutroni (A − Z)","c":"muted","size":12,"a":"start"},{"t":"text","p":[410,166],"s":"17 elettroni nell'atomo","c":"muted","size":12,"a":"start"},{"t":"text","p":[410,184],"s":"neutro","c":"muted","size":12,"a":"start"}]}
---
La notazione dei nuclidi. Il numero di massa, in alto, conta protoni e neutroni; il numero atomico, in basso, conta i protoni e identifica l'elemento.
:::

## Gli isotopi {#isotopi}

Atomi con lo stesso numero di protoni e un numero diverso di neutroni sono isotopi dello stesso elemento: occupano lo stesso posto nella tavola periodica, da cui il nome, che in greco significa «stesso luogo». Il neon ha tre isotopi stabili, con 10, 11 e 12 neutroni, cioè neon 20, 21 e 22. L'idrogeno ne ha due, il prozio con un solo protone e il deuterio con un protone e un neutrone, e un terzo radioattivo, il trizio, con due neutroni. Il carbonio ha due isotopi stabili, il carbonio 12 e il carbonio 13, e un isotopo radioattivo di lunga vita, il carbonio 14.

Gli isotopi di un elemento hanno quasi le stesse proprietà chimiche, perché hanno gli stessi elettroni. Differiscono per la massa, e quindi per alcune proprietà fisiche: l'acqua formata con il deuterio, l'acqua pesante, ha una densità di circa 1,10 grammi per centimetro cubo e congela a 3,8 gradi. Differiscono anche per la stabilità del nucleo: alcuni isotopi sono stabili, altri si trasformano spontaneamente emettendo radiazioni.

Le proporzioni fra gli isotopi di un elemento, cioè le sue abbondanze isotopiche, sono quasi le stesse in tutti i materiali di un sistema planetario, perché gli elementi si sono formati e mescolati prima della nascita dei pianeti. Piccole differenze, però, esistono e sono informative. Il neon portato dal vento della stella contiene più neon 20 del neon prodotto nelle rocce dai raggi cosmici: misurando il rapporto fra neon 20 e neon 22 in un granello di regolito di {{pianeta}}, Ingrid può dire quanto del suo neon viene dalla stella. È la risposta alla domanda di Matteo.

## Quanti nuclidi esistono {#nuclidi}

Non tutte le combinazioni di protoni e neutroni formano un nucleo stabile. In natura si conoscono circa 250 nuclidi stabili, distribuiti fra 80 elementi, e oltre tremila nuclidi radioattivi sono stati osservati o prodotti in laboratorio. I nuclidi stabili seguono una regola semplice da descrivere: nei nuclei leggeri il numero dei neutroni è circa uguale a quello dei protoni, come nel carbonio 12, con sei e sei, o nell'ossigeno 16, con otto e otto; nei nuclei pesanti i neutroni sono in eccesso, e il piombo 208 ne ha 126 per 82 protoni, circa una volta e mezza. Il motivo è la repulsione elettrica fra i protoni, che cresce con il loro numero: i neutroni, privi di carica, contribuiscono all'attrazione nucleare senza aggiungere repulsione, e nei nuclei grandi ne servono di più per tenerli insieme.

Un nuclide che si allontana troppo da questa fascia di stabilità è radioattivo, e si trasforma spontaneamente in un altro più vicino alla fascia. Il potassio 40, con 19 protoni e 21 neutroni, è uno di questi: si trova in tutte le rocce che contengono potassio e decade molto lentamente in argon 40 o in calcio 40. Nei moduli di {{pianeta}} se ne parlerà a proposito della datazione delle colate e di un sensore di radioattività.

## L'idrogeno pesante nell'acqua della colonia {#deuterio}

Un esempio quotidiano di isotopi riguarda l'acqua che la colonia ricicla sotto le cupole. Circa un atomo di idrogeno su seimilaquattrocento è deuterio: nell'acqua oceanica terrestre, presa come riferimento internazionale, il rapporto fra deuterio e prozio vale circa 156 parti per milione. Quasi tutto il deuterio si trova in molecole HDO, in cui uno solo dei due idrogeni è pesante. Il deuterio non cambia il gusto né la potabilità dell'acqua alle concentrazioni naturali, e la sua presenza diventa evidente soltanto quando lo si concentra.

Il diario del laboratorio registra ogni mese il rapporto fra deuterio e prozio nell'acqua dei serbatoi. Nell'elettrolisi, che la colonia usa per produrre ossigeno respirabile, le molecole con il prozio si scompongono un po' più facilmente di quelle con il deuterio, e l'acqua residua negli elettrolizzatori si arricchisce lentamente di deuterio. Il fenomeno, un esempio di frazionamento isotopico, è innocuo per le concentrazioni che si raggiungono nella colonia, ed è utile come diagnosi: un aumento del rapporto indica quanta acqua è passata dall'impianto di elettrolisi.

## Gli ioni {#ioni}

Un atomo che perde o acquista elettroni diventa uno ione, con una carica elettrica. Se perde elettroni la sua carica diventa positiva e si chiama catione; se ne acquista, negativa, e si chiama anione. Lo ione si indica con il simbolo dell'elemento e la carica in alto a destra: $\mathrm{Na^+}$, $\mathrm{Mg^{2+}}$, $\mathrm{Cl^-}$, $\mathrm{O^{2-}}$. Il numero dei protoni resta lo stesso: uno ione sodio è sempre sodio, con undici protoni, e dieci elettroni invece di undici.

Il vento della stella è fatto soprattutto di ioni: protoni, cioè ioni idrogeno privati del loro unico elettrone, e particelle alfa, cioè nuclei di elio 4 privi dei due elettroni. Su {{pianeta}}, che si trova più vicino alla sua stella di quanto la Terra sia al Sole, il flusso di queste particelle è circa {{fsw|1}} volte più intenso che alla distanza terrestre. Gli ioni che colpiscono un granello di regolito si fermano entro pochi decimi di micrometro dalla superficie, catturano elettroni dal minerale circostante e diventano atomi neutri intrappolati nel reticolo cristallino. Lo spettrometro di massa li ritroverà, milioni di anni dopo, scaldando il granello e analizzando i gas che ne escono.

## Domande di controllo {#controllo}

::: esercizio Contare le particelle [base]
Quanti protoni, neutroni ed elettroni hanno l'atomo di neon 22 e lo ione $^{24}\mathrm{Mg^{2+}}$?
>>> soluzione
Il neon ha $Z = 10$: neon 22 ha 10 protoni, 12 neutroni e, da neutro, 10 elettroni. Il magnesio ha $Z = 12$: lo ione ha 12 protoni, 12 neutroni e 10 elettroni, perché la carica +2 indica due elettroni in meno. Contare gli elettroni come $A - Z$ è l'errore più comune: gli elettroni dipendono da $Z$ e dalla carica.
:::

::: esercizio Lo stesso elemento [base]
Due nuclidi hanno 18 protoni e 22 neutroni il primo, 19 protoni e 21 neutroni il secondo. Sono isotopi?
>>> soluzione
Hanno lo stesso numero di massa, 40, e numeri atomici diversi: sono quindi elementi diversi, e la risposta è negativa, argon 40 e potassio 40. Nuclidi con lo stesso $A$ e $Z$ diverso si chiamano isobari.
:::
