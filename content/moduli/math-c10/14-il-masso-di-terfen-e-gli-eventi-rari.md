---
id: m14
titolo: Il masso di Terfen e gli eventi rari
sottotitolo: Un masso in bilico da millenni dice che i terremoti forti sono rari, e i limiti del calcolo delle probabilità diventano visibili: zero eventi in pochi anni dicono poco, la regola del tre dà un limite superiore, un piedistallo che si consuma rende il passato diverso dal presente, le scosse arrivano a grappoli e i massi caduti spariscono dal campione
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:masso
concetti: frequenza relativa e legge dei grandi numeri; indipendenza; distribuzione binomiale; unione e complemento; conclusioni proporzionate ai dati
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Condizionamento e indipendenza», «Prove ripetute e modello binomiale», «Probabilità teorica e frequenza osservata» e «Scegliere una conclusione proporzionata ai dati»; l'età del piedistallo e i dati sismici della colonia sono di fantasia
c-n50: 1-pow(1-3/4000,50)
c-m50: 1-pow(1-3/1000,50)
c-thr: 0.2*g
---
## Un masso che non è caduto {#masso}

Il Saxum Terfen pesa circa 358 t e sta in bilico su un piedistallo che il vento carico di sabbia ha consumato più in basso, dove i granelli rimbalzano più spesso. Resta in equilibrio finché la verticale del baricentro cade dentro l'appoggio. Un'accelerazione orizzontale del terreno pari a una frazione apprezzabile di g basterebbe a rovesciarlo, e quella frazione dipende soltanto dalla forma del masso. Per un blocco rigido la soglia è circa $g\,b/h$, dove $b$ è la distanza orizzontale fra il baricentro e il bordo dell'appoggio e $h$ l'altezza del baricentro sopra quel bordo.

I geologi di {{colonia}} hanno misurato la forma del masso e stimano che un terremoto con accelerazione superiore a circa un quinto di g lo farebbe cadere. Con metodi di datazione delle superfici esposte stimano anche che il masso sia in bilico da circa quattromila anni. Sulla Terra le rocce in bilico sono usate proprio così, nelle regioni sismiche, per dire quanto forte ha tremato il terreno nelle ultime migliaia di anni. Annunziata Varchi porta qui la classe per discutere che cosa si può ricavare da un evento che non è mai accaduto, e dove il calcolo delle probabilità comincia a perdere presa.

## Zero eventi in diciotto anni {#zero}

In diciotto anni di registrazioni il sismografo della colonia ha misurato soltanto accelerazioni lontane dalla soglia. Ippolito Gualandi propone di stimare la probabilità annua di un terremoto forte con la frequenza osservata: zero su diciotto, cioè zero. La frequenza relativa di un evento raro, su un campione piccolo, dice poco: un evento con probabilità annua di uno su cento manca diciotto anni di fila con probabilità $0{,}99^{18}\approx0{,}83$.

Una risposta più onesta è un limite superiore. Se la probabilità annua fosse $p$, e gli anni fossero indipendenti, la probabilità di zero eventi in $n$ anni sarebbe $(1-p)^n$. Per $p=3/n$ questa probabilità vale circa $e^{-3}\approx0{,}05$, qualunque sia $n$ purché grande. È la regola del tre: dopo zero eventi in $n$ prove, le probabilità maggiori di $3/n$ renderebbero il risultato osservato molto improbabile, e si possono escludere con una confidenza di circa il 95%. Per il sismografo il limite è $3/18\approx0{,}17$ all'anno: un terremoto forte ogni sei anni sarebbe ancora compatibile con il registro. Diciotto anni bastano a escludere poco.

## Quattromila anni di masso {#millenni}

Il masso allunga la serie. Se è in bilico da quattromila anni, nessun terremoto ha superato la sua soglia in quel periodo, e la regola del tre dà un limite di $3/4000\approx0{,}00075$ all'anno, circa una volta ogni 1300 anni. In cinquant'anni, la durata di una generazione di edifici della colonia, la probabilità di almeno un evento con quel limite sarebbe $1-(1-0{,}00075)^{50}\approx{{n50|3}}$, poco meno del 4%.

Qui entra il primo limite serio. Il piedistallo si è consumato nel tempo, e quattromila anni fa era più largo: il masso era più stabile, e la sua soglia più alta. Il registro di quei millenni esclude terremoti molto forti; per la soglia attuale contano soltanto gli anni in cui il piedistallo aveva già all'incirca la forma di oggi. Se fossero mille, il limite salirebbe a $3/1000$ all'anno, e la probabilità in cinquant'anni a circa {{m50|2}}. Un modello con probabilità costante applicato a un sistema che cambia mescola epoche diverse.

## Le scosse a grappoli {#grappoli}

La regola del tre e la distribuzione binomiale assumono anni indipendenti, con la stessa probabilità. I terremoti violano questa ipotesi: una scossa forte è spesso seguita da repliche nelle settimane successive, e le faglie accumulano tensione per secoli prima di liberarla. Un registro può mostrare decenni tranquilli e poi tre scosse in un mese. Per eventi raggruppati il numero di eventi per anno ha una dispersione molto più grande di quella binomiale, e la frequenza osservata si avvicina alla probabilità molto più lentamente di quanto prometta la legge dei grandi numeri per prove indipendenti.

Lo stesso accade con le tempeste: Annunziata ricorda il quaderno dell'Excubitorium Ismar, dove l'autore attribuiva ai giorni una memoria che non avevano. Qui il rischio è opposto: trattare come indipendenti eventi che una memoria ce l'hanno.

## I massi che mancano {#mancanti}

Ippolito osserva che nella zona ci sono altri tre massi in bilico, e propone di concludere che le rocce di qui sono particolarmente stabili. I massi in bilico che vediamo sono quelli sopravvissuti: quelli caduti giacciono a pezzi alla base delle pareti e sfuggono a chi conta soltanto quelli in piedi. Il campione è selezionato dall'esito stesso che si vuole studiare. Per i geologi questa selezione è il punto di partenza del metodo, perché la sopravvivenza dei massi fragili è l'informazione sui terremoti; per una conclusione sulla stabilità delle rocce lo stesso campione è distorto, e servirebbe contare anche i blocchi caduti e datarne la caduta.

## Un numero troppo preciso {#precisione}

L'ultima osservazione riguarda la forma della risposta. Scrivere che la probabilità annua è 0,00075 suggerisce una precisione che manca ai dati. L'età del masso è incerta, la soglia dipende da misure della forma, l'ipotesi di probabilità costante è discutibile. Una frase come «probabilmente meno di una volta ogni mille anni, con incertezze grandi» comunica meglio ciò che si sa. Inoltre una probabilità annua per un evento unico, come la caduta di questo masso, si controlla male con una frequenza: il masso cade una volta sola, e il numero descrive un modello, con le sue ipotesi.

## Che cosa resta {#bilancio}

Zero eventi su un campione piccolo lasciano aperta un'ampia gamma di probabilità, e la regola del tre dà il limite superiore, circa $3/n$. Un registro naturale lungo, come quello di un masso in bilico, allunga molto il campione, a patto che il sistema sia rimasto simile a sé stesso. Gli eventi raggruppati violano l'indipendenza, e le frequenze convergono lentamente. Un campione di sopravvissuti risponde bene ad alcune domande e male ad altre. Una probabilità per un evento raro si comunica con il suo ordine di grandezza e con le ipotesi che la sostengono. Il masso resta in piedi, e la classe torna alla colonia con una risposta più modesta e più solida.

## Domande di controllo {#controllo}

::: esercizio L'evento da mille anni [avanzato]
Un evento ha probabilità annua 0,001, e gli anni sono indipendenti. Qual è la probabilità che accada almeno una volta in cinquant'anni? E in mille anni?
>>> soluzione
$1-0{,}999^{50}\approx0{,}049$ e $1-0{,}999^{1000}\approx0{,}632$. In mille anni l'evento «da mille anni» manca con probabilità di circa il 37%.
:::

::: esercizio La regola del tre [avanzato]
Verifica che per $n=100$ e $p=0{,}03$ la probabilità di zero eventi è vicina al 5%. Che cosa succede con $p=0{,}01$?
>>> soluzione
$0{,}97^{100}\approx0{,}048$. Con $p=0{,}01$: $0{,}99^{100}\approx0{,}366$, e zero eventi in cento prove sarebbero un risultato del tutto ordinario.
:::

::: esercizio La soglia del masso [avanzato]
Il baricentro del masso sta 3,0 m sopra il bordo del piedistallo, e la sua verticale dista 0,6 m da quel bordo. Stima la soglia di accelerazione e confrontala con un quinto di g. Su questo pianeta, quanto vale in metri al secondo quadrato?
>>> soluzione
$b/h=0{,}6/3{,}0=0{,}2$: la soglia è $0{,}2\,g$, un quinto di g. Con $g={{g|2}}$ m/s² vale circa {{thr|2}} m/s².
:::
