---
unit: variabili-continue-4
titolo: Misure, affidabilità, code
sottotitolo: Perché l'autobus sembra sempre in ritardo e una catena si rompe prima dei suoi anelli
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Paradosso dell'ispezione
Gli autobus passano in media ogni dieci minuti, ma il traffico li sparpaglia a caso. Chi arriva alla fermata in un momento qualunque si aspetta di attendere cinque minuti. Dopo un anno di appunti scopre che la sua attesa media è di dieci. La compagnia dichiara il vero e l'utente anche. Com'è possibile?
:::

Il fenomeno si chiama paradosso dell'ispezione, e agisce ogni volta che si osserva un sistema dall'interno: le classi sembrano più affollate della media dichiarata, i treni più pieni, le code più lunghe. Questa lezione usa le leggi continue in tre campi in cui un ragionamento affrettato costa caro: durata degli apparecchi, combinazione di misure, attese.

## L'idea in parole {#idea}

::: idea Si cade più facilmente negli intervalli lunghi
Gli autobus dividono la giornata in intervalli, alcuni di due minuti, altri di venticinque. Chi arriva a caso ha più probabilità di capitare in uno lungo, semplicemente perché occupa più tempo. L'intervallo vissuto dall'utente è quindi più lungo dell'intervallo medio visto dalla compagnia.
:::

È come lanciare una freccetta su un righello diviso in pezzi disuguali: colpirà quasi sempre i pezzi grandi, anche se quelli piccoli sono molti di più.

L'analogia ha due limiti.

- La freccetta colpisce un punto e finisce lì. L'attesa conta soltanto la parte di intervallo che resta dopo l'arrivo, in media la metà.
- Se gli autobus fossero perfettamente puntuali tutti i pezzi sarebbero uguali, e l'attesa tornerebbe a cinque minuti. L'effetto nasce dalla variabilità, e si misura con la varianza.

## L'esperimento guidato {#esperimento}

::: previsione Durata media di un sistema in serie
Due componenti hanno durate esponenziali indipendenti, di media $1000$ e $1500$ ore. L'apparecchio si ferma quando si rompe il primo dei due. Quanto dura in media?
( ) $1250$ ore, la media delle due.
( ) $1000$ ore, la durata del più debole.
(x) $600$ ore.
( ) $2500$ ore.
>>> esito
I tassi di guasto si sommano: $\tfrac1{1000}+\tfrac1{1500}=\tfrac{3+2}{3000}=\tfrac1{600}$. La catena è più fragile del suo anello più debole, perché anche l'altro può cedere per primo.
:::

::: laboratorio leggi
{"legge":"esponenziale","m":10,"intervallo":[0,10],"scelte":["esponenziale","uniforme"]}
---
Ogni intervallo fra due autobus segue questa legge, con media dieci minuti. Leggi la quota di intervalli più corti di dieci minuti e quella di intervalli più lunghi di venti. Poi immagina la giornata: chi occupa la maggior parte del tempo?
:::

Gli intervalli più corti della media sono il $63\%$, quelli oltre i venti minuti soltanto il $13{,}5\%$. In ore occupate le parti si rovesciano: gli intervalli brevi coprono il $26\%$ della giornata, quelli oltre i venti minuti il $41\%$. Chi arriva a caso finisce due volte su cinque in un intervallo lunghissimo, e l'intervallo che vive dura in media venti minuti. Metà di venti è dieci: il conto dell'utente torna.

## Il formalismo {#formalismo}

::: legge Attesa media e paradosso dell'ispezione
Se gli intervalli $T$ fra due passaggi sono indipendenti con media $E(T)$, l'attesa media di chi arriva in un istante a caso è $\dfrac{E(T^2)}{2E(T)}=\dfrac{E(T)}2+\dfrac{\operatorname{Var}(T)}{2E(T)}$.
:::

Con intervalli regolari la varianza è zero e l'attesa è $5$ minuti. Con intervalli esponenziali di media $10$ la varianza è $100$, e l'attesa diventa $5+\tfrac{100}{20}=10$.

::: lettura La parte dovuta al disordine
{"w":432,"h":212,"items":[{"t":"text","p":[26,30],"s":"puntuali","size":14.5,"c":"force","a":"start","parte":"m"},{"t":"line","p":[26,50,406,50],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[26,41,26,59],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[102.0,41,102.0,59],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[178.0,41,178.0,59],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[254.0,41,254.0,59],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[330.0,41,330.0,59],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[406,41,406,59],"c":"force","w":2.4,"parte":"m"},{"t":"text","p":[26,108],"s":"a caso, stessa media","size":14.5,"c":"force3","a":"start","parte":"v"},{"t":"line","p":[26,128,406,128],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[26,119,26,137],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[45.0,119,45.0,137],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[75.4,119,75.4,137],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[261.6,119,261.6,137],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[292.0,119,292.0,137],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[406,119,406,137],"c":"force3","w":2.4,"parte":"v"},{"t":"arrow","p":[170.4,178,170.4,136],"c":"accent","w":3},{"t":"text","p":[170.4,197],"s":"chi arriva a caso cade qui","size":14.5,"c":"accent"}]}
---
$$\text{attesa}=\parte{m}{\frac{E(T)}{2}}+\parte{v}{\frac{\operatorname{Var}(T)}{2E(T)}}$$

[m] $\tfrac{E(T)}2$ : l'attesa se gli autobus fossero puntuali
[v] $\tfrac{\operatorname{Var}(T)}{2E(T)}$ : il supplemento dovuto all'irregolarità, a parità di autobus al giorno
:::

::: definizione Tasso di guasto
Per una durata $T$ con densità $f$ e ripartizione $F$, il **tasso di guasto** è $h(t)=\dfrac{f(t)}{1-F(t)}$: la probabilità per unità di tempo di cedere adesso, sapendo di essere arrivati fin qui.
:::

| Andamento di $h$ | Che cosa descrive | Che cosa conviene fare |
|---|---|---|
| decrescente | difetti di fabbricazione, che escono subito | rodaggio prima della consegna |
| costante | guasti accidentali: esponenziale | sostituire soltanto ciò che si rompe |
| crescente | usura | sostituire prima della rottura |

::: legge Sistemi in serie e in parallelo
Con durate indipendenti $T_1,\dots,T_n$: in serie $P(\min T_i>t)=\prod_iP(T_i>t)$; in parallelo $P(\max T_i\le t)=\prod_iP(T_i\le t)$. Se le durate sono esponenziali di tassi $\lambda_i$, il minimo è esponenziale di tasso $\lambda_1+\dots+\lambda_n$.
:::

Per le misure la regola è un'altra. Se una grandezza si misura con strumenti indipendenti di deviazioni $\sigma_1$ e $\sigma_2$, la stima migliore è la media pesata con pesi proporzionali a $\tfrac1{\sigma_i^2}$, e la sua varianza è $\left(\tfrac1{\sigma_1^2}+\tfrac1{\sigma_2^2}\right)^{-1}$, più piccola di entrambe.

::: approfondimento Campionamento proporzionale alla dimensione
Lo stesso meccanismo produce altre sorprese. Chi corre a velocità media in una gara con partenze sparse vede quasi soltanto persone molto più veloci e molto più lente, perché chi ha la sua velocità gli resta sempre alla stessa distanza. In una rete sociale i tuoi amici hanno in media più amici di te: una persona con molti contatti compare in molti elenchi. Una scuola con classi da dieci e da trenta alunni ha una media di venti, e intervistando gli alunni ne risultano venticinque. Prima di fidarsi di una media osservata dall'interno conviene chiedersi quanto pesa ogni caso nel campione. La risposta è spesso «in proporzione alla propria grandezza».
:::

## Le dimostrazioni {#dimostrazione}

**L'attesa.** In un tempo lungo con $n$ intervalli il tempo totale è circa $n\,E(T)$. Chi capita in un intervallo lungo $t$ aspetta in media $\tfrac t2$, e quell'intervallo raccoglie arrivi in proporzione a $t$: il suo contributo è $t\cdot\tfrac t2$. Sommando e dividendo, l'attesa media è $\dfrac{n\,E(T^2/2)}{n\,E(T)}$. Con $E(T^2)=\operatorname{Var}(T)+E(T)^2$ si ottiene la seconda forma. $\square$

**Il minimo di esponenziali.** $P(\min(T_1,T_2)>t)=e^{-\lambda_1t}e^{-\lambda_2t}=e^{-(\lambda_1+\lambda_2)t}$. $\square$

**La media pesata.** La stima $wX_1+(1-w)X_2$ ha varianza $w^2\sigma_1^2+(1-w)^2\sigma_2^2$. Derivando rispetto a $w$ e uguagliando a zero, $w=\tfrac{\sigma_2^2}{\sigma_1^2+\sigma_2^2}=\tfrac{1/\sigma_1^2}{1/\sigma_1^2+1/\sigma_2^2}$. Sostituendo, la varianza è $\tfrac{\sigma_1^2\sigma_2^2}{\sigma_1^2+\sigma_2^2}$. $\square$

## Esempi svolti {#esempi}

::: esempio Durata di due componenti in parallelo
Le due durate, di media $1000$ e $1500$ ore, sono ora in parallelo: l'apparecchio funziona finché ne resta almeno uno. Quanto dura in media?

**Il trucco.** $\min+\max=T_1+T_2$, sempre.

**La media.** $E(\max)=1000+1500-600=1900$ ore.

**Il confronto.** Il secondo pezzo aggiunge $900$ ore al primo, pur durando da solo $1500$. La ridondanza rende meno di quanto promette la somma, e molto se conta la probabilità di arrivare a una data fissata.
:::

::: esempio Combinazione di due misure
Un termometro preciso, con deviazione $0{,}3$ gradi, segna $21{,}0$; uno economico, con deviazione $0{,}6$, segna $21{,}9$. Qual è la stima migliore?

**I pesi.** $\tfrac1{0{,}09}:\tfrac1{0{,}36}=4:1$.

**La stima.** $\tfrac{4\cdot 21{,}0+21{,}9}{5}=21{,}18$.

**La precisione.** Varianza $\tfrac{0{,}09\cdot 0{,}36}{0{,}45}=0{,}072$, deviazione $\approx 0{,}27$: anche lo strumento peggiore aiuta un po'.
:::

::: esempio Attesa media con intervalli irregolari
Gli intervalli sono uniformi fra $5$ e $15$ minuti. Quanto si aspetta in media?

**Media e varianza.** $10$ e $\tfrac{10^2}{12}\approx 8{,}33$.

**L'attesa.** $5+\tfrac{8{,}33}{20}\approx 5{,}42$ minuti.

**La lettura.** Ridurre l'irregolarità accorcia le attese senza aggiungere corse. Per questo alcune linee trattengono gli autobus in anticipo.
:::

La simulazione genera duecentomila intervalli e manda un passeggero a caso per ogni due minuti e mezzo di servizio.

```python Il paradosso dell'autobus
import random
from bisect import bisect_right

def attesa(intervallo, n=200_000):
    passaggi, t = [0.0], 0.0
    for _ in range(n):
        t += intervallo()
        passaggi.append(t)
    totale, k = 0.0, int(t / 2.5)
    for _ in range(k):
        arrivo = random.random() * t
        totale += passaggi[bisect_right(passaggi, arrivo)] - arrivo
    return t / n, totale / k

random.seed(5)
for nome, f in [("puntuali", lambda: 10.0),
                ("fra 5 e 15", lambda: random.uniform(5, 15)),
                ("a caso", lambda: random.expovariate(1 / 10))]:
    medio, a = attesa(f)
    print(f"{nome:11} intervallo {medio:4.1f}   attesa {a:4.1f}")
>>> uscita
puntuali    intervallo 10.0   attesa  5.0
fra 5 e 15  intervallo 10.0   attesa  5.4
a caso      intervallo 10.0   attesa 10.0
```

Le tre linee hanno lo stesso numero di corse e lo stesso intervallo medio. Cambia soltanto il disordine.

## Gli errori tipici {#errori}

::: errore Media delle durate in un sistema in serie
In serie si sommano i tassi, e la durata media è più corta di quella del pezzo più debole. Con cento pezzi da $100\,000$ ore l'apparecchio dura in media $1000$ ore.
:::

::: errore Sostituzione preventiva senza usura
Se il tasso di guasto è costante, un pezzo vecchio vale quanto uno nuovo, e cambiarlo in anticipo spreca denaro. La prevenzione serve quando $h$ cresce.
:::

::: errore Media non pesata di misure diverse
La media semplice dei due termometri ha deviazione $\tfrac{\sqrt{0{,}09+0{,}36}}2\approx 0{,}34$: peggio del solo strumento preciso.
:::

## Esercizi {#esercizi}

::: esercizio Affidabilità di tre componenti in serie [base]
Tre componenti esponenziali hanno durate medie di $600$, $1200$ e $400$ ore. Quanto dura in media l'apparecchio in serie? Quanto è probabile che superi $200$ ore?
>>> soluzione
**Il tasso.** $\tfrac1{600}+\tfrac1{1200}+\tfrac1{400}=\tfrac{2+1+3}{1200}=\tfrac1{200}$: duecento ore.
---
**La probabilità.** $e^{-1}\approx 0{,}37$.
:::

::: esercizio Dimensione media di una classe [base]
Una scuola ha una classe da $10$ alunni e una da $30$. Qual è la dimensione media per la scuola? E quella riferita dagli alunni intervistati?
>>> soluzione
**Per la scuola.** $\tfrac{10+30}2=20$.
---
**Per gli alunni.** Dieci dicono $10$, trenta dicono $30$: $\tfrac{100+900}{40}=25$.
:::

::: esercizio Tasso di guasto crescente [medio]
Una durata ha $P(T>t)=e^{-t^2/100}$, con $t$ in anni. Trova il tasso di guasto e confronta un pezzo nuovo con uno di cinque anni nella probabilità di superare altri cinque anni.
>>> soluzione
**Il tasso.** $f(t)=\tfrac{t}{50}e^{-t^2/100}$, quindi $h(t)=\tfrac t{50}$: cresce con l'età.
---
**Il nuovo.** $e^{-25/100}\approx 0{,}78$.
---
**Il vecchio.** $\tfrac{e^{-100/100}}{e^{-25/100}}=e^{-0{,}75}\approx 0{,}47$. Qui la sostituzione preventiva ha senso.
:::

::: esercizio Probabilità del primo guasto [medio]
Due componenti esponenziali indipendenti hanno tassi $\lambda_1$ e $\lambda_2$. Quanto è probabile che il primo ceda prima del secondo? Applica il risultato a durate medie di $1000$ e $1500$ ore.
>>> soluzione
**L'integrale.** $\int_0^\infty\lambda_1e^{-\lambda_1t}\,e^{-\lambda_2t}\,dt=\tfrac{\lambda_1}{\lambda_1+\lambda_2}$: il primo cede in $t$ mentre il secondo è ancora vivo.
---
**I numeri.** $\tfrac{1/1000}{1/600}=0{,}6$.
---
**La lettura.** In quattro guasti su dieci la colpa è del pezzo «migliore».
:::

::: esercizio Confronto fra parallelo e riserva [avanzato]
Due lampade uguali, esponenziali di media $m$. Conviene accenderle insieme e tenere accesa quella che resta, oppure usarne una e accendere la seconda quando la prima si spegne? Confronta le durate medie e le varianze.
>>> soluzione
**Una dopo l'altra.** Media $2m$, varianza $2m^2$.
---
**Insieme.** Il primo guasto arriva in media dopo $\tfrac m2$; da lì, senza memoria, la superstite dura altri $m$: in tutto $\tfrac32m$.
---
**La varianza insieme.** I due tratti sono indipendenti: $\tfrac{m^2}4+m^2=\tfrac54m^2$.
---
**La scelta.** Il ricambio spento dura di più. Quello acceso conviene quando il passaggio dall'uno all'altro deve essere istantaneo, come in un server.
:::

## Hai capito? {#domande}

::: domanda Irregolarità e tempo di attesa
Due linee hanno lo stesso numero di autobus al giorno. Su una si aspetta di più. Che cosa la distingue?
(x) Intervalli più irregolari. | A parità di media l'attesa cresce con la varianza degli intervalli.
( ) Un intervallo medio più lungo. | Con lo stesso numero di corse l'intervallo medio è lo stesso.
( ) Più passeggeri. | Il numero di passeggeri lascia uguale l'attesa di ciascuno, finché gli autobus hanno posto.
:::

::: domanda Componente con tasso costante
Un componente ha tasso di guasto costante e funziona da dieci anni. Conviene sostituirlo per prudenza?
( ) Sì, perché ha superato la durata media. | La media riguarda i pezzi nuovi; per chi è privo di memoria il conto riparte da ogni istante.
(x) No, uno nuovo sarebbe ugualmente affidabile. | È la proprietà di assenza di memoria dell'esponenziale.
( ) No, perché ormai ha dimostrato di essere più robusto. | Con tasso costante l'esperienza passata è priva di effetto in tutti e due i sensi.
:::

::: domanda Precisione di una media di misure
Uno strumento ha deviazione standard $3$. Con la media di nove misure indipendenti la deviazione diventa:
( ) $\tfrac13$. | Si divide per la radice del numero di misure, e qui si è diviso per nove.
( ) $3$, perché lo strumento è lo stesso. | Gli errori indipendenti si compensano nella media.
(x) $1$. | $\tfrac{3}{\sqrt9}=1$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Chi osserva dall'interno incontra i casi in proporzione alla loro grandezza.
- L'irregolarità allunga le attese anche quando il numero di corse resta uguale.
- In serie si sommano i tassi di guasto; in parallelo si moltiplicano le probabilità di cedere.
- Le misure si combinano con pesi inversi alle varianze.
:::

**Prima di questa lezione**: [Trasformazione e generazione di variabili](unit:variabili-continue-3).

**Dopo questa lezione**: [Leggi congiunte e condizionate](unit:variabili-congiunte-1).

**Per approfondire**: A. B. Downey, *Probably Overthinking It*, sul paradosso dell'ispezione; J. R. Taylor, *Introduzione all'analisi degli errori*, sulle medie pesate.
