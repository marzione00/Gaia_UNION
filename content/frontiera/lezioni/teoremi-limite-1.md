---
unit: teoremi-limite-1
titolo: Stabilità della media campionaria
sottotitolo: Perché mille persone bastano a raccontarne milioni, e perché dimezzare l'errore costa quattro volte tanto
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Margine d'errore di un sondaggio
Un sondaggio intervista mille persone e annuncia che il $52\%$ è favorevole a una proposta, con un errore di tre punti. Gli abitanti sono cinquanta milioni. Come può un campione di uno su cinquantamila dire qualcosa di serio? E da dove viene quel tre?
:::

La risposta sta in due fatti sulle medie, fra i più importanti di tutta la matematica applicata. Il primo: facendo la media di molte osservazioni indipendenti, le oscillazioni si compensano e il risultato si ferma. Il secondo: il modo in cui si ferma è sempre lo stesso, una campana, qualunque sia il fenomeno di partenza. Senza questi due fatti misurare, sondare e simulare sarebbero attività senza garanzie.

## L'idea in parole {#idea}

::: idea Gli errori si annegano a vicenda
Ogni osservazione è la verità più un errore casuale. Sommandone cento, le cento verità crescono insieme, mentre gli errori vanno in direzioni diverse e in gran parte si cancellano. Ciò che resta degli errori cresce soltanto come dieci, la radice di cento. Dividendo per cento, l'errore della media è un decimo di quello di partenza.
:::

È il brusio di una folla. Una voce sola è chiarissima; mille persone che parlano d'altro producono un suono uniforme, senza parole. Se mille persone pronunciano la stessa nota, quella si sente sopra tutto.

L'analogia ha due limiti.

- La folla si compensa se ognuno parla per conto suo. Se uno grida e gli altri ripetono, le voci si sommano e il brusio diventa un coro: errori comuni a tutti restano intatti nella media.
- Una voce potentissima può coprire mille altre. Se le singole osservazioni possono essere smisurate, la media resta in balia della più grande.

## L'esperimento guidato {#esperimento}

::: previsione Numerosità per dimezzare l'errore
Con mille intervistati l'errore è di circa tre punti. Quante persone servono per scendere a un punto e mezzo?
( ) $1500$.
( ) $2000$.
(x) $4000$.
( ) Dipende da quanti abitanti ha il paese.
>>> esito
L'errore diminuisce come $\tfrac1{\sqrt n}$: per dividerlo per due bisogna moltiplicare $n$ per quattro. La dimensione del paese conta pochissimo, finché il campione ne è una piccola parte.
:::

::: laboratorio campioni
{"vista":"corse","sorgente":"dado","n":100}
---
Cinque persone lanciano ognuna un dado e tengono la media aggiornata. Aumenta $n$ e guarda le cinque linee entrare nella zona chiara. Premi «Estrai di nuovo» più volte: quanto spesso una linea ne esce? Prova poi la sorgente dell'evento raro e, per ultima, quella con la coda pesante.
:::

La zona chiara è larga due deviazioni standard della media per parte, e si stringe come $\tfrac1{\sqrt n}$: con $n=100$ la deviazione è $0{,}171$, con $n=10\,000$ è $0{,}0171$. Le linee ne escono circa una volta su venti. Con la coda pesante succede altro. La media sembra fermarsi, poi un singolo valore enorme la sposta di colpo, e così per sempre: quella legge è priva di valore atteso, e la compensazione fallisce.

## Il formalismo {#formalismo}

Siano $X_1,X_2,\dots$ osservazioni indipendenti, tutte con la stessa legge, di media $\mu$ e deviazione $\sigma$. La loro media è $\bar X_n=\tfrac{X_1+\dots+X_n}n$.

::: legge Media e deviazione della media
$E(\bar X_n)=\mu$ e la deviazione standard di $\bar X_n$ è $\dfrac{\sigma}{\sqrt n}$.
:::

::: legge Enunciati dei due teoremi
**Legge dei grandi numeri**: al crescere di $n$ la probabilità che $\bar X_n$ disti da $\mu$ più di una quantità fissata, per quanto piccola, tende a zero. **Teorema del limite centrale**: se $\sigma$ è finita, per $n$ grande $\bar X_n$ è circa normale con media $\mu$ e deviazione $\tfrac{\sigma}{\sqrt n}$, qualunque sia la legge di partenza.
:::

::: lettura Il tre per cento del sondaggio
{"w":412,"h":246,"items":[{"t":"poly","pts":[[133.3,176],[133.3,158.7],[137.0,154.9],[140.6,150.7],[144.2,145.8],[147.9,140.4],[151.5,134.4],[155.1,128.0],[158.8,121.0],[162.4,113.7],[166.0,106.1],[169.7,98.4],[173.3,90.6],[176.9,83.1],[180.6,75.8],[184.2,69.1],[187.8,63.0],[191.5,57.8],[195.1,53.6],[198.7,50.5],[202.4,48.6],[206.0,48.0],[209.6,48.6],[213.3,50.5],[216.9,53.6],[220.5,57.8],[224.2,63.0],[227.8,69.1],[231.4,75.8],[235.1,83.1],[238.7,90.6],[242.3,98.4],[246.0,106.1],[249.6,113.7],[253.2,121.0],[256.9,128.0],[260.5,134.4],[264.1,140.4],[267.8,145.8],[271.4,150.7],[275.0,154.9],[278.7,158.7],[278.7,176]],"close":true,"fill":true,"c":"body"},{"t":"poly","pts":[[60.6,176.0],[64.3,175.9],[67.9,175.9],[71.5,175.9],[75.2,175.8],[78.8,175.7],[82.4,175.6],[86.1,175.4],[89.7,175.2],[93.3,175.0],[97.0,174.6],[100.6,174.1],[104.2,173.5],[107.9,172.7],[111.5,171.6],[115.2,170.4],[118.8,168.8],[122.4,166.9],[126.1,164.6],[129.7,161.9],[133.3,158.7],[137.0,154.9],[140.6,150.7],[144.2,145.8],[147.9,140.4],[151.5,134.4],[155.1,128.0],[158.8,121.0],[162.4,113.7],[166.0,106.1],[169.7,98.4],[173.3,90.6],[176.9,83.1],[180.6,75.8],[184.2,69.1],[187.8,63.0],[191.5,57.8],[195.1,53.6],[198.7,50.5],[202.4,48.6],[206.0,48.0],[209.6,48.6],[213.3,50.5],[216.9,53.6],[220.5,57.8],[224.2,63.0],[227.8,69.1],[231.4,75.8],[235.1,83.1],[238.7,90.6],[242.3,98.4],[246.0,106.1],[249.6,113.7],[253.2,121.0],[256.9,128.0],[260.5,134.4],[264.1,140.4],[267.8,145.8],[271.4,150.7],[275.0,154.9],[278.7,158.7],[282.3,161.9],[285.9,164.6],[289.6,166.9],[293.2,168.8],[296.8,170.4],[300.5,171.6],[304.1,172.7],[307.8,173.5],[311.4,174.1],[315.0,174.6],[318.7,175.0],[322.3,175.2],[325.9,175.4],[329.6,175.6],[333.2,175.7],[336.8,175.8],[340.5,175.9],[344.1,175.9],[347.7,175.9],[351.4,176.0]],"c":"ax","w":2.6},{"t":"line","p":[40,176,372,176],"c":"muted","w":1.6},{"t":"line","p":[114.0,176,114.0,182],"c":"muted","w":1.6},{"t":"text","p":[114.0,198],"s":"46%","size":13.5,"c":"muted"},{"t":"line","p":[160.0,176,160.0,182],"c":"muted","w":1.6},{"t":"text","p":[160.0,198],"s":"48%","size":13.5,"c":"muted"},{"t":"line","p":[206.0,176,206.0,182],"c":"muted","w":1.6},{"t":"text","p":[206.0,198],"s":"50%","size":13.5,"c":"muted"},{"t":"line","p":[252.0,176,252.0,182],"c":"muted","w":1.6},{"t":"text","p":[252.0,198],"s":"52%","size":13.5,"c":"muted"},{"t":"line","p":[298.0,176,298.0,182],"c":"muted","w":1.6},{"t":"text","p":[298.0,198],"s":"54%","size":13.5,"c":"muted"},{"t":"arrow","p":[206,212,278.7,212],"c":"force","w":3,"parte":"d"},{"t":"arrow","p":[206,212,133.3,212],"c":"force","w":3,"parte":"d"},{"t":"text","p":[206,234],"s":"due deviazioni per parte: 3,2 punti","size":14,"c":"force","parte":"d"},{"t":"text","p":[252.3,84],"s":"n = 1000","size":15,"c":"force3","a":"start","parte":"n"}]}
---
$$\text{errore}\approx \parte{d}{2}\cdot\frac{\parte{s}{\sqrt{p(1-p)}}}{\parte{n}{\sqrt{n}}}=2\cdot\frac{0{,}5}{\sqrt{1000}}\approx 0{,}032$$

[d] $2$ : due deviazioni standard: nella campana contengono il $95\%$ dei casi
[s] $\sqrt{p(1-p)}$ : la deviazione di una risposta sì o no; al massimo vale $0{,}5$
[n] $\sqrt n$ : la radice del numero di intervistati
:::

Ogni risposta è una variabile che vale uno per «favorevole» e zero altrimenti. La sua media è la quota $p$ che si cerca, e la media del campione è la percentuale annunciata. Il numero degli abitanti è assente dalla formula: come un cucchiaio di minestra basta ad assaggiare una tazza o un pentolone, purché si sia mescolato bene.

| Intervistati | Errore a due deviazioni |
|---|---|
| $100$ | $10$ punti |
| $400$ | $5$ punti |
| $1000$ | $3{,}2$ punti |
| $10\,000$ | $1$ punto |

Per una quota piccola, per esempio il $5\%$, la deviazione di una risposta scende a $\sqrt{0{,}05\cdot 0{,}95}\approx 0{,}22$ e l'errore assoluto è minore. In proporzione al valore cercato, però, l'errore è più grande: con mille persone un $5\%$ si conosce entro $1{,}4$ punti, cioè con un'incertezza di oltre un quarto.

::: approfondimento Fallacia del giocatore
Dopo una serie di teste molti si aspettano più croci, perché «alla fine i conti devono tornare». I conti tornano nella proporzione, e la differenza fra teste e croci cresce. Dopo cento lanci lo scarto tipico è di dieci, dopo diecimila è di cento, dopo un milione è di mille. In percentuale però quegli scarti sono il dieci, l'uno, un decimo di punto. La moneta raggiunge la metà diluendo il vantaggio iniziale in un numero sempre più grande di lanci, senza mai restituirlo. John Kerrich, prigioniero in Danimarca durante la seconda guerra mondiale, lanciò una moneta diecimila volte per passare il tempo: ottenne $5067$ teste, $67$ più della metà, uno scarto del tutto ordinario.
:::

## Le dimostrazioni {#dimostrazione}

**La deviazione della media.** Le medie si sommano: $E(\bar X_n)=\tfrac1n\cdot n\mu=\mu$. Per l'indipendenza le varianze si sommano, e il fattore $\tfrac1n$ esce al quadrato: $\operatorname{Var}(\bar X_n)=\tfrac1{n^2}\cdot n\sigma^2=\tfrac{\sigma^2}n$. La radice dà $\tfrac{\sigma}{\sqrt n}$. $\square$

**Perché serve l'indipendenza.** Se tutte le osservazioni hanno a due a due correlazione $\rho>0$, $\operatorname{Var}(\bar X_n)=\tfrac{\sigma^2}n+\tfrac{n-1}n\rho\sigma^2$. Il secondo termine resta circa $\rho\sigma^2$ per qualunque $n$: la parte comune dell'errore sopravvive alla media. $\square$

## Esempi svolti {#esempi}

::: esempio Esito incerto di un sondaggio
Su $1000$ persone $520$ sono favorevoli. Si può dire che la maggioranza del paese lo è?

**La deviazione.** Se il paese fosse esattamente diviso, la quota avrebbe deviazione $\tfrac{0{,}5}{\sqrt{1000}}\approx 0{,}0158$.

**La distanza.** $\tfrac{0{,}52-0{,}50}{0{,}0158}\approx 1{,}26$ deviazioni.

**La lettura.** In un paese diviso a metà un risultato di almeno $520$ capita circa una volta su dieci. È un indizio, ancora debole. Con $4000$ persone e la stessa percentuale la distanza sarebbe di $2{,}5$ deviazioni.
:::

::: esempio Precisione della media di cento pesate
Una bilancia ha un errore casuale di deviazione $5$ grammi. Quante pesate indipendenti servono perché la media abbia deviazione $0{,}5$? E se la bilancia fosse starata di due grammi?

**Le pesate.** $\tfrac5{\sqrt n}=0{,}5$ dà $n=100$.

**La staratura.** I due grammi sono uguali in tutte le pesate e restano nella media. Mille pesate darebbero con grande precisione un valore sbagliato.

**La distinzione.** L'errore casuale si riduce ripetendo, quello sistematico confrontando con un campione noto.
:::

::: esempio Rischio del casinò e del giocatore
Alla roulette ogni euro sul rosso rende in media $-0{,}027$, con deviazione circa $1$. Confrontare cento puntate con un milione.

**Cento.** Media $-2{,}7$ euro, deviazione $10$: si finisce in guadagno circa due volte su cinque.

**Un milione.** Media $-27\,000$, deviazione $1000$: ventisette deviazioni sotto zero.

**La lettura.** Lo stesso gioco è incerto per chi gioca poco e certo per chi gioca molto. Il banco gioca molto.
:::

## Gli errori tipici {#errori}

::: errore Legge dei piccoli numeri
In un ospedale con dieci nascite al giorno i giorni con almeno sette maschi sono molti di più che in uno con cento nascite e almeno settanta maschi. Le percentuali estreme vengono quasi sempre dai gruppi piccoli.
:::

::: errore Compensazione attesa dagli esiti futuri
Il caso futuro ignora quello passato. La media si ferma perché le osservazioni nuove sono tante, e le vecchie pesano sempre meno.
:::

::: errore Campione grande e selezione distorta
La formula vale se ogni persona ha la stessa probabilità di essere scelta. Un milione di risposte volontarie su un sito descrive chi frequenta quel sito e ha voglia di rispondere.
:::

## Esercizi {#esercizi}

::: esercizio Numerosità per un margine assegnato [base]
Quante persone bisogna intervistare per un errore di due punti, a due deviazioni standard, nel caso peggiore $p=\tfrac12$?
>>> soluzione
**La formula.** $2\cdot\tfrac{0{,}5}{\sqrt n}=0{,}02$.
---
**Il numero.** $\sqrt n=50$, $n=2500$.
:::

::: esercizio Media di trentasei dadi [base]
Si lanciano $36$ dadi. Media e deviazione standard del punteggio medio? In quale intervallo cade circa il $95\%$ delle volte?
>>> soluzione
**Un dado.** $\mu=3{,}5$, $\sigma\approx 1{,}71$.
---
**La media.** Deviazione $\tfrac{1{,}71}6\approx 0{,}285$.
---
**L'intervallo.** $3{,}5\pm 0{,}57$: fra $2{,}93$ e $4{,}07$.
:::

::: esercizio Variabilità e numero di nascite [medio]
Un ospedale ha $15$ nascite al giorno, un altro $45$. In quale sono più frequenti i giorni con oltre il $60\%$ di maschi? Confronta le deviazioni standard delle quote.
>>> soluzione
**Le deviazioni.** $\tfrac{0{,}5}{\sqrt{15}}\approx 0{,}129$ e $\tfrac{0{,}5}{\sqrt{45}}\approx 0{,}075$.
---
**La distanza del 60%.** $0{,}77$ deviazioni nel piccolo, $1{,}34$ nel grande.
---
**La risposta.** Nel piccolo. Il quesito, di Kahneman e Tversky, inganna la maggior parte di chi lo legge per la prima volta.
:::

::: esercizio Scarto assoluto e scarto relativo [medio]
Dopo $n$ lanci di una moneta equa sia $D$ il numero di teste meno quello di croci. Trova la deviazione standard di $D$ e di $\tfrac Dn$, e calcolale per $n=10\,000$.
>>> soluzione
**Un lancio.** Vale $+1$ o $-1$, con media $0$ e varianza $1$.
---
**La somma.** $\sigma_D=\sqrt n$, che cresce; $\sigma_{D/n}=\tfrac1{\sqrt n}$, che diminuisce.
---
**I numeri.** $100$ e $0{,}01$.
:::

::: esercizio Errori con una componente comune [avanzato]
Cento osservatori stimano una quantità. Ogni errore è la somma di una parte comune, di deviazione $1$, e di una personale, di deviazione $3$, tutte indipendenti. Quanto vale la deviazione della media? A quale valore tende con infiniti osservatori?
>>> soluzione
**La media degli errori.** La parte comune resta intera; quelle personali diventano $\tfrac{3}{\sqrt{100}}=0{,}3$.
---
**La somma.** $\sqrt{1^2+0{,}3^2}\approx 1{,}04$.
---
**Il limite.** $1$. Dopo una ventina di osservatori aggiungerne altri serve a poco.
---
**Il rimedio.** Conviene cercare osservatori che sbaglino per ragioni diverse: la diversità vale più del numero.
:::

## Hai capito? {#domande}

::: domanda Indipendenza dalla dimensione della popolazione
Lo stesso sondaggio su $1000$ persone si fa in un paese di un milione di abitanti e in uno di cento milioni. L'errore:
( ) È cento volte più grande nel secondo. | La popolazione è assente dalla formula: conta il numero degli intervistati.
(x) È praticamente lo stesso. | Il campione è una parte piccolissima in entrambi i casi.
( ) È dieci volte più grande nel secondo. | La radice riguarda la grandezza del campione.
:::

::: domanda Deviazione standard con nove volte i dati
Si raccolgono nove volte più misure indipendenti. La deviazione della media:
( ) Si divide per nove. | Così accadrebbe se gli errori si annullassero perfettamente.
( ) Resta uguale. | Resta uguale la deviazione della singola misura.
(x) Si divide per tre. | $\tfrac{\sigma}{\sqrt{9n}}=\tfrac13\cdot\tfrac{\sigma}{\sqrt n}$.
:::

::: domanda Classifiche di gruppi piccoli
Le scuole con i risultati medi più alti di una regione sono quasi tutte piccole. Anche quelle con i più bassi. La spiegazione più semplice?
(x) Nelle scuole piccole la media oscilla di più. | La deviazione della media è $\tfrac{\sigma}{\sqrt n}$: con pochi alunni gli estremi sono frequenti.
( ) Le scuole piccole insegnano meglio. | Spiegherebbe i primi posti e lascerebbe senza ragione gli ultimi.
( ) Le scuole grandi nascondono i dati. | Le loro medie sono vicine al centro perché contengono molti alunni.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La media di $n$ osservazioni indipendenti ha deviazione $\tfrac{\sigma}{\sqrt n}$.
- Si ferma attorno al valore atteso, con oscillazioni a forma di campana.
- Dimezzare l'errore costa quattro volte più dati.
- Gli errori comuni a tutte le osservazioni restano nella media.
:::

**Prima di questa lezione**: [Varianza e principali leggi discrete](unit:variabili-discrete-2).

**Dopo questa lezione**: [Legge dei grandi numeri e limite centrale](unit:teoremi-limite-2).

**Per approfondire**: D. Spiegelhalter, *L'arte della statistica*; L. Mlodinow, *La passeggiata dell'ubriaco*.
