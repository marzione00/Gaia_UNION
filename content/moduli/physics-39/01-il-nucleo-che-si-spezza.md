---
id: m01
titolo: Il nucleo che si spezza
sottotitolo: Capitolo di scuola nella piccola centrale nucleare della città sulla caldera, dove una visita al reattore porta a ripercorrere la scoperta della fissione, a calcolare l'energia che libera un nucleo d'uranio, a capire come si accende e si governa una reazione a catena e perché l'aria calda del pianeta rende più difficile trasformare il calore in elettricità
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: fissione e reazione a catena; reattore nucleare e neutroni ritardati
fonti: Libro della galassia, capitolo «Energia dal nucleo: fusione nelle stelle», paragrafi «Prima di cominciare», «La fissione nucleare» e «Il reattore nucleare»; la centrale della colonia è di fantasia
c-fs: 4e6/(200*1.602e-13)
c-gd: fs*86400/6.022e23*235
c-gp: gd*dayH/24
c-cn: 100*(1-T/600)
c-ce: 100*(1-300/600)
---
## Una visita alla centrale {#visita}

La centrale nucleare di {{colonia}} occupa un edificio basso e massiccio sul lato della città lontano dalla caldera. Dentro, sotto una piscina d'acqua profonda otto metri, sta un piccolo reattore da quattro megawatt di potenza termica, che fornisce circa un megawatt di elettricità, abbastanza per le case, la scuola, le serre e i laboratori. Folco Ardizzone, l'ingegnere che lo gestisce, accoglie una classe guidata da Albertina Quaglieri, la studentessa che ha chiesto la visita. Dalla balaustra sopra la piscina si vede il nocciolo, un reticolo di elementi di combustibile immersi nell'acqua, avvolti da un debole bagliore azzurro. Albertina chiede che cosa sia quella luce. Folco risponde che sono elettroni veloci, prodotti dalla radiazione del nocciolo, che nell'acqua viaggiano più in fretta della luce stessa in quel mezzo e la emettono come un'onda d'urto luminosa. Ma per capire da dove vengano bisogna partire da un nucleo d'uranio che si spezza.

## La scoperta {#scoperta}

Negli anni Trenta molti laboratori bombardavano gli elementi con neutroni, appena scoperti, per vedere quali nuclei nuovi si formassero. Il neutrone, senza carica, entra nei nuclei senza essere respinto. Bombardando l'uranio, l'elemento più pesante allora noto, Enrico Fermi a Roma e altri gruppi pensarono di aver prodotto elementi ancora più pesanti. Nel dicembre del 1938, a Berlino, Otto Hahn e Fritz Strassmann trovarono invece fra i prodotti del bario, un elemento con circa la metà della massa dell'uranio. Era un risultato che la chimica imponeva e la fisica non sapeva spiegare.

Poche settimane dopo Lise Meitner, che aveva lavorato per trent'anni con Hahn e che pochi mesi prima era dovuta fuggire dalla Germania, e suo nipote Otto Frisch trovarono la spiegazione. Il nucleo d'uranio, dopo avere assorbito un neutrone, si comporta come una goccia di liquido carica e vibrante: la repulsione elettrica fra i suoi novantadue protoni compensa quasi esattamente la tensione superficiale della forza nucleare, e una piccola deformazione basta a farlo allungare, strozzare e spezzare in due. La lettera di Hahn raggiunse Meitner durante le vacanze di Natale a Kungälv, in Svezia, dove la raggiunse anche Frisch. In una passeggiata nella neve, lui con gli sci e lei a piedi, si sedettero su un tronco e fecero i conti su pezzetti di carta. I due frammenti, spinti via dalla repulsione elettrica, dovevano acquistare un'energia di circa 200 MeV; Meitner, che ricordava a memoria le masse dei nuclei, calcolò che i frammenti pesavano insieme circa un quinto della massa di un protone meno del nucleo di partenza, e che quella massa, moltiplicata per $c^2$, dava proprio 200 MeV. Frisch chiamò il processo **fissione**, prendendo in prestito il termine con cui i biologi indicano la divisione di una cellula.

## L'energia di un nucleo {#energia}

Folco mostra alla classe perché la fissione libera tanta energia. Nell'uranio l'energia di legame vale circa 7,6 MeV per nucleone; nei frammenti di massa intermedia, come il bario e il cripto, circa 8,5. Spezzando il nucleo si passa a nuclei più legati, e la differenza, circa 0,9 MeV per ciascuno dei 236 nucleoni del nucleo composto, vale circa 200 MeV per ogni fissione. Una reazione tipica è
$$^{235}\mathrm{U}+\mathrm{n}\to{}^{141}\mathrm{Ba}+{}^{92}\mathrm{Kr}+3\,\mathrm{n}.$$
Quasi tutta l'energia si presenta come energia cinetica dei due frammenti, che volano via in direzioni opposte e si fermano entro pochi micrometri nel materiale del combustibile, scaldandolo. Il resto è portato dai neutroni, dai raggi gamma e dai decadimenti beta dei frammenti, che sono nuclei con troppi neutroni e quindi radioattivi.

Duecento milioni di elettronvolt per nucleo sono più di venti milioni di volte l'energia che libera una molecola di metano bruciando. Un chilogrammo di uranio-235 interamente fissionato libera circa $8\cdot10^{13}$ joule, l'energia della combustione di quasi tremila tonnellate di carbone. Il reattore di {{colonia}}, a quattro megawatt, produce circa {{fs}} fissioni al secondo, e consuma circa {{gd|1}} grammi d'uranio-235 al giorno terrestre, circa {{gp|1}} grammi per ogni giorno del pianeta: in un anno, poco più di un chilogrammo e mezzo.

## La reazione a catena {#catena}

La proprietà decisiva della fissione è che libera neutroni: in media circa 2,4 per ogni fissione dell'uranio-235. Se almeno uno di essi provoca un'altra fissione, il processo si sostiene da solo, ed è una **reazione a catena**. Il numero medio di nuove fissioni prodotte dai neutroni di una fissione si chiama fattore di moltiplicazione $k$. Con $k$ minore di 1 la reazione si spegne; con $k$ maggiore di 1 cresce di generazione in generazione; con $k$ uguale a 1 resta costante. In un reattore si lavora proprio a $k=1$.

La prima reazione a catena controllata fu ottenuta il 2 dicembre 1942 dal gruppo di Fermi, emigrato negli Stati Uniti, in una pila di blocchi di grafite e di uranio naturale costruita sotto le tribune di un campo sportivo dell'Università di Chicago. Funzionò per pochi minuti, con una potenza di mezzo watt, e fu spenta inserendo barre di cadmio.

::: figura libro-fissione
{"w":760,"h":325,"items":[{"t":"arrow","p":[20,150,72,150],"c":"force2","w":2,"head":7},{"t":"text","p":[40,138],"s":"neutrone","c":"force2","size":10},{"t":"circle","p":[90,150,13],"c":"force4"},{"t":"circle","p":[110,136,6],"c":"muted"},{"t":"circle","p":[110,164,6],"c":"muted"},{"t":"arrow","p":[112,150,260,60],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[280,60,13],"c":"force4"},{"t":"circle","p":[300,46,6],"c":"muted"},{"t":"circle","p":[300,74,6],"c":"muted"},{"t":"arrow","p":[112,150,260,150],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[280,150,13],"c":"force4"},{"t":"circle","p":[300,136,6],"c":"muted"},{"t":"circle","p":[300,164,6],"c":"muted"},{"t":"arrow","p":[112,150,260,240],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[280,240,13],"c":"force4"},{"t":"circle","p":[300,226,6],"c":"muted"},{"t":"circle","p":[300,254,6],"c":"muted"},{"t":"arrow","p":[302,60,450,25],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,25,13],"c":"force4"},{"t":"circle","p":[490,11,6],"c":"muted"},{"t":"circle","p":[490,39,6],"c":"muted"},{"t":"arrow","p":[302,60,450,75],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,75,13],"c":"force4"},{"t":"circle","p":[490,61,6],"c":"muted"},{"t":"circle","p":[490,89,6],"c":"muted"},{"t":"arrow","p":[302,150,450,125],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,125,13],"c":"force4"},{"t":"circle","p":[490,111,6],"c":"muted"},{"t":"circle","p":[490,139,6],"c":"muted"},{"t":"arrow","p":[302,150,450,175],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,175,13],"c":"force4"},{"t":"circle","p":[490,161,6],"c":"muted"},{"t":"circle","p":[490,189,6],"c":"muted"},{"t":"arrow","p":[302,240,450,225],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,225,13],"c":"force4"},{"t":"circle","p":[490,211,6],"c":"muted"},{"t":"circle","p":[490,239,6],"c":"muted"},{"t":"arrow","p":[302,240,450,275],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,275,13],"c":"force4"},{"t":"circle","p":[490,261,6],"c":"muted"},{"t":"circle","p":[490,289,6],"c":"muted"},{"t":"arrow","p":[492,25,560,13],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,25,560,37],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,75,560,63],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,75,560,87],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,125,560,113],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,125,560,137],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,175,560,163],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,175,560,187],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,225,560,213],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,225,560,237],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,275,560,263],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,275,560,287],"c":"force2","w":1.3,"head":6},{"t":"text","p":[90,190],"s":"uranio-235","c":"force4","size":10},{"t":"text","p":[122,122],"s":"frammenti","c":"muted","size":10,"a":"start"},{"t":"text","p":[600,150],"s":"la catena","c":"ax","size":11,"a":"start"},{"t":"text","p":[600,166],"s":"continua","c":"ax","size":11,"a":"start"},{"t":"text","p":[90,312],"s":"1 fissione","c":"ax","size":10},{"t":"text","p":[280,312],"s":"3 fissioni","c":"ax","size":10},{"t":"text","p":[470,312],"s":"6 fissioni","c":"ax","size":10}]}
---
Una reazione a catena. Ogni fissione libera in media due o tre neutroni, che possono provocare nuove fissioni. Se in media più di un neutrone per fissione ne produce un'altra, il numero di reazioni cresce di generazione in generazione; in un reattore questo numero è mantenuto esattamente uguale a uno.
:::

## Come si governa un reattore {#reattore}

Folco elenca i tre accorgimenti che rendono possibile un reattore. Il primo è il **moderatore**. I neutroni della fissione nascono veloci, con qualche milione di elettronvolt, mentre l'uranio-235 si spezza molto più facilmente quando è colpito da neutroni lenti, con energie di frazioni di elettronvolt. L'acqua della piscina rallenta i neutroni con una serie di urti contro i nuclei d'idrogeno, di massa quasi uguale: come una palla da biliardo che colpisce un'altra palla, il neutrone perde a ogni urto in media metà della sua energia, e dopo una ventina di urti è termico.

Il secondo è l'**arricchimento**. L'uranio naturale contiene soltanto lo 0,72% di uranio-235; il resto è uranio-238, che assorbe i neutroni lenti senza spezzarsi. Con l'acqua come moderatore la reazione a catena richiede uranio arricchito al 3-5% di uranio-235, e il combustibile del reattore della colonia è arrivato già pronto con le navi, in elementi sigillati.

Il terzo sono le **barre di controllo**, di cadmio o di boro, materiali che assorbono i neutroni con grande facilità. Inserite nel nocciolo abbassano $k$, estratte lo alzano. Il controllo sarebbe impossibile se tutti i neutroni nascessero nell'istante della fissione, perché in un reattore ad acqua una generazione di neutroni dura meno di un millesimo di secondo, e un eccesso di $k$ anche piccolo farebbe crescere la potenza in un batter d'occhio. Una piccola frazione dei neutroni, circa lo 0,65% per l'uranio-235, viene però emessa dai frammenti di fissione con ritardi di secondi o di decine di secondi. Questi **neutroni ritardati** allungano il tempo di risposta del reattore fino a decine di secondi, e lasciano ai sistemi di controllo tutto il tempo di intervenire.

## Il calore e il pianeta {#calore}

L'ultima parte della visita riguarda la turbina. Il reattore produce calore, e il calore diventa lavoro soltanto passando da una sorgente calda a una fredda. Il rendimento massimo, quello di Carnot, vale $1-T_{\rm fredda}/T_{\rm calda}$. Con un circuito che lavora a circa 600 kelvin, sulla Terra, con un ambiente a 300 kelvin, il limite sarebbe del {{ce|0}}%. Sul pianeta l'aria è a circa {{T|0}} kelvin, e il limite scende al {{cn|0}}%; il rendimento reale della centrale è intorno al 25%. Per questo una parte del calore di scarto, invece di finire nell'aria, scalda l'acqua delle serre e degli impianti di depurazione, che ne hanno bisogno.

Albertina chiede che cosa succeda alle scorie. Folco risponde che i frammenti di fissione restano chiusi negli elementi di combustibile, e che gli elementi esauriti riposano per anni nella piscina, dove l'acqua ne assorbe il calore e ferma la radiazione, prima di essere chiusi in contenitori schermati. La loro radioattività diminuisce rapidamente nei primi anni, quando decadono i frammenti di vita breve, e poi molto più lentamente.

Prima di uscire, la classe guarda ancora il bagliore azzurro. Albertina osserva che la città vive spezzando nuclei pesanti, mentre la stella sopra le nubi vive unendo nuclei leggeri. Folco conferma: sono le due strade che la curva dell'energia di legame lascia aperte, e i prossimi moduli seguono la seconda.

## Domande di controllo {#controllo}

::: esercizio Duecento MeV [base]
Quanti joule libera una fissione di 200 MeV? Quante fissioni al secondo servono per una potenza termica di 4 MW?
>>> soluzione
$200\times1{,}602\times10^{-13}\approx3{,}2\times10^{-11}$ J. Servono $4\times10^6/3{,}2\times10^{-11}\approx{{fs}}$ fissioni al secondo.
:::

::: esercizio Il consumo del reattore [medio]
Con le fissioni dell'esercizio precedente, quanti grammi d'uranio-235 si consumano in un giorno terrestre? La massa molare vale 235 g/mol.
>>> soluzione
In un giorno avvengono circa ${{fs}}\times86\,400$ fissioni, cioè $1{,}08\times10^{22}$ nuclei, pari a $1{,}08\times10^{22}/6{,}022\times10^{23}\times235\approx{{gd|1}}$ g.
:::

::: esercizio Il rendimento di Carnot [base]
Calcolate il rendimento massimo di una macchina termica fra 600 K e 300 K, e fra 600 K e {{T|0}} K.
>>> soluzione
Il primo vale $1-300/600=0{,}50$, il 50%. Il secondo vale $1-{{T|0}}/600$, circa il {{cn|0}}%.
:::

::: esercizio La generazione dei neutroni [avanzato]
In un reattore con $k=1{,}001$ e una generazione di neutroni di $10^{-4}$ s, di quanto crescerebbe la potenza in un secondo se tutti i neutroni fossero pronti?
>>> soluzione
In un secondo ci sono $10^4$ generazioni, e la potenza cresce di $1{,}001^{10^4}=e^{10^4\ln1{,}001}\approx e^{10}\approx2{,}2\times10^4$ volte. I neutroni ritardati allungano la generazione media a circa un decimo di secondo, e la crescita in un secondo diventa di circa l'uno per cento.
:::
