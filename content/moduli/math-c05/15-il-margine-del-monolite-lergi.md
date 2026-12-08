---
id: m15
titolo: Il margine del Monolithus Lergi
sottotitolo: Un monolite di granito sostiene il proprio peso con un margine enorme; il ponte verso l'ingegneria passa dal coefficiente di sicurezza, che trasforma ogni progetto in una disequazione, e arriva a un traliccio d'antenna per il quale il limite di lunghezza è una disequazione con una radice
tipo: ponte
livello: applica
minuti: 35
luogo: raro:inselberg
concetti: disequazioni lineari; disequazioni irrazionali; vincoli geometrici; trasformazioni che conservano o invertono il verso; sistemi di disequazioni
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Ordine, trasformazioni e dominio», «Radicali: prima il segno, poi il quadrato» e «Vincoli geometrici e quantità discrete»; Leonhard Euler, Methodus inveniendi lineas curvas, Losanna 1744, appendice sulle curve elastiche
c-pb: 2700*g*58/1e6
c-hmax: 150e6/(2700*g)
c-hfs: 150e6/(2700*g)/3
c-rat: 150/(2700*g*58/1e6)
c-Lmax: 3.14159265*sqrt(200e9*3.14159265*0.05^4/4/(20e3*3))
c-mk: 20e3/g
---
## Il monolite {#monolite}

Il Monolithus Lergi è un blocco di granito alto 58 metri e lungo 186, rimasto in piedi mentre l'erosione asportava le rocce intorno, più fratturate. Alla base la roccia sostiene il peso della colonna sovrastante: con una densità di 2700 kg/m³ e una gravità di {{gRel|2}} volte quella terrestre, la pressione è $\rho gh\approx{{pb|1}}$ megapascal. Liberato dal peso delle rocce erose, il granito si espande appena e si stacca in lastre curve parallele alla superficie, come gli strati di una cipolla.

Fiammetta Folengo porta Galeazzo Malaspina ai piedi del monolite. Deve progettare per {{colonia}} un traliccio d'antenna da installare in cima a un'altura vicina, e vuole mostrargli come gli ingegneri trasformano ogni progetto in una serie di disequazioni. Il monolite è un buon punto di partenza, perché è una struttura che regge da sola da molto tempo.

## Quanto regge il granito {#granito}

Il granito sano resiste a compressioni dell'ordine di 100-250 megapascal, secondo il tipo e lo stato della roccia. Fiammetta usa un valore medio, 150. La condizione perché la base di una colonna di granito non si frantumi è
$$\rho g h\le\sigma,$$
dove $\sigma$ è la resistenza. Tutte le grandezze sono positive, e dividendo per $\rho g$ il verso si conserva: $h\le\sigma/(\rho g)$. Con i valori del pianeta il limite vale circa {{hmax|0}} metri: una colonna di granito più alta di cinque chilometri si schiaccerebbe sotto il proprio peso. Il monolite, con i suoi 58 metri, ha una pressione alla base circa {{rat|0}} volte più piccola della resistenza.

Galeazzo osserva che il limite dipende dalla resistenza scelta, e Fiammetta lo invita a scrivere l'intervallo: con $100\le\sigma\le250$ megapascal, il limite di altezza sta fra circa 3,4 e 8,5 chilometri. Il monolite è comunque molto lontano dal limite, e la sua stabilità dipende da altro: le fratture, l'erosione alla base, i terremoti.

## Il coefficiente di sicurezza {#sicurezza}

Nessun ingegnere progetta una struttura per lavorare al limite della resistenza. I materiali hanno difetti, i carichi possono essere maggiori del previsto, le misure hanno errori. Per questo le norme di progetto chiedono che lo sforzo resti sotto la resistenza divisa per un numero maggiore di 1, il coefficiente di sicurezza $S$:
$$\text{sforzo}\le\frac{\sigma}{S}.$$
Con $S=3$, la colonna di granito potrebbe essere alta al più circa {{hfs|0}} metri. La disequazione resta la stessa, con un secondo membro più piccolo. Il coefficiente nasce dall'esperienza più che dalla matematica: dagli incidenti del passato, dalla gravità delle conseguenze di un cedimento, ed è più alto per un ponte che per uno scaffale.

## Le norme e i numeri {#norme}

Galeazzo chiede chi decida il coefficiente di sicurezza. Fiammetta risponde che lo fissano le norme tecniche, scritte da commissioni di ingegneri sulla base dell'esperienza, e che il valore cambia con il tipo di struttura, con il materiale e con le conseguenze di un cedimento. Per un elemento la cui rottura metterebbe in pericolo persone si scelgono coefficienti più alti; per un elemento facile da ispezionare e da sostituire, più bassi. Anche l'incertezza sui carichi conta: il vento su un traliccio è più variabile del peso proprio, e le norme lo trattano con un coefficiente maggiore. Ogni scelta resta una disequazione, ma il secondo membro porta dentro di sé la memoria degli errori passati.

## Il traliccio dell'antenna {#traliccio}

Il traliccio dell'antenna avrà un montante verticale d'acciaio, un tubo pieno di 10 centimetri di diametro, che sostiene un carico di 20 kilonewton, il peso di circa {{mk|0}} chilogrammi su questo pianeta. Le condizioni da rispettare sono due.

**Lo schiacciamento.** Lo sforzo nel montante, la forza divisa per l'area della sezione, deve restare sotto la resistenza dell'acciaio divisa per il coefficiente di sicurezza. L'area di un cerchio di raggio 5 centimetri è circa 79 centimetri quadrati, e lo sforzo vale circa 2,5 megapascal, cento volte meno dei 250 megapascal che un acciaio da costruzione sopporta. Questa disequazione è largamente soddisfatta.

**L'instabilità.** Un montante sottile e lungo può piegarsi lateralmente molto prima di schiacciarsi. Nel 1744 Leonhard Euler calcolò il carico critico di un'asta elastica caricata in punta, che per un'asta con le estremità libere di ruotare vale
$$F_{\text{cr}}=\frac{\pi^2EI}{L^2},$$
dove $E$ è il modulo di elasticità del materiale, $I$ una grandezza che dipende dalla forma della sezione e $L$ la lunghezza. Con il coefficiente di sicurezza la condizione è $F\cdot S\le\pi^2EI/L^2$. Fiammetta chiede a Galeazzo di ricavare il limite di lunghezza.

Galeazzo moltiplica i due membri per $L^2$, positivo, e divide per $F\cdot S$, positivo: $L^2\le\pi^2EI/(F S)$. Poiché $L$ è positivo, si può estrarre la radice conservando il verso, come insegna la regola delle disequazioni irrazionali: fra numeri positivi o nulli il quadrato e la radice conservano l'ordine. Si ottiene
$$L\le\pi\sqrt{\frac{EI}{FS}}.$$
Con $E=200$ gigapascal per l'acciaio, $I=\pi r^4/4$ per una sezione circolare piena, $F=20$ kilonewton e $S=3$, il limite vale circa {{Lmax|1}} metri. Il montante del progetto, alto 8 metri, rispetta entrambe le condizioni; un montante di 15 metri dello stesso tubo violerebbe la seconda, pur restando lontanissimo dallo schiacciamento.

## Un sistema di condizioni {#sistema}

Il progetto è dunque un sistema di disequazioni: una per lo schiacciamento, una per l'instabilità, altre per il vento e per le fondazioni. La soluzione è l'intersezione degli insiemi ammessi, e spesso una sola condizione decide: qui l'instabilità, che fissa la lunghezza massima. Galeazzo nota un dettaglio istruttivo: il limite di lunghezza cresce con la radice quadrata di $E$ e di $I$, e quindi con il quadrato del raggio, perché $I$ cresce con la quarta potenza del raggio. Raddoppiare il diametro del tubo quadruplica la lunghezza ammessa.

## Che cosa resta {#bilancio}

Un progetto di ingegneria è un sistema di disequazioni, ciascuna con un coefficiente di sicurezza che riduce il secondo membro. Le trasformazioni usate sono quelle delle disequazioni: dividere e moltiplicare per grandezze positive, estrarre radici di numeri positivi. Il monolite regge con un margine di quasi novanta volte; il traliccio, con il suo montante sottile, è limitato da un'altra disequazione, quella dell'instabilità, che contiene una radice. Fiammetta firma il progetto con un montante di 8 metri e un coefficiente di sicurezza di 3.

## Domande di controllo {#controllo}

::: esercizio La colonna di granito [medio]
Con una resistenza di 200 megapascal e un coefficiente di sicurezza di 4, quale altezza massima può avere una colonna di granito su questo pianeta?
>>> soluzione
La condizione è $\rho gh\le\sigma/S$, cioè $h\le\sigma/(S\rho g)=200\cdot10^6/(4\cdot2700\cdot10{,}87)\approx1700$ metri. Il risultato è un quarto del limite che si avrebbe con la stessa resistenza e senza coefficiente di sicurezza, circa 6800 metri.
:::

::: esercizio La radice nel limite [medio]
Perché, passando da $L^2\le\pi^2EI/(FS)$ a $L\le\pi\sqrt{EI/(FS)}$, il verso si conserva? In quale caso il passaggio non sarebbe lecito?
>>> soluzione
Sia $L$ sia il secondo membro sono positivi, e fra numeri positivi la radice quadrata conserva l'ordine. Se $L$ potesse essere negativo, da $L^2\le c$ seguirebbe soltanto $-\sqrt c\le L\le\sqrt c$, e l'estrazione della radice andrebbe fatta con il valore assoluto.
:::

::: esercizio Un tubo più grosso [medio]
Con un tubo pieno di 20 centimetri di diametro, a parità del resto, quale sarebbe la lunghezza massima per l'instabilità?
>>> soluzione
$I$ cresce con la quarta potenza del raggio: raddoppiando il raggio, $I$ diventa sedici volte maggiore, e la sua radice quattro volte. La lunghezza massima passa da circa 12,7 a circa 51 metri.
:::
