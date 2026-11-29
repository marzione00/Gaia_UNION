---
id: m07
titolo: Quanta polvere cade dal cielo
sottotitolo: Una stima di Fermi della polvere cosmica che raggiunge il pianeta, con un'incertezza misurata in fattori
tipo: stima
livello: applica
minuti: 25
luogo: minore:meteorite
concetti: stime di Fermi; notazione scientifica e ordini di grandezza; incertezza relativa; propagazione delle incertezze
fonti: S. G. Love, D. E. Brownlee, A direct measurement of the terrestrial mass accretion rate of cosmic dust, Science 262 (1993) 550-553; E. Fermi, problemi di stima proposti agli studenti dell'Università di Chicago, nella tradizione raccolta da H. C. von Baeyer, The Fermi solution (1993); le ipotesi sul pianeta sono dichiarate nel testo
c-me: 4e7
c-ae: 5.1e14
c-fe: me/ae
c-ap: 4*3.14159265*(R*1000)^2
c-vi: 15
c-foc: (1+(vesc/vi)^2)/(1+(11.2/vi)^2)
c-mp: fe*ap*foc
c-mt: round(mp/1e6)*1000
c-mk: fe*foc*1e9
c-mg: fe*foc*1e9
c-hg: fe*foc*1e9/1000*100
c-h4: hg*4
---
## La domanda {#domanda}

Accanto a un meteorite di ferro e nichel caduto vicino alla base, Emeka Obi raccoglie un poco di polvere scura con un magnete. Al microscopio alcuni granelli sono sferette lucide, gocce di metallo fuso e risolidificato: micrometeoriti, frammenti di asteroidi e comete che cadono continuamente su ogni pianeta. Su {{pianeta}}, privo di atmosfera, arrivano al suolo senza frenare e senza bruciare. La domanda di Emeka è semplice: quanta di questa polvere cade sul pianeta in un anno?

Nessuno l'ha misurata. Una stima di Fermi, costruita con ipotesi dichiarate e numeri arrotondati, dirà almeno l'ordine di grandezza, e dirà anche quanto quell'ordine di grandezza è incerto.

## Le ipotesi {#ipotesi}

1. Sulla Terra arrivano ogni anno circa 40 000 tonnellate di polvere cosmica, cioè circa ${{me}}$ chilogrammi. È il valore misurato nel 1993 da Stanley Love e Donald Brownlee contando i crateri microscopici sui pannelli di un satellite; altre stime, con altri metodi, vanno da qualche migliaio a qualche centinaio di migliaia di tonnellate.
2. Il pianeta riceve per metro quadrato lo stesso flusso di polvere della Terra. È l'ipotesi più debole: la stella del pianeta è una nana rossa, con una nube di polvere interplanetaria di cui non si sa quasi nulla.
3. La gravità del pianeta attira un poco la polvere che passa vicino, un effetto detto focalizzazione gravitazionale. Lo si stima con una velocità tipica della polvere lontano dal pianeta di {{vi}} chilometri al secondo.

## Il calcolo {#calcolo}

La superficie della Terra è di circa ${{ae}}$ metri quadrati. Il flusso per metro quadrato vale quindi

$$\frac{{{me}}\ \mathrm{kg}}{{{ae}}\ \mathrm{m^2}} \approx {{fe}}\ \mathrm{kg/(m^2 \cdot anno)},$$

circa ottanta microgrammi per metro quadrato all'anno: un granello invisibile su ogni mattonella, ogni anno.

La superficie di {{pianeta}}, con un raggio di {{R|0}} chilometri, è di circa ${{ap}}$ metri quadrati, un po' meno di quella della Terra. La focalizzazione gravitazionale aumenta l'area efficace di un fattore $1 + v_\text{fuga}^2/v_\infty^2$; con una velocità di fuga di {{vesc|1}} chilometri al secondo il fattore è un po' minore di quello terrestre, e il rapporto fra i due vale circa {{foc|2}}. Il pianeta riceve quindi ogni anno circa

$${{fe}} \times {{ap}} \times {{foc|2}} \approx {{mp}}\ \mathrm{kg},$$

cioè circa {{mt|0}} tonnellate. Su ogni metro quadrato del suolo si depositano circa {{mg|0}} microgrammi all'anno.

## Quanto è incerta la stima {#incertezza}

In una stima di Fermi l'incertezza si esprime in fattori, più che in percentuale. Il valore terrestre di partenza è incerto di un fattore due o tre, perché misure diverse danno risultati diversi. L'ipotesi che il flusso per metro quadrato sia lo stesso della Terra è incerta di un fattore molto più grande, forse dieci, perché la polvere interplanetaria intorno a una nana rossa può essere molto più o molto meno abbondante. La focalizzazione gravitazionale, invece, è nota entro poche decine per cento.

Quando una stima è un prodotto di fattori, le loro incertezze relative si combinano, e in una stima di Fermi conviene pensarle come errori sul logaritmo. Un fattore incerto di dieci domina tutti gli altri: la stima vale circa venticinquemila tonnellate all'anno, con un intervallo plausibile da qualche migliaio a qualche centinaio di migliaia. Per migliorarla servirebbe una misura sul posto, per esempio esponendo per un anno pannelli puliti e contando i crateri microscopici, come fecero Love e Brownlee con il satellite.

## Che cosa dice la stima {#conclusione}

Anche con la sua incertezza, la stima risponde a domande utili. Quanta polvere si accumula in tempi geologici? Circa {{mg|0}} microgrammi per metro quadrato all'anno diventano, in un miliardo di anni, circa {{mk|0}} chilogrammi per metro quadrato. Con una densità della polvere sciolta di circa mille chilogrammi al metro cubo, sono circa {{hg|0}} centimetri in un miliardo di anni, e circa {{h4|0}} centimetri in quattro miliardi. Su un pianeta senza vento e senza acqua, che non rimescola il suolo, una parte di questa polvere resta in superficie, mescolata ai frammenti prodotti dagli impatti più grandi.

La stima indica anche che cosa si può trascurare. Per i pannelli solari della colonia, qualche decina di microgrammi per metro quadrato all'anno è nulla rispetto alla polvere sollevata dai rover. Gli impatti dei granelli più grandi, rari ma veloci, sono un problema diverso, che richiede una stima della distribuzione delle dimensioni, cioè di quanti granelli di ciascuna massa arrivano.

## Perché le stime di Fermi funzionano {#perche}

Enrico Fermi era noto, fra colleghi e studenti, per la capacità di stimare in pochi minuti grandezze che sembravano inaccessibili. All'Università di Chicago proponeva problemi come il numero di accordatori di pianoforti in città: si parte dal numero di abitanti, si stima quante famiglie possiedono un pianoforte, ogni quanto lo fanno accordare e quanti strumenti un accordatore riesce a seguire in un anno. Nessuno dei numeri è noto con precisione, eppure il risultato cade spesso entro un fattore due o tre dal valore vero.

La ragione è statistica. Se una stima è il prodotto di molti fattori, ciascuno sbagliato per eccesso o per difetto in modo indipendente, gli errori tendono a compensarsi in parte. Conviene ragionare sui logaritmi: il logaritmo del prodotto è la somma dei logaritmi, e l'incertezza di una somma di termini indipendenti cresce come la radice quadrata del numero dei termini, come nella propagazione in quadratura. Cinque fattori, ciascuno incerto di un fattore due, danno un prodotto incerto di circa $2^{\sqrt 5}$, cioè di un fattore vicino a cinque. Nel caso peggiore, con tutti gli errori nella stessa direzione, il fattore sarebbe $2^5 = 32$; quel caso richiede però che cinque errori indipendenti vadano tutti dalla stessa parte, e capita di rado.

La compensazione ha due limiti. Se un fattore è molto più incerto degli altri, come il flusso di polvere intorno a una nana rossa, domina il risultato, e la precisione sugli altri fattori serve a poco. Se poi gli errori sono legati fra loro, per esempio perché tutti i fattori sono stati stimati con lo stesso ottimismo, la compensazione scompare. Una buona stima di Fermi dichiara le proprie ipotesi anche per permettere a un altro di riconoscere questi casi.

## Domande di controllo {#controllo}

::: esercizio La mattonella [base]
Quanti microgrammi di polvere cosmica cadono in un anno su una mattonella quadrata di 30 cm di lato, con il flusso stimato per {{pianeta}}?
>>> soluzione
L'area è 0,09 m², quindi circa $0{,}09 \times {{mg|0}} \approx 6$ microgrammi all'anno.
:::

::: esercizio Il fattore dominante [medio]
Se il flusso di polvere intorno alla stella del pianeta fosse dieci volte quello del sistema solare, come cambierebbe la stima? Perché conviene concentrarsi su questo fattore per migliorare il risultato?
>>> soluzione
La stima crescerebbe di dieci volte, a circa 250 000 tonnellate all'anno. È il fattore più incerto: ridurre la sua incertezza migliora il risultato più di qualunque raffinamento degli altri fattori, che sono già noti entro un fattore due o meno.
:::
