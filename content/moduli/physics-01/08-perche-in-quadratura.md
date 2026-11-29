---
id: m08
titolo: Perché le incertezze si sommano in quadratura
sottotitolo: La varianza di una somma, la formula generale di propagazione e il caso delle grandezze correlate
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:masso
concetti: propagazione delle incertezze; incertezza relativa; media, deviazione standard e incertezza della media; errori casuali ed errori sistematici
fonti: JCGM 100:2008, Guide to the expression of uncertainty in measurement (GUM), paragrafo 5 sulla legge di propagazione; JCGM 101:2008, Propagation of distributions using a Monte Carlo method; Libro della galassia, capitolo «Misure, unità e incertezza», paragrafo «Dai dati al modello»
c-hh: 20
c-uh: 0.05
c-tt: 2.217
c-ut: 0.002
c-gg: 2*hh/tt^2
c-rh: uh/hh*100
c-rt: 2*ut/tt*100
c-rq: sqrt(rh^2+rt^2)
c-rl: rh+rt
---
## La domanda {#domanda}

Accanto al grande masso isolato a est della colonia, dove Emeka Obi ha montato il suo tavolo da campo, Nora Lindqvist ripete agli studenti una regola che usano da settimane: quando una grandezza si calcola da altre grandezze indipendenti, le incertezze si combinano in quadratura, come i lati di un triangolo rettangolo, invece di sommarsi semplicemente. Uno studente chiede perché. La regola ha una dimostrazione breve, che spiega anche quando la regola smette di valere.

## Un fatto della statistica: la varianza di una somma {#somma}

Si rappresenti ogni misura come una variabile casuale, cioè una grandezza che, ripetendo la misura, assume valori diversi con una certa distribuzione. Sia $x$ una misura con valore medio $\mu_x$ e varianza $\sigma_x^2$, cioè con media dei quadrati degli scarti dal valore medio uguale a $\sigma_x^2$; analogamente $y$, con $\mu_y$ e $\sigma_y^2$. La deviazione standard, che è la radice della varianza, è l'incertezza tipica di ciascuna misura.

Si consideri la somma $s = x + y$. Il suo scarto dalla media è la somma degli scarti, $s - \mu_s = (x - \mu_x) + (y - \mu_y)$, e il quadrato dello scarto vale

$$(s - \mu_s)^2 = (x - \mu_x)^2 + (y - \mu_y)^2 + 2\,(x - \mu_x)(y - \mu_y) .$$

Facendo la media su molte ripetizioni, il primo termine dà $\sigma_x^2$ e il secondo $\sigma_y^2$. Il terzo è il doppio della covarianza di $x$ e $y$. Se le due misure sono indipendenti, uno scarto positivo di $x$ si accompagna con la stessa probabilità a scarti positivi e negativi di $y$: i prodotti si compensano e la covarianza è nulla. Resta

$$\sigma_s^2 = \sigma_x^2 + \sigma_y^2 \qquad \Rightarrow \qquad \sigma_s = \sqrt{\sigma_x^2 + \sigma_y^2} .$$

È la somma in quadratura. Il ragionamento vale anche per la differenza $x - y$, perché il segno meno cambia il segno del termine incrociato ma lascia positivi i due quadrati.

L'intuizione è questa: due errori indipendenti hanno la stessa probabilità di sommarsi e di compensarsi in parte. La somma semplice delle incertezze descriverebbe il caso peggiore, in cui entrambi gli errori sono sempre al massimo e nello stesso verso, un caso raro. La somma in quadratura descrive il caso tipico.

## La formula generale {#generale}

Per una grandezza $f(x, y)$ qualsiasi, una piccola variazione delle misure produce, al primo ordine, una variazione di $f$ data dalle derivate parziali:

$$\delta f \approx \frac{\partial f}{\partial x}\,\delta x + \frac{\partial f}{\partial y}\,\delta y .$$

Le derivate parziali si chiamano coefficienti di sensibilità: dicono di quanto cambia il risultato per una piccola variazione di ciascun dato. La relazione ha la forma di una somma di due termini, ciascuno proporzionale a uno scarto, e il ragionamento del paragrafo precedente si applica senza cambiamenti. Per misure indipendenti

$$u_f^2 = \left(\frac{\partial f}{\partial x}\right)^2 u_x^2 + \left(\frac{\partial f}{\partial y}\right)^2 u_y^2 .$$

È la legge di propagazione delle incertezze della guida internazionale. Le regole pratiche ne sono casi particolari.

## Prodotti, quozienti e potenze {#prodotti}

Si prenda $f = x^m y^n$, con esponenti qualsiasi. Le derivate valgono $\partial f/\partial x = m f/x$ e $\partial f/\partial y = n f/y$. Sostituendo nella formula generale e dividendo per $f^2$:

$$\left(\frac{u_f}{f}\right)^2 = m^2 \left(\frac{u_x}{x}\right)^2 + n^2 \left(\frac{u_y}{y}\right)^2 .$$

Nei prodotti e nei quozienti le incertezze relative si sommano in quadratura, e ciascuna è moltiplicata per il valore assoluto del suo esponente. Per la gravità ricavata dalla caduta, $g = 2h t^{-2}$, l'altezza ha esponente 1 e il tempo esponente $-2$. Con una caduta da {{hh}} metri cronometrata in {{tt|3}} secondi, e incertezze di {{uh|2}} metri e {{ut|3}} secondi, il contributo dell'altezza è circa il {{rh|2}}% e quello del tempo circa il {{rt|2}}%. In quadratura danno circa il {{rq|2}}%; sommati semplicemente avrebbero dato il {{rl|2}}%, una sovrastima.

## Quando le misure sono correlate {#correlate}

L'ipotesi di indipendenza è essenziale. Si supponga di misurare la lunghezza di una sbarra come differenza fra due letture dello stesso metro a nastro, una per ciascuna estremità. Se il nastro ha uno zero spostato di un millimetro, entrambe le letture sono spostate della stessa quantità: gli errori sono perfettamente correlati, la covarianza è massima, e nella differenza l'errore dello zero si cancella del tutto. Applicare la somma in quadratura direbbe che la differenza è incerta di $\sqrt{2}$ millimetri a causa dello zero: un errore di valutazione.

All'opposto, se due grandezze sono correlate nel verso sbagliato, l'incertezza della somma è maggiore della somma in quadratura. Il termine con la covarianza, che si era annullato per le misure indipendenti, va quindi sempre considerato quando due dati condividono uno strumento, una taratura o una costante. La guida internazionale lo include nella formula completa, con un coefficiente di correlazione fra $-1$ e $+1$.

## Quando la formula smette di valere {#limiti}

La dimostrazione usa un'approssimazione al primo ordine: suppone che le incertezze siano abbastanza piccole perché la funzione si possa trattare come una retta nell'intervallo delle variazioni. Quando le incertezze sono grandi rispetto ai valori, o la funzione è molto curva, l'approssimazione cede. Il caso estremo è il quoziente per una grandezza vicina a zero: un denominatore incerto del cinquanta per cento produce un quoziente con una distribuzione asimmetrica, che la formula lineare descrive male.

In questi casi la guida internazionale suggerisce un metodo numerico, detto di Monte Carlo. Si estraggono a caso molti valori dei dati, ciascuno con la sua distribuzione, si calcola il risultato per ciascuna estrazione e si guarda la distribuzione dei risultati. Con un calcolatore è un metodo semplice e robusto, e i laboratori della colonia lo usano per i calcoli più complicati; la formula analitica resta utile perché mostra subito quale dato pesa di più.

## Domande di controllo {#controllo}

::: esercizio L'area di un pannello [medio]
Un pannello rettangolare misura $(2{,}00 \pm 0{,}01)$ m per $(1{,}50 \pm 0{,}01)$ m. Calcola l'area e la sua incertezza con la formula dei prodotti.
>>> soluzione
$A = 3{,}00$ m². Le incertezze relative sono 0,5% e circa 0,67%; in quadratura danno circa 0,83%, cioè $u_A \approx 0{,}025$ m². Risultato: $A = (3{,}00 \pm 0{,}03)$ m².
:::

::: esercizio Il volume di una sfera [medio]
Il diametro di una sfera è misurato con un'incertezza relativa dell'1%. Quale incertezza relativa ha il volume?
>>> soluzione
$V \propto d^3$: l'incertezza relativa del volume è tre volte quella del diametro, cioè il 3%.
:::

::: esercizio Lo zero che si cancella [avanzato]
Uno spessimetro con lo zero spostato di 0,02 mm misura due lamiere, 1,50 mm e 1,20 mm. Qual è l'incertezza dovuta allo zero sulla differenza degli spessori? E sulla somma?
>>> soluzione
Lo spostamento dello zero agisce allo stesso modo sulle due misure. Nella differenza si cancella e non contribuisce; nella somma si raddoppia, 0,04 mm. La somma in quadratura, che darebbe circa 0,028 mm in entrambi i casi, è sbagliata per errori perfettamente correlati.
:::
