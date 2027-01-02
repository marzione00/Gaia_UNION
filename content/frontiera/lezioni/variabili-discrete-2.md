---
unit: variabili-discrete-2
titolo: Varianza e principali leggi discrete
sottotitolo: Contare i successi, aspettare il primo, contare gli arrivi
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Domande diverse sullo stesso processo
In una centrale operativa arrivano in media tre chiamate al minuto. Di venti sensori ciascuno può guastarsi in un giorno con probabilità $0{,}05$. Un modem riprova la connessione finché riesce, una volta su cinque. Quante chiamate avrà il prossimo minuto? Quanti sensori si guasteranno oggi? Quanti tentativi serviranno?
:::

Le tre risposte sono numeri interi imprevedibili, e ciascuna ha una distribuzione di probabilità riconoscibile: Poisson, binomiale, geometrica. Tre formule coprono una parte sorprendente dei conteggi reali. Prima servono due strumenti che valgono per ogni variabile: la media di una somma e la varianza, che misura quanto ci si allontana dalla media.

## L'idea in parole {#idea}

::: idea Le medie si sommano, gli scarti si compensano
Il totale di due giornate ha per media la somma delle due medie, qualunque legame ci sia fra loro. Se oggi si aspettano tre chiamate e domani cinque, per i due giorni insieme se ne aspettano otto. L'incertezza segue un'altra regola: quando le giornate sono indipendenti, una giornata fortunata compensa spesso una sfortunata, e il totale oscilla meno del doppio di una sola.
:::

Pensiamo a due amici che camminano al buio, ognuno con un errore di circa un passo a destra o a sinistra. L'errore complessivo dei due percorsi, uno dopo l'altro, è di circa un passo e mezzo: a volte le deviazioni si sommano, a volte si annullano.

L'analogia ha due limiti.

- Vale se gli errori sono indipendenti. Se il secondo amico segue la voce del primo, sbaglia dalla stessa parte e i passi si sommano per intero.
- «Un passo e mezzo» nasconde un quadrato: a sommarsi sono le varianze, $1+1=2$, e l'errore tipico è la radice, $\sqrt2\approx 1{,}41$.

## L'esperimento guidato {#esperimento}

::: previsione Probabilità di un minuto senza chiamate
Con una media di tre chiamate al minuto, quanto è probabile che nel prossimo minuto ne arrivino esattamente tre?
( ) Quasi certo.
( ) Circa $50\%$.
(x) Circa $22\%$.
( ) Circa $5\%$.
>>> esito
La formula di Poisson, spiegata fra poco, dà $e^{-3}\,\tfrac{3^3}{3!}=0{,}0498\cdot 4{,}5\approx 0{,}224$. È la stessa probabilità di riceverne due. Un minuto del tutto vuoto capita cinque volte su cento.
:::

::: laboratorio leggi
{"legge":"poisson","m":3,"intervallo":[0,2],"scelte":["poisson","binomiale","geometrica"]}
---
L'intervallo colorato è «al massimo due chiamate». Leggi la probabilità. Poi scegli la binomiale con $n=30$ e $p=0{,}1$, che ha la stessa media, e confronta la forma e lo stesso intervallo. Infine guarda la geometrica con $p=0{,}2$.
:::

Al massimo due chiamate: $0{,}4232$ con Poisson e $0{,}4114$ con la binomiale. Le due forme quasi coincidono, e con $n=60$ e $p=0{,}05$ la binomiale sale a $0{,}4174$. Molte occasioni, ciascuna poco probabile, portano sempre lì. La geometrica ha un aspetto diverso: il valore più probabile è il primo, e le barre calano di un quinto a ogni passo. La sua media è cinque, eppure cinque tentativi bastano soltanto due volte su tre.

## Il formalismo {#formalismo}

::: legge Linearità del valore atteso
$E(aX+b)=a\,E(X)+b$ ed $E(X+Y)=E(X)+E(Y)$, anche se $X$ e $Y$ sono dipendenti.
:::

::: definizione Varianza e deviazione standard
$\operatorname{Var}(X)=E\big((X-E(X))^2\big)=E(X^2)-E(X)^2$. La **deviazione standard** è $\sigma=\sqrt{\operatorname{Var}(X)}$, nella stessa unità di $X$.
:::

Vale $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$: spostare tutto lascia intatto lo sparpagliamento, raddoppiare la scala lo quadruplica. Se $X$ e $Y$ sono indipendenti, $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$.

| Legge | Che cosa conta | $P(X=k)$ | Media | Varianza |
|---|---|---|---|---|
| binomiale | successi in $n$ prove indipendenti | $\binom nk p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| geometrica | prove fino al primo successo | $(1-p)^{k-1}p$ | $\tfrac1p$ | $\tfrac{1-p}{p^2}$ |
| Poisson | arrivi rari e indipendenti in un intervallo | $e^{-\lambda}\tfrac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |

Media e varianza bastano a farsi un'idea della forma. Nella maggior parte delle leggi che si incontrano, circa due risultati su tre cadono entro una deviazione standard dalla media, e quasi tutti entro tre. Con una media di tre chiamate la deviazione è $\sqrt3\approx 1{,}7$: un minuto con una sola chiamata o con cinque è ordinario, uno con nove merita attenzione. La binomiale con $p$ piccola ha varianza quasi uguale alla media, e quando la varianza osservata è molto diversa dalla media conviene cercare un'altra spiegazione.

::: lettura La formula binomiale, pezzo per pezzo
{"w":450,"h":214,"items":[{"t":"rect","vuoto":true,"p":[28,24,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[52,47],"s":"sì","size":15,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[86,24,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[110,47],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[144,24,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[168,47],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[202,24,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[226,47],"s":"sì","size":15,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[260,24,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[284,47],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[28,74,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[52,97],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[86,74,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[110,97],"s":"sì","size":15,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[144,74,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[168,97],"s":"sì","size":15,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[202,74,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[226,97],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[260,74,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[284,97],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[28,124,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[52,147],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[86,124,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[110,147],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[144,124,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[168,147],"s":"sì","size":15,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[202,124,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[226,147],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[260,124,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[284,147],"s":"sì","size":15,"c":"force","parte":"s"},{"t":"text","p":[52,196],"s":"…","size":20,"c":"muted"},{"t":"text","p":[110,196],"s":"…","size":20,"c":"muted"},{"t":"text","p":[168,196],"s":"…","size":20,"c":"muted"},{"t":"text","p":[226,196],"s":"…","size":20,"c":"muted"},{"t":"text","p":[284,196],"s":"…","size":20,"c":"muted"},{"t":"line","p":[330,26,330,196],"c":"accent","w":2.4,"parte":"c"},{"t":"text","p":[342,106],"s":"10 sequenze","size":15,"c":"accent","a":"start","parte":"c"},{"t":"text","p":[342,126],"s":"con due sì","size":15,"c":"accent","a":"start","parte":"c"}]}
---
$$P(X=2)=\parte{c}{\binom52}\,\parte{s}{p^2}\,\parte{f}{(1-p)^3}$$

[c] $\binom52=10$ : in quanti modi si scelgono i posti dei due successi fra cinque
[s] $p^2$ : due successi, ognuno con probabilità $p$
[f] $(1-p)^3$ : tre insuccessi; ogni sequenza con due successi ha questo stesso peso
:::

::: approfondimento Dati di Bortkiewicz
Nel 1898 Ladislaus von Bortkiewicz contò i soldati prussiani uccisi dal calcio di un cavallo, corpo d'armata per corpo d'armata e anno per anno. In duecento osservazioni i morti furono $122$, in media $0{,}61$. La legge di Poisson con questa media prevede circa $109$ osservazioni senza morti, $66$ con uno, $20$ con due, $4$ con tre; i registri ne riportavano $109$, $65$, $22$ e $3$, più una con quattro. Nessuna causa speciale spiegava gli anni peggiori: molte occasioni, un rischio minimo in ciascuna, e il caso produce da solo gli addensamenti. Lo stesso confronto si usa oggi per capire se un gruppo di malattie o di guasti richiede davvero una spiegazione.
:::

## Le dimostrazioni {#dimostrazione}

**La linearità.** Sommiamo sugli esiti $\omega$, ciascuno con il suo peso: $E(X+Y)=\sum_\omega\big(X(\omega)+Y(\omega)\big)P(\omega)$. La somma si divide in due, senza che serva alcuna ipotesi su $X$ e $Y$. $\square$

**Le due forme della varianza.** Con $m=E(X)$, $E\big((X-m)^2\big)=E(X^2)-2m\,E(X)+m^2=E(X^2)-m^2$. $\square$

**La binomiale.** $X=B_1+\dots+B_n$, dove $B_i$ vale $1$ se la prova $i$ riesce e $0$ altrimenti. Ogni $B_i$ ha media $p$ e varianza $p-p^2=p(1-p)$, perché $B_i^2=B_i$. Le medie si sommano sempre, le varianze perché le prove sono indipendenti. $\square$

**La geometrica.** Dopo la prima prova o si è finito, con probabilità $p$, o si ricomincia da capo con una prova in più. Quindi $m=1+(1-p)\,m$, da cui $m=\tfrac1p$. $\square$

**Da binomiale a Poisson.** Con $p=\tfrac\lambda n$ e $k$ fisso, $\binom nk\tfrac{\lambda^k}{n^k}\left(1-\tfrac\lambda n\right)^{n-k}$. Per $n$ grande $\binom nk\tfrac1{n^k}\to\tfrac1{k!}$, $\left(1-\tfrac\lambda n\right)^n\to e^{-\lambda}$, e $\left(1-\tfrac\lambda n\right)^{-k}\to 1$. Il limite è $e^{-\lambda}\tfrac{\lambda^k}{k!}$. $\square$

## Esempi svolti {#esempi}

::: esempio Legge binomiale per venti sensori
Venti sensori indipendenti, ciascuno guasto con probabilità $0{,}05$. Quanto è probabile che se ne guasti al massimo uno?

**La legge.** Binomiale con $n=20$, $p=0{,}05$; la media è $1$.

**Il conto.** $0{,}95^{20}+20\cdot 0{,}05\cdot 0{,}95^{19}\approx 0{,}358+0{,}377=0{,}736$.

**Con Poisson.** $e^{-1}(1+1)\approx 0{,}736$: con eventi rari le due leggi danno quasi la stessa risposta.
:::

::: esempio Legge geometrica per i tentativi
Ogni tentativo riesce con probabilità $0{,}2$. Quanti ne servono in media, e quanto è probabile che cinque non bastino?

**La media.** $\tfrac1{0{,}2}=5$.

**Oltre cinque.** Cinque insuccessi di fila: $0{,}8^5\approx 0{,}328$.

**La dispersione.** $\sigma=\sqrt{\tfrac{0{,}8}{0{,}04}}=\sqrt{20}\approx 4{,}5$, quasi quanto la media: attese molto lunghe sono normali.
:::

::: esempio Media e deviazione di una somma di dadi
Si sommano i punteggi di dieci dadi. Media e deviazione standard del totale?

**Un dado.** Media $3{,}5$; varianza $\tfrac{91}{6}-3{,}5^2=\tfrac{35}{12}\approx 2{,}92$.

**Dieci dadi.** Media $35$; varianza $\tfrac{350}{12}\approx 29{,}2$; $\sigma\approx 5{,}4$.

**Il confronto.** Lanciando un solo dado e moltiplicando per dieci la media è ancora $35$, e la deviazione è $10\cdot 1{,}71=17{,}1$: manca la compensazione.
:::

::: esempio Cambio di scala nella legge di Poisson
Le chiamate sono in media tre al minuto. Quanto è probabile che mezzo minuto passi in silenzio? Quante chiamate arrivano in un'ora, e con quale incertezza?

**Mezzo minuto.** La media è proporzionale al tempo: $\lambda=1{,}5$, e $P(0)=e^{-1{,}5}\approx 0{,}223$. Capita più di una volta su cinque.

**Un'ora.** $\lambda=180$, con deviazione standard $\sqrt{180}\approx 13{,}4$.

**Il confronto.** In un minuto l'oscillazione è di $1{,}7$ su $3$, più della metà; in un'ora è di $13$ su $180$, circa il sette per cento. Il lavoro di un'ora si pianifica, quello di un minuto si subisce. Per questo i servizi con molti clienti sono più regolari di quelli con pochi, anche a parità di carico per addetto.

**L'ipotesi.** La media deve restare la stessa per tutta l'ora. Se all'ora di pranzo le chiamate raddoppiano, si usano due leggi di Poisson, una per periodo, e si sommano le medie.
:::

## Gli errori tipici {#errori}

::: errore Somma delle deviazioni standard
Con variabili indipendenti si sommano le varianze. Due errori di $3$ e di $4$ danno un errore di $5$, come i cateti e l'ipotenusa.
:::

::: errore Legge binomiale per prove dipendenti
Estraendo cinque carte dallo stesso mazzo la probabilità cambia a ogni estrazione. La binomiale vale se si rimette la carta o se il mazzo è molto più grande del numero di estrazioni.
:::

::: errore Memoria attribuita alla legge geometrica
La geometrica è priva di memoria: dopo dieci insuccessi l'attesa media residua è ancora $\tfrac1p$. Il passato conta soltanto se fa cambiare idea su $p$.
:::

## Esercizi {#esercizi}

::: esercizio Trasformazione lineare di media e deviazione [base]
Una temperatura in gradi Celsius ha media $20$ e deviazione standard $5$. Quanto valgono media e deviazione in gradi Fahrenheit, $F=1{,}8\,C+32$?
>>> soluzione
**La media.** $36+32=68$.
---
**La deviazione.** $1{,}8\cdot 5=9$: il termine $32$ sposta tutto insieme e lascia uguali gli scarti.
:::

::: esercizio Errori di stampa e legge di Poisson [base]
Un libro ha in media due errori per pagina, distribuiti secondo Poisson. Quanto è probabile una pagina senza errori? E una con almeno quattro?
>>> soluzione
**Nessuno.** $e^{-2}\approx 0{,}135$.
---
**Almeno quattro.** $1-e^{-2}\left(1+2+2+\tfrac43\right)=1-0{,}1353\cdot 6{,}333\approx 0{,}143$.
:::

::: esercizio Assenza di memoria della legge geometrica [medio]
Dimostra che per la geometrica $P(X>m+n\mid X>m)=P(X>n)$.
>>> soluzione
**La coda.** $X>n$ significa $n$ insuccessi iniziali: $P(X>n)=(1-p)^n$.
---
**Il quoziente.** $\dfrac{P(X>m+n)}{P(X>m)}=\dfrac{(1-p)^{m+n}}{(1-p)^m}=(1-p)^n$.
:::

::: esercizio Risposte casuali a un questionario [medio]
Un quiz ha dieci domande con quattro alternative. Rispondendo a caso, quanto è probabile indovinarne almeno cinque? Quante se ne indovinano in media?
>>> soluzione
**La legge.** Binomiale con $n=10$ e $p=\tfrac14$: in media $2{,}5$.
---
**Il contrario.** $P(X\le 4)\approx 0{,}056+0{,}188+0{,}282+0{,}250+0{,}146=0{,}922$.
---
**La risposta.** Circa $0{,}078$: succede a otto persone su cento.
:::

::: esercizio Somma di variabili di Poisson [avanzato]
$X$ e $Y$ sono indipendenti, di Poisson con medie $\lambda$ e $\mu$. Dimostra che $X+Y$ è di Poisson con media $\lambda+\mu$.
>>> soluzione
**I casi.** $P(X+Y=n)=\sum_{k=0}^{n}P(X=k)\,P(Y=n-k)=e^{-\lambda-\mu}\sum_{k=0}^{n}\dfrac{\lambda^k\mu^{n-k}}{k!\,(n-k)!}$.
---
**Il binomio.** Moltiplicando e dividendo per $n!$ la somma diventa $\tfrac1{n!}\sum_k\binom nk\lambda^k\mu^{n-k}=\tfrac{(\lambda+\mu)^n}{n!}$.
---
**La lettura.** Le chiamate di due linee telefoniche, messe insieme, seguono ancora la stessa legge. Per questo si può passare da un minuto a un'ora moltiplicando la media per sessanta.
:::

## Hai capito? {#domande}

::: domanda Scelta della legge
Si controllano le lampadine una dopo l'altra finché se ne trova una difettosa. Quante se ne controllano?
( ) Binomiale. | La binomiale conta i successi in un numero di prove fissato prima.
(x) Geometrica. | È il numero di prove fino al primo evento.
( ) Poisson. | Poisson conta gli eventi in un intervallo, senza un numero massimo.
:::

::: domanda Deviazione di una somma indipendente
$X$ e $Y$ sono indipendenti, entrambe con deviazione standard $2$. La deviazione di $X-Y$ è:
( ) $0$. | Le medie si sottraggono; gli errori delle due variabili restano entrambi.
( ) $4$. | È la somma delle deviazioni; vanno sommate le varianze.
(x) $2\sqrt2$. | $\operatorname{Var}(X-Y)=4+(-1)^2\cdot 4=8$.
:::

::: domanda Varianza maggiore della media
In cento minuti le chiamate hanno media $4$ e varianza $12$. Che cosa suggerisce il confronto con Poisson?
(x) Gli arrivi sono a gruppi, oppure la media cambia da un minuto all'altro. | In una legge di Poisson la varianza è uguale alla media; qui è tripla.
( ) Gli arrivi sono troppo regolari. | Una regolarità eccessiva darebbe una varianza più piccola della media.
( ) Niente: la varianza può essere qualunque. | Per una legge di Poisson è determinata dalla media.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Le medie si sommano sempre; le varianze quando c'è indipendenza.
- La deviazione standard di una somma di $n$ termini indipendenti cresce come $\sqrt n$.
- Binomiale: successi in $n$ prove. Geometrica: prove fino al primo successo. Poisson: arrivi in un intervallo.
- Molte occasioni rare portano alla legge di Poisson, con varianza uguale alla media.
:::

**Prima di questa lezione**: [Variabili aleatorie e valore atteso](unit:variabili-discrete-1).

**Dopo questa lezione**: [Scelta del modello probabilistico](unit:variabili-discrete-3).

**Per approfondire**: S. Ross, *Calcolo delle probabilità*, il capitolo sulle variabili discrete; J. K. Blitzstein e J. Hwang, *Introduction to Probability*, i capitoli 3 e 4.
