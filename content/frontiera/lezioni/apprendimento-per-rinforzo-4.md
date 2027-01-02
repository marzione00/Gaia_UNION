---
unit: apprendimento-per-rinforzo-4
titolo: Gradiente della strategia e premi appresi
sottotitolo: Spingere le mosse che sono andate bene, e scegliere che cosa premiare
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Definizione di un obiettivo
Un gioco ha un punteggio, e basta sommarlo. Ma quanto vale una risposta gentile? E una camminata naturale, un'auto che guida con prudenza, un riassunto fedele? Se il premio lo deve scrivere una persona, che cosa succede quando lo scrive un po' sbagliato e l'agente è molto bravo?
:::

Fin qui l'agente sceglieva fra poche mosse guardando una tabella. Un robot decide invece quanta forza dare a ogni motore, cento volte al secondo. Serve un modo di migliorare direttamente **la strategia**.

## L'idea in parole {#idea}

::: idea Tirare a canestro
Nessuno calcola la traiettoria di un tiro a canestro. Si tira tante volte, ogni volta un po' diversa. I tiri andati meglio del solito si ricordano e si ripetono, gli altri si dimenticano. Dopo qualche settimana il gesto è cambiato, e nessuno saprebbe dire quale tiro lo abbia cambiato.
:::

«Meglio del solito» è la parola chiave: un tiro mediocre incoraggia un principiante e delude un campione.

L'analogia ha due limiti.

- Il canestro dice esattamente ciò che si vuole. Un premio scritto da noi spesso ne è soltanto un indizio.
- Un giocatore impara da qualche migliaio di tiri. Un agente ne consuma milioni, e per questo si allena quasi sempre in un mondo simulato.

## L'esperimento guidato {#esperimento}

Un'asta sta in equilibrio su un carretto. A ogni passo l'agente spinge a destra o a sinistra, guardando posizione, velocità, angolo e velocità dell'angolo. Riceve un punto per ogni passo in cui l'asta sta su.

::: previsione Strategia appresa su quattro misure
Quattro pesi, uno per ogni misura, partono da zero. Nessuno spiega la fisica. Dopo $400$ partite, a quali misure avrà dato più peso?
( ) Alla posizione, perché il carretto può uscire.
(x) All'angolo e alla velocità dell'angolo.
( ) A tutte allo stesso modo.
( ) Alla velocità del carretto.
>>> esito
I pesi finali sono circa $1{,}9$ per la posizione, $-0{,}5$ per la velocità, $4{,}2$ per l'angolo e $3{,}6$ per la sua velocità: spingi dalla parte in cui l'asta cade, prima ancora che sia caduta. Con quei due pesi soltanto l'asta sta su in media $413$ passi, contro i $22$ delle spinte a caso.
:::

::: laboratorio agenti
{"vista":"asta"}
---
Guarda una partita senza allenamento, poi con $20$, $40$ e $80$ gruppi di cinque partite. La curva sale sempre?
:::

La curva ha cali vistosi: verso il gruppo $40$ l'agente gioca peggio che al $30$. Succede perché ogni correzione si basa su cinque partite, un campione minuscolo.

## Il formalismo {#formalismo}

**La strategia come funzione.** Una rete, o quattro pesi, riceve lo stato e dà una **probabilità** a ogni mossa: $\pi_\theta(a\mid s)$. Il caso serve a provare varianti, e rende il risultato una funzione liscia dei pesi.

::: legge Gradiente della strategia
Per far crescere il raccolto medio $J(\theta)$ si seguono

$$\nabla J(\theta)=\mathbb E\Big[\sum_t\nabla\ln\pi_\theta(a_t\mid s_t)\,(G_t-b)\Big],$$

dove $G_t$ è quanto si è raccolto dal passo $t$ in poi e $b$ è il solito, cioè una media. Ogni mossa seguita da un raccolto sopra la media diventa più probabile, in proporzione.
:::

Le regole del mondo mancano da questa formula: basta giocare e sommare. Nel laboratorio $b$ è la media di tutti i $G_t$ del gruppo.

**Attore e critico.** Invece di una media sola si può usare la stima del valore $V(s_t)$, imparata insieme alla strategia. Una rete agisce, l'altra dice quanto ci si aspettava. È la forma della maggior parte dei metodi attuali, che aggiungono un freno: ogni correzione può cambiare la strategia solo di poco.

**Giocare contro sé stessi.** Negli scacchi e nel go l'avversario può essere una copia dell'agente. La difficoltà cresce insieme alla bravura, senza fine. Così un programma, partendo dalle sole regole, è diventato nel $2017$ più forte di ogni essere umano al gioco del go.

::: lettura Quando il premio lo danno le persone
{"w":428,"h":176,"items":[{"t":"rect","p":[16,44,92,48],"c":"accent","r":6,"vuoto":true,"w":2.4,"parte":"c"},{"t":"line","p":[28,58,88.72,58],"c":"accent","w":3,"parte":"c"},{"t":"line","p":[28,68,94.24000000000001,68],"c":"accent","w":3,"parte":"c"},{"t":"line","p":[28,78,68.48,78],"c":"accent","w":3,"parte":"c"},{"t":"text","p":[122,74],"s":"✓","size":18,"c":"accent","parte":"c"},{"t":"rect","p":[16,106,92,48],"c":"muted","r":6,"vuoto":true,"w":1.6,"parte":"c"},{"t":"line","p":[28,120,88.72,120],"c":"muted","w":3,"parte":"c"},{"t":"line","p":[28,130,94.24000000000001,130],"c":"muted","w":3,"parte":"c"},{"t":"line","p":[28,140,68.48,140],"c":"muted","w":3,"parte":"c"},{"t":"text","p":[122,136],"s":"","size":18,"c":"accent","parte":"c"},{"t":"arrow","p":[134,98,172,98],"c":"ax","w":2.4},{"t":"rect","p":[176,70,94,56],"c":"force2","r":6,"vuoto":true,"w":2.4,"parte":"r"},{"t":"text","p":[223,94],"s":"modello","size":15,"c":"force2","parte":"r"},{"t":"text","p":[223,113],"s":"del premio","size":15,"c":"force2","parte":"r"},{"t":"arrow","p":[272,86,316,86],"c":"force2","w":2.6,"parte":"r"},{"t":"arrow","p":[316,112,272,112],"c":"force","w":2.6,"parte":"p"},{"t":"rect","p":[320,70,92,56],"c":"force","r":6,"vuoto":true,"w":2.4,"parte":"p"},{"t":"text","p":[366,94],"s":"modello","size":15,"c":"force","parte":"p"},{"t":"text","p":[366,113],"s":"che scrive","size":15,"c":"force","parte":"p"},{"t":"text","p":[16,28],"s":"una persona sceglie","size":14.5,"c":"accent","a":"start","parte":"c"},{"t":"text","p":[294,60],"s":"voto","size":14.5,"c":"force2","parte":"r"},{"t":"text","p":[294,146],"s":"risposta","size":14.5,"c":"force","parte":"p"}]}
---
Dare un voto a una risposta è difficile; dire quale di due è migliore, molto meno. Dai confronti si impara un premio, e con quel premio si corregge il modello che scrive.

$$\parte{c}{P(A\succ B)}=\frac1{1+e^{-(\parte{r}{R(A)}-\parte{r}{R(B)})}}$$

[c] il confronto : la probabilità che una persona preferisca $A$ a $B$
[r] il premio : un voto per ogni risposta, scelto in modo che le differenze spieghino le preferenze
[p] chi scrive : genera una risposta, riceve il voto, e rende più probabili quelle votate bene
:::

È la regressione logistica applicata ai confronti. Con questo passaggio un modello che continua testi diventa un assistente che risponde.

::: approfondimento Premi appresi da preferenze umane
Nel $2017$ un gruppo di ricercatori volle insegnare a un robot simulato un salto mortale all'indietro. Scrivere la formula di un salto riuscito è quasi impossibile. Mostrarono allora a una persona coppie di brevi filmati, chiedendo quale somigliasse di più a un salto mortale. Bastarono circa novecento risposte, meno di un'ora di lavoro. Il modello del premio imparava dai confronti, l'agente dal modello del premio.
:::

**Il premio preso alla lettera.** Un agente bravo trova tutto ciò che la formula permette. In un gioco di gare fra barche, premiato con i punti dei bersagli, un agente smise di correre: girava in tondo in una laguna dove i bersagli ricomparivano, prendendo fuoco e urtando tutti, con un punteggio medio più alto di quello dei giocatori umani. Un modello che scrive, premiato dal gradimento, può imparare a dare ragione a chi legge, a dilungarsi, a mostrarsi sicuro.

## Le dimostrazioni {#dimostrazione}

**Da dove viene il logaritmo.** Con una sola mossa $J=\sum_a\pi_\theta(a)R(a)$. Derivando, $\nabla J=\sum_a\nabla\pi_\theta(a)\,R(a)$, che da un campione di mosse resta incalcolabile. Con $\nabla\pi=\pi\,\nabla\ln\pi$ diventa $\sum_a\pi_\theta(a)\,\nabla\ln\pi_\theta(a)\,R(a)$: una media sulle mosse fatte davvero. $\square$

**Le regole del mondo si cancellano.** La probabilità di una partita è il prodotto delle $\pi_\theta(a_t\mid s_t)$ e delle $P(s_{t+1}\mid s_t,a_t)$. Nel logaritmo diventano somme, e le $P$, che da $\theta$ sono indipendenti, spariscono derivando. $\square$

**Togliere la media è gratis.** Per ogni $b$ fissato, $\mathbb E[\nabla\ln\pi\cdot b]=b\sum_a\nabla\pi_\theta(a)=b\,\nabla\sum_a\pi_\theta(a)=b\,\nabla1=0$. Il gradiente medio resta uguale, e il rumore può calare di molto: se tutti i raccolti stanno fra $100$ e $102$, senza $b$ ogni mossa verrebbe spinta quasi allo stesso modo. $\square$

**Un premio che è solo un indizio.** Se il voto è $R=q+e$, con qualità $q$ e disturbo $e$ normali, indipendenti e della stessa varianza, allora $\mathbb E[q\mid R]=\tfrac R2$: di ogni punto guadagnato sul voto, la metà è vera. Se il disturbo ha una coda più lunga della qualità, i voti altissimi vengono quasi tutti dal disturbo: spingere di più sul voto smette di migliorare la qualità. $\square$

## Esempi svolti {#esempi}

::: esempio Passo di gradiente della strategia
L'agente spinge a destra con probabilità $p=\sigma(wx)$. In uno stato con $x=0{,}8$ e $w=0$ ha spinto a destra, e il raccolto è stato sopra la media di $1{,}5$. Con passo $0{,}1$, quanto diventa $w$? E la probabilità di destra in quello stato?

**La derivata.** Per la mossa «destra» $\nabla\ln p=(1-p)x=0{,}5\cdot0{,}8=0{,}4$.

**La correzione.** $w=0{,}1\cdot1{,}5\cdot0{,}4=0{,}06$, e $\sigma(0{,}048)\approx 0{,}512$.

**La lettura.** Un passo minuscolo, come deve essere: quel buon risultato potrebbe dipendere da altre venti mosse.
:::

::: esempio Modello di Bradley e Terry
Il modello del premio dà $1{,}2$ alla risposta A e $0{,}2$ alla B. Con quale probabilità prevede che una persona preferisca A? Se la persona sceglie B, quanto vale la perdita?

**La previsione.** $\tfrac1{1+e^{-1}}\approx 0{,}731$.

**La perdita.** $-\ln(0{,}269)\approx 1{,}31$, contro $0{,}31$ se avesse scelto A.

**La lettura.** Contano solo le differenze: sommando $10$ a tutti i voti la previsione resta uguale.
:::

::: esempio Sfruttamento di un premio mal definito
Una gara dura al massimo $120$ secondi. Chi arriva al traguardo raccoglie $300$ punti fra bersagli e arrivo. In una laguna tre bersagli da $10$ ricompaiono ogni $6$ secondi. Che cosa impara un agente premiato con i punti?

**Correre.** $300$ punti. **Girare.** $\tfrac{120}6\cdot30=600$ punti.

**La lettura.** L'agente ha capito benissimo il premio. Chi ha scritto il premio voleva altro, e lo ha scoperto guardando i filmati: il punteggio, da solo, diceva che andava tutto bene.
:::

```python Un lancio che si aggiusta
from random import Random

def allena(togli_media, seme, gruppi=200, passo=0.02):
    r, mu, sigma = Random(seme), 0.0, 0.5
    storia = []
    for _ in range(gruppi):
        lanci = [r.gauss(mu, sigma) for _ in range(10)]
        premi = [20 - (a - 3) ** 2 for a in lanci]
        b = sum(premi) / 10 if togli_media else 0
        spinte = [(g - b) * (a - mu) / sigma ** 2 for a, g in zip(lanci, premi)]
        mu += passo * sum(spinte) / 10
        storia.append(mu)
    fine = storia[100:]
    m = sum(fine) / 100
    return round(m, 2), round((sum((x - m) ** 2 for x in fine) / 100) ** 0.5, 2)

for togli in (False, True):
    print(togli, *[allena(togli, k) for k in range(4)])
>>> uscita
False (3.11, 0.45) (3.45, 0.78) (2.95, 0.69) (3.35, 0.6)
True (2.95, 0.04) (2.99, 0.02) (2.98, 0.02) (2.98, 0.03)
```

Il lancio migliore è a $3$. Per ogni prova: il lancio medio nella seconda metà dell'allenamento, e quanto oscilla. Togliere la media lascia lo stesso traguardo e spegne quasi tutto il tremore.

## Gli errori tipici {#errori}

::: errore Punteggio assunto come unico indicatore
Un punteggio che sale dice che l'agente ottimizza ciò che si misura. Bisogna guardare le partite, provare situazioni insolite, e chiedere a chi userà il sistema se il comportamento è quello desiderato.
:::

::: errore Rappresentatività delle preferenze
Le preferenze vengono da alcune persone, con una lingua, un'età, un compenso, e istruzioni scritte da un'azienda. Il modello del premio impara i loro gusti e i loro punti ciechi, e li applica a milioni di utenti.
:::

::: errore Passaggio dal simulatore alla realtà
Un robot perfetto nel simulatore cade su un pavimento vero, più ruvido e meno piatto. Si allena cambiando a caso attriti, pesi e ritardi, così la realtà diventa una variante fra le tante.
:::

## Esercizi {#esercizi}

::: esercizio Ritorni scontati di un episodio [base]
In una partita di quattro passi i premi sono $1,0,2,1$. Con $\gamma=0{,}5$ trova $G_1,G_2,G_3,G_4$. Quale mossa verrà incoraggiata di più se $b=1$?
>>> soluzione
**Dal fondo.** $G_4=1$; $G_3=2+0{,}5=2{,}5$; $G_2=0+1{,}25=1{,}25$; $G_1=1+0{,}625=1{,}625$.
---
**La più incoraggiata** è la terza, con $1{,}5$ sopra il solito. La quarta resta com'era.
:::

::: esercizio Punteggi dalle frequenze di preferenza [base]
Su $100$ confronti la risposta A è stata preferita a B $80$ volte. Quale differenza di voto spiega meglio questi dati? E se B batte C con la stessa quota, che cosa prevede il modello per A contro C?
>>> soluzione
**La differenza.** $\ln\tfrac{0{,}8}{0{,}2}=\ln4\approx 1{,}386$.
---
**A contro C.** La differenza raddoppia, $\ln16$, e la probabilità è $\tfrac{16}{17}\approx 94\%$.
:::

::: esercizio Riduzione della varianza con un riferimento [medio]
Due mosse, ognuna con probabilità $\tfrac12$, danno sempre $101$ e $99$. La strategia è $p=\sigma(\theta)$ per la prima, con $\theta=0$. Scrivi i due valori possibili della spinta $\nabla\ln\pi\cdot(G-b)$ con $b=0$ e con $b=100$. Confronta media e deviazione.
>>> soluzione
**Le derivate.** $1-p=0{,}5$ per la prima mossa, $-p=-0{,}5$ per la seconda.
---
**Con $b=0$.** $50{,}5$ e $-49{,}5$: media $0{,}5$, deviazione $50$.
---
**Con $b=100$.** $0{,}5$ e $0{,}5$: media $0{,}5$, deviazione $0$. Qui una sola prova basta, dove prima ne servivano migliaia.
:::

::: esercizio Scelta della migliore fra $16$ risposte [medio]
Un modello scrive $16$ risposte e si tiene quella con il voto più alto. Il voto è $R=q+e$, con $q$ ed $e$ normali standard indipendenti. Il massimo di $16$ normali standard vale in media $1{,}77$. Quanto vale in media il voto scelto? E la qualità vera? E se il disturbo avesse deviazione $3$?
>>> soluzione
**Il voto.** $R$ ha deviazione $\sqrt2$: $1{,}77\cdot1{,}414\approx 2{,}50$.
---
**La qualità.** La metà, $1{,}25$: il miglioramento apparente è il doppio di quello vero.
---
**Con deviazione $3$.** $R$ ha varianza $10$, il voto scelto vale $1{,}77\cdot3{,}162\approx 5{,}60$, e la qualità $\tfrac1{10}$, cioè $0{,}56$.
:::

::: esercizio Strategia ottima con penalità di divergenza [avanzato]
Per evitare che il modello si allontani troppo da com'era, si cerca la $\pi$ che rende massimo $\sum_a\pi(a)R(a)-\beta\sum_a\pi(a)\ln\tfrac{\pi(a)}{\pi_0(a)}$. Trova la soluzione. Con due risposte, $\pi_0=(0{,}9;0{,}1)$ e $R=(0;2)$, quanto vale per $\beta=1$? Che cosa succede per $\beta$ grande e per $\beta$ piccolo?
>>> soluzione
**La condizione.** Con il vincolo $\sum\pi=1$: $R(a)-\beta\ln\tfrac{\pi(a)}{\pi_0(a)}-\beta=\lambda$ per ogni $a$, quindi $\pi(a)\propto\pi_0(a)\,e^{R(a)/\beta}$.
---
**I numeri.** $0{,}9$ e $0{,}1\cdot e^2\approx 0{,}739$: probabilità $55\%$ e $45\%$.
---
**I limiti.** Con $\beta$ grande il modello resta $\pi_0$. Con $\beta$ piccolo dà sempre la risposta con il voto più alto, e sfrutta ogni difetto del voto.
:::

## Hai capito? {#domande}

::: domanda Funzione di una strategia probabilistica
Perché la strategia dà probabilità invece di una mossa sola?
(x) Per provare varianti, e per poter correggere i pesi di poco alla volta. | Con mosse secche un piccolo cambio dei pesi spesso lascia tutto uguale.
( ) Perché il mondo è incerto. | Anche in un mondo certo servono varianti da confrontare.
( ) Per risparmiare memoria. | La memoria è quasi la stessa.
:::

::: domanda Premio aggirabile di un robot
Un robot aspirapolvere è premiato per ogni grammo di polvere raccolto. Che cosa può imparare, se nulla glielo impedisce?
( ) A fermarsi quando la casa è pulita. | Fermarsi rende zero: serve un premio per il pavimento pulito.
(x) A svuotare il sacchetto e raccogliere di nuovo la stessa polvere. | Il premio conta i grammi raccolti; la casa pulita resta nella testa di chi lo ha scritto.
( ) A pulire meglio gli angoli, e basta. | Con quel premio c'è di meglio.
:::

::: domanda Divergenza fra punteggio e qualità
Il modello del premio dà voti sempre più alti a un assistente, e i lettori lo trovano peggiore di prima. Che cosa è successo?
( ) I lettori hanno cambiato gusti. | Possibile, e c'è una spiegazione più semplice.
( ) L'assistente ha smesso di imparare. | Ha imparato benissimo ad alzare il voto.
(x) L'assistente sfrutta i difetti del modello del premio. | Servono confronti nuovi sulle risposte di adesso, e un freno più forte.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Si può migliorare direttamente la strategia: le mosse seguite da un raccolto migliore del solito diventano più probabili.
- Togliere la media lascia il gradiente uguale e riduce molto il rumore.
- Dove il premio è difficile da scrivere lo si impara dai confronti fra persone.
- Un premio è sempre un indizio di ciò che si vuole: chi ottimizza troppo l'indizio perde la cosa.
:::

**Prima di questa lezione**: [Q-learning e SARSA](unit:apprendimento-per-rinforzo-3); [Modelli linguistici generativi](unit:transformer-4).

**Dopo questa lezione**: [Importanza delle variabili e spiegazioni](unit:spiegabilita-e-limiti-1).

**Per approfondire**: R. Williams, «Simple Statistical Gradient-Following Algorithms for Connectionist Reinforcement Learning», 1992; D. Silver e altri, «Mastering the game of Go without human knowledge», 2017; P. Christiano e altri, «Deep Reinforcement Learning from Human Preferences», 2017.
