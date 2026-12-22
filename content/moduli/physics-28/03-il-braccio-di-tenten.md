---
id: m03
titolo: Il braccio di Tenten
sottotitolo: Capitolo di campo nella galleria dell'avamposto di Tenten, dove una geofisica fa correre un fascio laser lungo due bracci perpendicolari di cento metri per sentire il suolo che si deforma, per capire come funziona l'interferometro di Michelson, come si misurano spostamenti di una frazione di micrometro contando le frange, perché l'esperimento di Michelson e Morley cambiò la fisica e come interferometri lunghi chilometri hanno rivelato le onde gravitazionali
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:avamposto
concetti: interferometro di Michelson; misure di lunghezza con la luce; onde gravitazionali; differenza di cammino; coerenza; intensità delle frange
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «L'interferometro di Michelson» e «Onde gravitazionali: LIGO e Virgo»
c-dl: 1.2e-5*100*0.1*1e6
c-nf: 1.2e-5*100*0.1/(1064e-9/2)
---
## La galleria a forma di elle {#galleria}

L'avamposto di Tenten è un piccolo osservatorio geofisico scavato nella roccia, a qualche ora di rover da {{colonia}}, dove il suolo è più compatto e lontano dalle vibrazioni del borgo. Le sue due gallerie, perpendicolari e lunghe cento metri ciascuna, formano una grande elle. Galina Petrova, la geofisica che le cura, vi ha installato un interferometro: un laser all'angolo della elle, una lamina che divide il fascio in due, uno specchio in fondo a ciascuna galleria. Lo strumento misura di quanto si allunga o si accorcia una galleria rispetto all'altra, e da lì ricava come il suolo si deforma sotto le maree della stella, sotto il caldo del giorno e sotto gli impatti dei meteoriti. Nicolò Arena chiede come si possa misurare una galleria di cento metri con la precisione di un capello.

## L'interferometro di Michelson {#michelson}

Lo schema fu inventato da Albert Michelson nel 1881. Un fascio di luce incide su una lamina semiriflettente inclinata di 45 gradi, il divisore di fascio: metà della luce prosegue lungo un braccio, metà viene riflessa lungo il braccio perpendicolare. In fondo a ogni braccio uno specchio rimanda la luce indietro, e i due fasci, ricombinati dal divisore, arrivano a un rivelatore. Poiché vengono dallo stesso laser, sono coerenti e interferiscono.

Se i bracci hanno lunghezze $L_1$ e $L_2$, la differenza di cammino è $\Delta = 2(L_1 - L_2)$, perché ogni braccio è percorso due volte. Con fasci di uguale intensità il rivelatore riceve

$$I = I_0\cos^2\frac{\pi\Delta}{\lambda}.$$

Quando uno specchio si sposta di mezza lunghezza d'onda, la differenza di cammino cambia di una lunghezza d'onda intera e al rivelatore passa una frangia completa, dal chiaro allo scuro e di nuovo al chiaro. Contando $N$ frange si misura uno spostamento $N\lambda/2$. Con il laser infrarosso di Galina, a 1064 nanometri, ogni frangia corrisponde a 532 nanometri; interpolando l'intensità fra il chiaro e lo scuro si arriva a un centesimo di frangia, pochi nanometri.

::: figura libro-michelson
{"w":760,"h":320,"items":[{"t":"rect","p":[40,155,70,30],"c":"force","r":4},{"t":"text","p":[75,205],"s":"laser","c":"force","size":11},{"t":"line","p":[308,192,352,148],"c":"ax","w":3.2},{"t":"text","p":[360,204],"s":"divisore","c":"ax","size":11,"a":"start"},{"t":"line","p":[650,140,650,200],"c":"body","w":5},{"t":"text","p":[650,215],"s":"specchio 1","c":"body","size":11},{"t":"line","p":[300,40,360,40],"c":"body","w":5},{"t":"text","p":[372,44],"s":"specchio 2","c":"body","size":11,"a":"start"},{"t":"rect","p":[310,290,40,18],"c":"force3","r":3},{"t":"text","p":[372,304],"s":"rivelatore","c":"force3","size":11,"a":"start"},{"t":"line","p":[110,170,330,170],"c":"force","w":2},{"t":"line","p":[330,170,650,170],"c":"force","w":2},{"t":"line","p":[330,170,330,40],"c":"force2","w":2},{"t":"line","p":[330,170,330,290],"c":"force3","w":2.2},{"t":"text","p":[490,160],"s":"braccio L₁","c":"force","size":11},{"t":"text","p":[300,100],"s":"braccio L₂","c":"force2","size":11,"a":"end"},{"t":"arrow","p":[660,170,700,170],"c":"muted","w":1.4,"head":8},{"t":"text","p":[700,190],"s":"λ/4","c":"muted","size":11}]}
---
Schema dell'interferometro di Michelson. Il divisore di fascio separa la luce del laser lungo due bracci perpendicolari; gli specchi la rimandano indietro e i due fasci si ricombinano sul rivelatore. Se un braccio si allunga di $\lambda/4$, la differenza di cammino cambia di $\lambda/2$ e una frangia chiara diventa scura.
:::

## Il suolo che respira {#suolo}

Sul pianeta senza aria, l'interferometro di Tenten fa a meno dei tubi a vuoto: le gallerie sono aperte al vuoto naturale. Il problema è la temperatura. La roccia delle gallerie si scalda e si raffredda con il giorno, molto meno della superficie esposta ma abbastanza da allungarsi. Con un coefficiente di dilatazione di circa dodici milionesimi per grado, una galleria di cento metri che si scalda di un decimo di grado si allunga di circa {{dl|0}} micrometri: un passaggio di circa {{nf|0}} frange al rivelatore. Galina conta le frange una per una con un rivelatore doppio che distingue anche il verso dello spostamento, e ricostruisce l'allungamento delle gallerie nel corso del giorno. Le due gallerie si dilatano quasi allo stesso modo, e la loro differenza, che è ciò che l'interferometro misura, resta piccola: è il primo vantaggio di uno strumento a due bracci.

Su questo fondo lento si sovrappongono segnali rapidi. Quando un meteorite di qualche chilo colpisce la piana a qualche chilometro, l'onda sismica deforma le gallerie per pochi secondi, e il rivelatore registra un treno di oscillazioni di qualche frangia. Galina ne ricava l'ora e la direzione dell'impatto, e la stazione meteorologica ne tiene il registro.

## Le maree della stella {#maree}

Fra i segnali che Galina registra ce n'è uno lentissimo e regolare, che si ripete due volte per ogni giorno del pianeta. La gravità della stella e quella della luna non tirano allo stesso modo le parti del pianeta più vicine e più lontane, e il suolo stesso si deforma, alzandosi e abbassandosi di qualche decina di centimetri due volte al giorno, come gli oceani della Terra. Le due gallerie, orientate diversamente rispetto alla direzione della stella, si allungano in tempi diversi, e l'interferometro misura la differenza: una deformazione di qualche parte su cento milioni, cioè qualche micrometro su cento metri. Dal ritardo fra la marea prevista e quella misurata Galina ricava quanto è rigida e quanto è viscosa la roccia profonda del pianeta, un'informazione che nessuna trivella potrebbe darle.

## Il vento che non c'era {#morley}

Nel 1887 Michelson ed Edward Morley usarono un interferometro per cercare il moto della Terra attraverso l'etere, il mezzo che allora si pensava trasportasse la luce. Se la luce viaggiasse nell'etere come il suono nell'aria, un braccio orientato nella direzione del moto della Terra e uno perpendicolare dovrebbero dare tempi di andata e ritorno leggermente diversi, e ruotando lo strumento le frange dovrebbero spostarsi. Lo strumento, montato su una lastra di pietra che galleggiava nel mercurio per poterlo ruotare dolcemente, aveva un cammino allungato da riflessioni multiple a circa undici metri. Lo spostamento atteso era di circa quattro decimi di frangia; quello misurato fu meno di un ventesimo di quel valore. La velocità della luce risultava la stessa in tutte le direzioni, qualunque fosse il moto della Terra. Il risultato nullo fu uno degli indizi da cui nacque, nel 1905, la relatività ristretta.

## Il metro fatto di luce {#metro}

Michelson capì anche che le frange potevano diventare un righello universale. Nel 1892 e 1893 confrontò il metro campione conservato a Sèvres, vicino a Parigi, con la lunghezza d'onda della riga rossa del cadmio, contando le frange mentre uno specchio si spostava. Fu il primo passo verso una definizione del metro basata sulla luce invece che su una sbarra di metallo. Nel 1960 il metro fu definito come un numero fissato di lunghezze d'onda della luce del cripto, e nel 1983 come la distanza percorsa dalla luce nel vuoto in una frazione fissata di secondo.

## Le onde dello spazio {#onde}

La relatività generale prevede che masse accelerate producano onde gravitazionali, deformazioni dello spazio che viaggiano alla velocità della luce. Un'onda che attraversa un interferometro allunga un braccio e accorcia l'altro, poi inverte l'effetto mezzo periodo dopo. La deformazione si misura con un numero $h$, la variazione relativa di lunghezza: un braccio lungo $L$ cambia di circa $hL/2$.

Le onde che arrivano sulla Terra dalle sorgenti più intense, le fusioni di buchi neri e di stelle di neutroni, hanno $h$ di circa $10^{-21}$. Con i bracci di quattro chilometri degli interferometri americani LIGO, la differenza di lunghezza fra i due bracci è di qualche $10^{-18}$ metri, qualche millesimo del diametro di un protone. Per misurarla, ogni braccio contiene una cavità in cui la luce rimbalza alcune centinaia di volte fra due specchi, moltiplicando l'effetto; la potenza del laser viene accumulata fino a centinaia di kilowatt nelle cavità; e gli specchi, cilindri di silice fusa di decine di chilogrammi, sono appesi a sospensioni che li isolano dalle vibrazioni del suolo. I tubi lunghi quattro chilometri sono mantenuti in un vuoto spinto, perché anche le molecole d'aria che attraversano il fascio cambierebbero il cammino ottico.

Il 14 settembre 2015 i due rivelatori LIGO registrarono la prima onda gravitazionale, prodotta dalla fusione di due buchi neri a più di un miliardo di anni luce. Nel 2017 si aggiunse l'interferometro europeo Virgo, vicino a Pisa, con bracci di tre chilometri, e il 17 agosto 2017 la rete registrò la fusione di due stelle di neutroni, seguita dopo 1,7 secondi da un lampo di raggi gamma osservato da un satellite: le onde gravitazionali viaggiano alla velocità della luce.

::: figura libro-ligo
{"w":760,"h":235,"items":[{"t":"line","p":[50,170,717,170],"c":"ax","w":1.6},{"t":"line","p":[79,170,79,176],"c":"ax","w":1.2},{"t":"text","p":[79,194],"s":"10⁻¹⁸ m","c":"ax","size":10},{"t":"line","p":[137,170,137,176],"c":"ax","w":1.2},{"t":"text","p":[137,194],"s":"10⁻¹⁶ m","c":"ax","size":10},{"t":"line","p":[195,170,195,176],"c":"ax","w":1.2},{"t":"text","p":[195,194],"s":"10⁻¹⁴ m","c":"ax","size":10},{"t":"line","p":[253,170,253,176],"c":"ax","w":1.2},{"t":"text","p":[253,194],"s":"10⁻¹² m","c":"ax","size":10},{"t":"line","p":[311,170,311,176],"c":"ax","w":1.2},{"t":"text","p":[311,194],"s":"10⁻¹⁰ m","c":"ax","size":10},{"t":"line","p":[369,170,369,176],"c":"ax","w":1.2},{"t":"text","p":[369,194],"s":"10⁻⁸ m","c":"ax","size":10},{"t":"line","p":[427,170,427,176],"c":"ax","w":1.2},{"t":"text","p":[427,194],"s":"10⁻⁶ m","c":"ax","size":10},{"t":"line","p":[485,170,485,176],"c":"ax","w":1.2},{"t":"text","p":[485,194],"s":"10⁻⁴ m","c":"ax","size":10},{"t":"line","p":[543,170,543,176],"c":"ax","w":1.2},{"t":"text","p":[543,194],"s":"10⁻² m","c":"ax","size":10},{"t":"line","p":[601,170,601,176],"c":"ax","w":1.2},{"t":"text","p":[601,194],"s":"10⁰ m","c":"ax","size":10},{"t":"line","p":[659,170,659,176],"c":"ax","w":1.2},{"t":"text","p":[659,194],"s":"10² m","c":"ax","size":10},{"t":"line","p":[717,170,717,176],"c":"ax","w":1.2},{"t":"text","p":[717,194],"s":"10⁴ m","c":"ax","size":10},{"t":"line","p":[705.5,170,705.5,108],"c":"force2","w":1.6},{"t":"circle","p":[705.5,170,4.5],"c":"force2"},{"t":"text","p":[713.5,100],"s":"braccio di LIGO, 4 km","c":"force2","size":11,"a":"end"},{"t":"line","p":[427.8,170,427.8,138],"c":"force","w":1.6},{"t":"circle","p":[427.8,170,4.5],"c":"force"},{"t":"text","p":[427.8,130],"s":"laser, 1064 nm","c":"force","size":11},{"t":"line","p":[311.0,170,311.0,108],"c":"muted","w":1.6},{"t":"circle","p":[311.0,170,4.5],"c":"muted"},{"t":"text","p":[311.0,100],"s":"atomo, 10⁻¹⁰ m","c":"muted","size":11},{"t":"line","p":[172.7,170,172.7,138],"c":"muted","w":1.6},{"t":"circle","p":[172.7,170,4.5],"c":"muted"},{"t":"text","p":[172.7,130],"s":"protone, 1,7·10⁻¹⁵ m","c":"muted","size":11},{"t":"line","p":[96.5,170,96.5,108],"c":"force4","w":1.6},{"t":"circle","p":[96.5,170,4.5],"c":"force4"},{"t":"text","p":[96.5,100],"s":"variazione hL, 4·10⁻¹⁸ m","c":"force4","size":11,"a":"start"},{"t":"text","p":[717,220],"s":"lunghezza","c":"ax","size":11,"a":"end"}]}
---
Lunghezze coinvolte nella rivelazione di un'onda gravitazionale, su scala logaritmica: il braccio di LIGO, la lunghezza d'onda del laser, il diametro di un atomo e di un protone, e la variazione di lunghezza prodotta da un'onda con $h=10^{-21}$, qualche millesimo del diametro di un protone.
:::

## Un rivelatore sul pianeta? {#pianeta}

Nicolò chiede se il pianeta, con il suo vuoto naturale, sarebbe il posto ideale per un rivelatore di onde gravitazionali. Galina risponde che il vuoto risparmierebbe i tubi, ma non basta. Il suolo del pianeta è scosso di continuo dagli impatti dei meteoriti, e le escursioni di temperatura fra il giorno e la notte sono enormi: gli specchi andrebbero isolati da entrambe le cose meglio che sulla Terra. Per le onde di bassa frequenza, comunque, il posto migliore è lo spazio: l'agenzia spaziale europea ha approvato nel 2024 la missione LISA, tre satelliti a milioni di chilometri l'uno dall'altro che si scambieranno fasci laser.

## Riassunto {#riassunto}

L'interferometro di Michelson divide un fascio in due bracci perpendicolari e li ricombina: la differenza di cammino $2(L_1 - L_2)$ fissa l'intensità $I_0\cos^2(\pi\Delta/\lambda)$, e ogni spostamento di $\lambda/2$ di uno specchio fa passare una frangia. Contando le frange si misurano spostamenti di nanometri: a Tenten l'allungamento termico delle gallerie e le onde sismiche degli impatti. Michelson e Morley non trovarono nel 1887 alcun moto della Terra rispetto all'etere, un indizio per la relatività. La luce è diventata il campione del metro. Gli interferometri LIGO e Virgo, con bracci di chilometri, cavità, laser potenti e specchi isolati, hanno rivelato dal 2015 onde gravitazionali che cambiano le lunghezze di una parte su $10^{21}$.

## Domande di controllo {#controllo}

::: esercizio Le frange contate [base]
Contando 2000 frange con un laser da 633 nm, di quanto si è spostato lo specchio?
>>> soluzione
$2000 \times 633/2 = 633\,000$ nm, cioè 0,633 mm.
:::

::: esercizio Il quarto di frangia [medio]
Con un laser da 1064 nm, di quanto deve cambiare la differenza fra i bracci perché l'intensità passi dal massimo alla metà?
>>> soluzione
Serve $\Delta = \lambda/4 = 266$ nm, cioè uno spostamento dello specchio di 133 nm.
:::

::: esercizio La deformazione di LIGO [medio]
Un'onda con $h = 10^{-21}$ attraversa un braccio di 4 km. Di quanto cambia la lunghezza del braccio?
>>> soluzione
$hL/2 = 10^{-21} \times 4000/2 = 2 \times 10^{-18}$ m.
:::

::: esercizio Le frange di Michelson e Morley [avanzato]
Con un cammino di 11 m e luce da 550 nm, lo spostamento atteso era $2L(v/c)^2/\lambda$ frange, ruotando di 90°. Con $v/c = 10^{-4}$, quanto vale?
>>> soluzione
$2 \times 11 \times 10^{-8}/5{,}5 \times 10^{-7} = 0{,}4$ frange.
:::

::: esercizio La marea nella galleria [medio]
Una deformazione di $3 \times 10^{-8}$ allunga una galleria di 100 m. Quante frange passano al rivelatore con un laser da 1064 nm?
>>> soluzione
L'allungamento è $3 \times 10^{-6}$ m; ogni frangia corrisponde a 532 nm, e passano $3 \times 10^{-6}/5{,}32 \times 10^{-7} \approx 5{,}6$ frange.
:::
