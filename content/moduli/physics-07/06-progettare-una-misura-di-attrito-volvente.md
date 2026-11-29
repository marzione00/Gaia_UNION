---
id: m06
titolo: Progettare una misura di attrito volvente
sottotitolo: Come scegliere un metodo, stimare in anticipo l'incertezza e accorgersi di un disturbo nascosto, per misurare quanto frena una ruota sulle terrazze di travertino
tipo: progetto
livello: applica
minuti: 40
luogo: raro:travertino
concetti: attrito volvente; misura delle forze; piano inclinato e scomposizione delle forze; resistenza quadratica; condizione di equilibrio
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi [«Attrito reale: modello, soglia e limiti»](unit:physics-07#s-2-10) e [«Piano inclinato»](unit:physics-07#s-2-14); JCGM 100:2008, Evaluation of Measurement Data, Guide to the Expression of Uncertainty in Measurement; J. R. Taylor, An Introduction to Error Analysis (University Science Books, seconda edizione 1997)
c-nn: 50*g
c-fr: 0.01*50*g
c-ef: 0.5/(0.01*50*g)*100
c-th: atan(0.01)*180/pi
c-hh: 4*0.01*100
c-eh: 0.1/(4*0.01*100)*100
c-fd: 0.5*pPa*0.029/(8.314*T)*0.3*0.5^2
c-fd2: 0.5*pPa*0.029/(8.314*T)*0.3*0.1^2
c-rd: 0.5*pPa*0.029/(8.314*T)*0.3*0.5^2/(0.01*50*g)*100
---
## La domanda di Farida {#domanda}

Il porto di {{colonia}} vuole costruire una strada per i carrelli fino alle terrazze di travertino a est della costa, dove si estrae la pietra per i muri delle nuove case. Le terrazze sono gradoni di roccia calcarea depositata dalle sorgenti calde, con superfici quasi piatte e lisce, e Farida Nazari vorrebbe sapere se i carrelli possono percorrerle direttamente, senza una pavimentazione. La grandezza da misurare è il coefficiente di attrito volvente delle ruote dei carrelli sul travertino, e Farida chiede a Mei Zhou e ai suoi compagni di progettare la misura.

Il modulo segue il progetto prima della misura: la scelta del metodo, la stima dell'incertezza, la scoperta di un disturbo, la versione finale.

## Che cosa si misura {#grandezza}

Una ruota che rotola su una superficie si deforma un poco, e deforma la superficie, nel punto di contatto. Le deformazioni, che si ripetono a ogni giro, dissipano energia, e l'effetto netto è una forza che si oppone al moto. Per molte coppie di materiali questa forza è proporzionale alla forza normale,

$$ F_r = C_r\,N , $$

e il coefficiente $C_r$, il coefficiente di attrito volvente, è molto più piccolo dei coefficienti di attrito radente: circa un millesimo per una ruota d'acciaio su una rotaia, circa un centesimo per uno pneumatico gonfio su una strada liscia, qualche centesimo su un terreno sabbioso. Per i carrelli sul travertino, Farida si aspetta un valore intorno a un centesimo. Il carrello di prova ha una massa di 50 chilogrammi, e la forza normale vale circa {{nn|0}} N. Se $C_r$ vale un centesimo, la forza da misurare è di circa {{fr|1}} N.

## Primo metodo: tirare con il dinamometro {#primo}

L'idea più immediata è tirare il carrello a velocità costante con un dinamometro e leggere la forza. A velocità costante la risultante è nulla, e la trazione eguaglia la resistenza. Mei stima subito l'incertezza. Il dinamometro dell'officina ha un fondo scala di 50 N e si legge con una risoluzione di circa mezzo newton. Mezzo newton su circa {{fr|1}} N è un'incertezza relativa di circa il {{ef|0}} per cento, troppo grande per un risultato utile. Un dinamometro più sensibile esiste, ma tirare a mano a velocità davvero costante è difficile, e le oscillazioni della mano spostano l'indice più della risoluzione.

## Secondo metodo: la rampa {#secondo}

Mei propone un metodo diverso, che sostituisce la misura di una forza piccola con la misura di un angolo. Si appoggia sul travertino una tavola lunga 4 metri, ricoperta da una lastra della stessa pietra, e la si inclina di poco. Su un piano inclinato di un angolo $\theta$, la componente del peso lungo il piano vale $m g \sin\theta$, e la forza normale $m g \cos\theta$. Il carrello, spinto appena, prosegue a velocità costante quando la componente del peso eguaglia l'attrito volvente:

$$ m g \sin\theta = C_r\, m g \cos\theta \qquad\Rightarrow\qquad C_r = \tan\theta . $$

La massa e la gravità scompaiono dal risultato, e resta un angolo da misurare. Per un coefficiente di un centesimo, l'angolo vale circa {{th|2}} gradi, troppo piccolo per un goniometro. Si misura meglio come rapporto fra il dislivello delle estremità della tavola e la sua lunghezza: con quattro metri di tavola, il dislivello è di circa {{hh|0}} centimetri. Con un calibro e una livella si misura il dislivello con un'incertezza di circa un millimetro, cioè di circa il {{eh|1}} per cento. La lunghezza della tavola, misurata con un metro a nastro, contribuisce con un'incertezza trascurabile. Il secondo metodo promette un'incertezza circa quattro volte minore del primo.

## Il disturbo nascosto {#disturbo}

Nella prima prova la rampa dà un valore di $C_r$ che cambia con la velocità di spinta, e il fatto mette in allarme la squadra. Con il carrello spinto piano, il dislivello necessario per il moto uniforme è più piccolo; con il carrello spinto forte, più grande. Un attrito volvente vero, proporzionale alla forza normale, dovrebbe essere indipendente dalla velocità.

Il disturbo è l'aria. Il carrello, con una sezione efficace di circa 0,3 metri quadrati, a mezzo metro al secondo subisce nell'aria densa del pianeta una resistenza di circa {{fd|2}} N, circa il {{rd|0}} per cento della forza da misurare. La rampa misura la somma di attrito volvente e resistenza dell'aria, e la seconda, che cresce con il quadrato della velocità, falsa il risultato. Sulla Terra la stessa resistenza sarebbe di qualche centesimo di newton, e nessuno se ne accorgerebbe.

## La versione finale {#finale}

La squadra corregge il progetto in due modi. Prima di tutto rallenta: con il carrello a dieci centimetri al secondo, la resistenza dell'aria scende a circa {{fd2|3}} N, venticinque volte meno, e diventa trascurabile rispetto all'incertezza del dislivello. Per controllare la velocità, due fotocellule a un metro di distanza misurano il tempo di passaggio, e si accetta soltanto la prova in cui il tempo resta uguale, entro il 5 per cento, nei due tratti della tavola. Poi ripete la misura: dieci prove, con il carrello rimontato ogni volta, e una media.

Il risultato finale, scritto nel quaderno della stazione, ha la forma richiesta da ogni misura: un valore e la sua incertezza, con il metodo e le condizioni. Le ruote dei carrelli, sul travertino asciutto, hanno un coefficiente di attrito volvente di $0{,}012 \pm 0{,}001$, a una velocità di dieci centimetri al secondo, con pneumatici gonfiati a pressione di servizio. Il valore è vicino a quello delle strade lisce, e Farida decide che i carrelli possono percorrere le terrazze senza pavimentazione.

## Il bilancio delle incertezze {#bilancio}

Prima di scrivere il risultato, Mei compila il bilancio delle incertezze, una tabella che elenca ogni fonte d'errore e il suo contributo al coefficiente. La lettura del dislivello, con un millimetro su quattro centimetri, contribuisce per circa il 2,5 per cento. La lunghezza della tavola, misurata al millimetro su quattro metri, contribuisce per meno di un decimillesimo. La resistenza dell'aria residua, a dieci centimetri al secondo, sposta il risultato di circa l'1,5 per cento, sempre nello stesso verso, e Mei la sottrae invece di trattarla come un'incertezza. La dispersione delle dieci prove, dovuta alle piccole differenze di montaggio del carrello e alle irregolarità della lastra, vale circa il 6 per cento su una singola prova, e si riduce di circa tre volte facendo la media.

Il contributo più grande, quindi, viene dalla variabilità del carrello e della pietra, più che dagli strumenti: è un risultato frequente nelle misure sul campo, e suggerisce dove migliorare. Per ridurre ancora l'incertezza servirebbero più prove, su lastre diverse, più che un calibro migliore. Il bilancio spiega anche l'incertezza finale, un decimo del valore circa: la somma dei contributi principali, combinati come si combinano errori indipendenti, la radice della somma dei quadrati.

## Esercizi {#esercizi}

::: esercizio L'incertezza del dislivello [base]
Se la tavola fosse lunga 2 m invece di 4, con la stessa incertezza di un millimetro sul dislivello, quale sarebbe l'incertezza relativa sul coefficiente?
>>> soluzione
Il dislivello si dimezza, circa 2 cm, e l'incertezza relativa raddoppia, circa il 5 per cento.
:::

::: esercizio Separare i due effetti [medio]
Proponi un modo per misurare insieme l'attrito volvente e la resistenza dell'aria, usando la rampa a più velocità.
>>> soluzione
Si misura il dislivello di moto uniforme a diverse velocità, e si riporta il coefficiente apparente in funzione del quadrato della velocità. I punti si dispongono lungo una retta: l'intercetta dà l'attrito volvente, la pendenza il contributo della resistenza dell'aria.
:::
