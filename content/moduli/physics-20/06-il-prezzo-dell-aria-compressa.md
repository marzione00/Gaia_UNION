---
id: m06
titolo: Il prezzo dell'aria compressa
sottotitolo: Stima, nella galleria pressurizzata della miniera, di quanta energia elettrica il compressore spende per ogni metro cubo d'aria e di quanta ne arriva davvero ai martelli pneumatici, passando per la compressione adiabatica, il raffreddamento nei serbatoi, l'espansione negli attrezzi e il gelo che si forma allo scarico
tipo: stima
livello: applica
minuti: 35
luogo: sito:miniera
concetti: trasformazioni adiabatiche; trasformazioni isoterme; lavoro termodinamico; produzione di entropia e qualità dell'energia; primo principio della termodinamica
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafi «Trasformazioni elementari» e «Quattro processi ideali letti sul piano $p$–$V$»
c-wi: 1e5*ln(7)/1000
c-wa: 3.5*1e5*(7^(0.4/1.4)-1)/1000
c-we: 3.5*1e5*(7^(0.4/1.4)-1)/0.75/1000
c-t2: 295*7^(0.4/1.4)-273.15
c-wx: 2.5*1e5*(1-(1/7)^(0.4/1.4))/1000
c-wp: 6e5/7/1000
c-wu: 0.7*6e5/7/1000
c-eta: 0.7*6e5/7/(3.5*1e5*(7^(0.4/1.4)-1)/0.75)*100
c-tx: 295*(1/7)^(0.4/1.4)-273.15
---
## I martelli della galleria {#martelli}

La Miniera Moli scava una vena di sali di potassio sotto le dune, a qualche chilometro da {{colonia}}. La galleria principale è pressurizzata con l'aria dei moduli, e i minatori vi lavorano senza tuta. Per perforare la roccia usano martelli pneumatici, alimentati da una rete di tubi d'aria compressa a 7 bar. L'aria arriva da un compressore elettrico all'ingresso della galleria, passa in un grande serbatoio e corre lungo i tubi fino agli attrezzi.

Tendai Moyo, che deve dividere l'energia della centrale fra tutti gli usi della colonia, ha chiesto a Hamid Rahimi una stima: quanta dell'energia elettrica che entra nel compressore arriva davvero alla punta dei martelli? Hamid ne fa una con Fatou Ndiaye, seguendo un metro cubo d'aria lungo il suo percorso.

## La compressione {#compressione}

Il compressore aspira un metro cubo d'aria della galleria, a 100 kPa e 295 K, e la porta a 700 kPa. Se potesse comprimerla lentamente, tenendola a temperatura costante, il lavoro necessario sarebbe quello di un'isoterma:

$$W_\text{iso} = p_1V_1\ln\frac{p_2}{p_1} = 10^5 \times 1 \times \ln 7 \approx {{wi|0}}\ \text{kJ}.$$

Un compressore vero lavora in fretta, e la compressione è quasi adiabatica. Il lavoro di una compressione adiabatica ideale, con $\gamma = 1{,}4$, è maggiore:

$$W_\text{ad} = \frac{\gamma}{\gamma - 1}\,p_1V_1\left[\left(\frac{p_2}{p_1}\right)^{(\gamma-1)/\gamma} - 1\right] \approx {{wa|0}}\ \text{kJ}.$$

All'uscita l'aria è a circa {{t2|0}} °C. Il compressore reale, con i suoi attriti, le sue valvole e il suo motore elettrico, ha un rendimento di circa il 75 per cento rispetto alla compressione adiabatica ideale, e assorbe dalla rete circa {{we|0}} kJ per ogni metro cubo d'aria aspirata.

## Il serbatoio {#serbatoio}

L'aria calda passa nel serbatoio e nei tubi, dove si raffredda fino alla temperatura della galleria, mantenendo la sua pressione. È il punto in cui si perde la parte più grande dell'energia, senza che nessun pezzo si rompa o si consumi: il calore della compressione esce dalle pareti del serbatoio e scalda la galleria, e l'aria compressa fredda ha ormai meno capacità di compiere lavoro di quanta ne avesse appena uscita, calda, dal compressore.

Il lavoro massimo che l'aria fredda a 7 bar potrebbe restituire, espandendosi lentamente fino a 1 bar a temperatura costante, è uguale a quello della compressione isoterma, circa {{wi|0}} kJ. Già a questo punto, con il caso più favorevole, si è perso più di un terzo dell'energia elettrica spesa.

## L'attrezzo {#attrezzo}

Nel martello pneumatico l'aria non si espande lentamente. Un martello semplice riempie un cilindro con l'aria a 7 bar, che spinge un pistone contro la pressione della galleria, e poi la scarica. In un metro cubo d'aria aspirata, compresso a un settimo del volume, ci sono circa 0,14 metri cubi d'aria a 7 bar. Spingendo un pistone a pressione costante, con una differenza di 6 bar rispetto all'esterno, l'aria compie un lavoro di circa

$$W = (p_2 - p_1)\,V_2 \approx {{wp|0}}\ \text{kJ}.$$

Una parte di questo lavoro si perde negli attriti del martello e nel rimbalzo del pistone; con un rendimento meccanico di circa il 70 per cento, alla punta arrivano circa {{wu|0}} kJ.

## Il bilancio {#bilancio}

Il risultato della stima è che dei {{we|0}} kJ elettrici spesi per ogni metro cubo d'aria, ne arrivano alla roccia circa {{wu|0}}: il {{eta|0}} per cento. È un valore in linea con quelli che gli ingegneri trovano negli impianti terrestri, dove l'aria compressa è considerata uno dei modi più costosi di trasportare energia. Un martello elettrico, alimentato dalla stessa rete, porterebbe alla punta più di tre quarti dell'energia.

Le perdite si distribuiscono lungo tutto il percorso, e ognuna è un processo irreversibile che produce entropia: lo scambio di calore fra l'aria calda e il serbatoio, attraverso una grande differenza di temperatura; il passaggio dell'aria attraverso valvole e strozzature; l'espansione incompleta nel martello, che scarica nella galleria aria ancora compressa; gli attriti. Il primo principio è rispettato in ogni punto, perché tutta l'energia elettrica finisce come calore nella galleria; il secondo principio misura quanto ne è stata degradata.

## Il gelo allo scarico {#gelo}

Fatou nota una cosa curiosa: lo scarico dei martelli è freddo, e nelle giornate più umide della galleria si copre di brina. Hamid spiega che un martello più efficiente lascerebbe espandere l'aria nel cilindro prima di scaricarla, ricavandone più lavoro. Un'espansione adiabatica completa da 7 a 1 bar darebbe circa {{wx|0}} kJ invece di {{wp|0}}, ma raffredderebbe l'aria fino a circa {{tx|0}} °C. Anche l'espansione parziale dei martelli reali raffredda lo scarico sotto lo zero, e l'umidità dell'aria gela: per questo nei martelli ad aria compressa la brina allo scarico è un problema ben noto ai minatori.

Il gelo è un'altra faccia del primo principio. L'aria che compie lavoro senza ricevere calore lo paga con la sua energia interna, e si raffredda: è lo stesso fenomeno della pompa di Fatou, al contrario.

## L'aria come accumulo {#accumulo}

Tendai, leggendo la stima, osserva che l'aria compressa ha anche un uso diverso: immagazzinare energia. Sulla Terra due centrali lo fanno da decenni. Quella di Huntorf, in Germania, costruita nel 1978, comprime l'aria in caverne di sale sotterranee quando la rete ha energia in eccesso e la usa, quando serve, per alimentare una turbina a gas; quella di McIntosh, in Alabama, in funzione dal 1991, fa lo stesso.

Il problema termodinamico è quello della miniera. L'aria compressa si scalda, e se il calore va perso il rendimento del ciclo completo, dall'elettricità all'elettricità, resta modesto; nelle due centrali l'aria va riscaldata bruciando gas prima della turbina. I progetti più recenti cercano di conservare il calore della compressione in serbatoi di materiale refrigerato, per restituirlo all'aria durante l'espansione: un rigeneratore su scala industriale, con la stessa idea del pastore Stirling.

Nella colonia l'idea è allettante, perché le miniere esaurite offrono gallerie già scavate. Tendai sta valutando di usare la Miniera Mora, chiusa da anni, come serbatoio d'aria per le notti senza stella.

## Riassunto {#riassunto}

Seguendo un metro cubo d'aria lungo la rete pneumatica della miniera, la stima mostra che il compressore spende circa {{we|0}} kJ, mentre alla punta dei martelli ne arrivano circa {{wu|0}}, poco meno di un quinto. La compressione rapida scalda l'aria, e il calore si perde nel serbatoio; il lavoro massimo recuperabile dall'aria fredda è quello di un'espansione isoterma; i martelli, che spingono a pressione costante e scaricano aria ancora compressa, ne recuperano soltanto una parte. Ogni perdita è un processo irreversibile che produce entropia. L'espansione dell'aria allo scarico la raffredda sotto lo zero, e l'umidità vi forma brina.

## Domande di controllo {#controllo}

::: esercizio La compressione a 4 bar [base]
Quanto lavoro serve, nel caso isotermo ideale, per comprimere un metro cubo d'aria da 1 a 4 bar?
>>> soluzione
$W = p_1V_1\ln 4 = 10^5 \times \ln 4 \approx 139$ kJ.
:::

::: esercizio Il compressore a due stadi [medio]
Molti compressori lavorano in due stadi, con un raffreddamento dell'aria fra il primo e il secondo. Perché questo riduce il lavoro necessario?
>>> soluzione
Raffreddare l'aria fra gli stadi avvicina la compressione complessiva a un'isoterma, che richiede meno lavoro di un'unica compressione adiabatica fino alla pressione finale: sul piano $p$–$V$ l'area sotto la curva è minore.
:::

::: esercizio La perdita del serbatoio [medio]
Nel serbatoio l'aria si raffredda da {{t2|0}} °C a 22 °C a pressione costante. Perché, nonostante il primo principio, l'energia ceduta come calore non si può recuperare come lavoro?
>>> soluzione
Il calore viene ceduto all'aria della galleria, che è alla temperatura ambiente: per trasformarlo in lavoro servirebbe un motore che lavorasse fra il serbatoio caldo e l'ambiente, e una volta che l'aria si è raffreddata la differenza di temperatura non c'è più. L'energia c'è ancora, ma è diventata calore a temperatura ambiente, inutilizzabile.
:::
