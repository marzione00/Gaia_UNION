---
id: m13
titolo: Proteggere i cristalli di Noros
sottotitolo: La pioggia scioglie i grandi cristalli di gesso affiorati in una cavità aperta dall'erosione; la colonia confronta tre modi di proteggerli, e le intersezioni di tre rette, ottenute da sistemi di due equazioni, mostrano che la scelta migliore dipende dall'orizzonte di tempo
tipo: caso
livello: approfondisci
minuti: 40
luogo: raro:cristalli
concetti: dal testo all'equazione; sistemi lineari e posizione delle rette; equazioni lineari; proporzioni; equazioni con parametro
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Costruire l'equazione dal testo», «Proporzioni e sistemi» ed «Equazioni lineari e parametri»; il caso è di fantasia, con i dati del sito
---
## Il problema {#problema}

I Crystalli Noros sono cristalli di gesso lunghi fino a 14 metri, affiorati quando l'erosione ha aperto la cavità in cui erano cresciuti. Si sono formati per centinaia di migliaia di anni in acqua satura di solfato di calcio, a temperatura quasi costante: sotto i 58 gradi circa il gesso è più stabile dell'anidrite, che si scioglie lentamente e cede il solfato ai cristalli. Le facce piane seguono i piani del reticolo degli atomi. All'aperto la pioggia li consuma, perché il gesso si scioglie in acqua, fino a circa 2,4 grammi per litro.

Il consiglio di {{colonia}} vuole proteggerli, per la ricerca e perché sono il luogo più visitato della zona. Clelia Tornabuoni, che conosce i minerali della miniera, riceve l'incarico di preparare il confronto fra le proposte, e coinvolge la classe di Ortensia Balestrieri. Livia Righini tiene i conti.

## Quanto in fretta si consumano {#consumo}

Il primo passo è capire se il problema è urgente. Clelia parte da una stima prudente: ogni anno scorrono sulla superficie dei cristalli circa 300 litri d'acqua piovana per metro quadrato, e l'acqua, nel caso peggiore, si satura di gesso prima di scivolare via. Ogni metro quadrato perde allora $300\cdot2{,}4=720$ grammi all'anno. Il gesso ha una densità di circa 2,32 grammi al centimetro cubo, cioè $2{,}32\cdot10^6$ grammi al metro cubo; lo spessore perduto in un anno, indicato con $s$, soddisfa l'equazione lineare
$$2{,}32\cdot10^6\cdot s=720,\qquad s\approx3{,}1\cdot10^{-4}\ \text{m},$$
circa un terzo di millimetro. In cinquant'anni sono un centimetro e mezzo: poco per un cristallo spesso un metro, molto per gli spigoli e le terminazioni sottili, che sono la parte più preziosa per la ricerca. La stima è un limite superiore, perché raramente l'acqua si satura; ma dice che il danno si misura in decenni.

## Tre proposte {#proposte}

Le proposte sul tavolo sono tre, e Clelia le traduce tutte nella stessa unità: le ore di lavoro della colonia, la risorsa più scarsa.

**Copertura totale.** Una tettoia leggera su tutta la cavità costa 1200 ore di lavoro per la costruzione e 10 ore all'anno di manutenzione.

**Trattamento periodico.** Una vernice trasparente idrorepellente costa 200 ore per la prima applicazione e 60 ore all'anno per i rinnovi e i controlli.

**Soluzione mista.** Una tettoia soltanto sopra i cristalli più grandi, con la vernice sugli altri, costa 500 ore all'inizio e 35 ore all'anno.

Indicando con $t$ il numero di anni, i costi complessivi sono tre funzioni lineari:
$$C_1=1200+10t,\qquad C_2=200+60t,\qquad C_3=500+35t.$$
Ciascuna è una retta nel piano dei tempi e dei costi; la proposta più conveniente, dopo $t$ anni, è quella la cui retta sta più in basso.

## Dove si incrociano le rette {#incroci}

Livia cerca gli anni in cui due proposte costano uguale. Per la copertura totale e il trattamento, il sistema $C=1200+10t$, $C=200+60t$ si risolve per confronto: $1200+10t=200+60t$, cioè $50t=1000$ e $t=20$ anni, con un costo comune di 1400 ore. Per il trattamento e la soluzione mista, $200+60t=500+35t$ dà $t=12$ anni e 920 ore. Per la soluzione mista e la copertura totale, $500+35t=1200+10t$ dà $t=28$ anni e 1480 ore.

I tre incroci dividono il tempo in intervalli. Fino a 12 anni conviene il trattamento, che costa poco all'inizio. Fra 12 e 28 anni conviene la soluzione mista. Oltre i 28 anni conviene la copertura totale, il cui costo iniziale alto viene ripagato dalla manutenzione bassa. L'incrocio fra copertura e trattamento, a 20 anni, cade in un intervallo dove entrambe sono battute dalla soluzione mista, e quindi resta irrilevante per la scelta. È un dettaglio che una tabella con due sole proposte avrebbe nascosto.

## Il costo medio per anno {#medio}

Un consigliere propone un altro modo di confrontare le proposte: il costo medio annuo, cioè il costo totale diviso per gli anni. Per la copertura totale vale $1200/t+10$, per il trattamento $200/t+60$, per la soluzione mista $500/t+35$. Uguagliare due costi medi porta alle stesse equazioni di prima, moltiplicate per $t$, che è positivo: i punti di pareggio restano a 12, 20 e 28 anni. Il costo medio, però, rende evidente un fatto che le rette mostravano in modo meno diretto: la copertura totale, con un orizzonte molto lungo, si avvicina a 10 ore all'anno, mentre il trattamento non scende mai sotto 60. Due modi diversi di guardare gli stessi numeri portano alle stesse conclusioni, e il secondo aiuta a spiegarle.

## La sensibilità ai dati {#sensibilita}

Un consigliere fa notare che la manutenzione della tettoia mista potrebbe costare di più del previsto, perché le tettoie piccole sono esposte al vento da più lati. Clelia sostituisce il valore 35 con un parametro $m$, e ricalcola gli incroci: con il trattamento, $200+60t=500+mt$ dà $t=300/(60-m)$; con la copertura totale, $500+mt=1200+10t$ dà $t=700/(m-10)$. La soluzione mista è la migliore in qualche intervallo soltanto se il primo incrocio viene prima del secondo:
$$\frac{300}{60-m}<\frac{700}{m-10},$$
con $10<m<60$. Moltiplicando per i due denominatori, entrambi positivi in quell'intervallo, si ottiene $300(m-10)<700(60-m)$, cioè $1000m<45\,000$, e quindi $m<45$. Se la manutenzione mista superasse 45 ore all'anno, la soluzione mista non sarebbe mai la più conveniente, e la scelta tornerebbe a due proposte. Con $m=45$ esatto, i tre incroci coincidono in un solo punto, a 20 anni: le tre rette passano per lo stesso punto.

## Quanto conta la stima della pioggia {#pioggia}

Un'altra incertezza riguarda la pioggia. Se sui cristalli scorressero 600 litri all'anno per metro quadrato invece di 300, la perdita di spessore raddoppierebbe, perché la massa sciolta è proporzionale al volume d'acqua. I costi delle tre proposte, però, resterebbero gli stessi, perché la tettoia e la vernice costano le stesse ore qualunque sia la pioggia. Cambierebbe soltanto l'urgenza, cioè l'orizzonte di tempo che il consiglio considera ragionevole, e con esso l'intervallo in cui cade la decisione. Clelia annota che la pioggia sposta la domanda, e lascia intatte le risposte già calcolate.

## La decisione {#decisione}

Il consiglio ragiona su un orizzonte di trent'anni, la durata prevista della colonia nella sua forma attuale, e i conti indicano la copertura totale. Ma le ore di lavoro non sono l'unico criterio. I ricercatori chiedono di poter osservare i cristalli alla luce naturale, e una tettoia totale renderebbe la cavità buia. La soluzione mista lascia scoperta la parte centrale, dove i cristalli sono più spessi e la perdita di un terzo di millimetro all'anno conta meno. Il consiglio sceglie la soluzione mista, sapendo che su trent'anni costerà circa $500+35\cdot30=1550$ ore, cinquanta in più della copertura totale, e che l'intervallo in cui conviene sparirebbe se la manutenzione superasse le 45 ore annue.

Ortensia riassume il caso per la classe: le equazioni hanno detto quanto costa ogni scelta e dove passano i confini fra le convenienze; il parametro ha detto quanto quei confini sono robusti. La decisione finale ha messo insieme i numeri con un criterio che i numeri da soli non contenevano.

## Che cosa resta {#bilancio}

Il caso dei cristalli ha mostrato tre usi delle equazioni in una decisione. Un'equazione lineare ha stimato l'urgenza, traducendo la solubilità del gesso in un ritmo di consumo. Tre sistemi di due equazioni hanno trovato i punti di pareggio fra le proposte, e con essi gli intervalli di tempo in cui ciascuna conviene. Una disequazione con un parametro ha misurato quanto la conclusione dipende da un dato incerto. Ogni passaggio ha prodotto numeri controllabili, e la decisione ha potuto mettere accanto ai numeri il valore della luce naturale per la ricerca.

## Domande di controllo {#controllo}

::: esercizio Un incrocio [avanzato]
Verifica che le rette $C=200+60t$ e $C=500+35t$ si incontrano nel punto $(12;920)$, e spiega che cosa significa quel punto per la colonia.
>>> soluzione
Per $t=12$: $200+720=920$ e $500+420=920$. Il punto indica che dopo dodici anni le due proposte sono costate in totale lo stesso numero di ore; prima conviene il trattamento, dopo la soluzione mista.
:::

::: esercizio Tre rette per un punto [avanzato]
Mostra che per $m=45$ la retta $C=500+mt$ passa per l'incrocio fra le altre due proposte.
>>> soluzione
L'incrocio fra copertura e trattamento è $(20;1400)$. Con $m=45$, $500+45\cdot20=1400$: il punto appartiene anche alla terza retta, e le tre rette sono concorrenti.
:::

::: esercizio Lo spessore perduto [avanzato]
Se l'acqua piovana si saturasse soltanto per un quinto, cioè sciogliesse 0,48 grammi per litro, quanti anni servirebbero per perdere un centimetro di spessore, con le altre ipotesi della stima?
>>> soluzione
La perdita annua diventa $300\cdot0{,}48=144$ grammi al metro quadrato, e lo spessore $144/(2{,}32\cdot10^6)\approx6{,}2\cdot10^{-5}$ m. Per un centimetro servono $0{,}01/6{,}2\cdot10^{-5}\approx160$ anni. La perdita è proporzionale alla concentrazione, e un quinto della concentrazione quintuplica il tempo.
:::
