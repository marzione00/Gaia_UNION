---
unit: equazioni-differenziali-4
titolo: Oscillazioni, epidemie, circuiti
sottotitolo: Le stesse equazioni sotto un ponte, in una radio e in una città che si ammala
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Risonanza di un ponte
Nel 1831 una compagnia di soldati attraversò marciando il ponte sospeso di Broughton, vicino a Manchester. Il ponte cominciò a ondeggiare al ritmo dei passi, i soldati si divertirono ad assecondarlo, e il ponte cedette. Da allora le truppe attraversano i ponti fuori passo. Ogni spinta era troppo debole per fare danni. Come può una forza piccola, ripetuta, distruggere ciò che una forza grande e ferma non scalfisce?
:::

La risposta è un'equazione che abbiamo già risolto, con una forza periodica a destra. La stessa equazione governa il circuito che sintonizza una radio e la sospensione di un'automobile. Accanto a lei metteremo un sistema di tre equazioni che descrive un'epidemia, dove nessuna formula esiste e il calcolo a passi mostra che cosa rende un contagio inarrestabile e che cosa lo spegne.

## L'idea in parole {#idea}

::: idea Il ritmo conta più della forza
Un oscillatore ha una frequenza sua. Spinte allo stesso ritmo arrivano sempre nel momento giusto e l'energia si accumula; a un altro ritmo una spinta su due frena. L'ampiezza smette di crescere quando l'attrito dissipa, a ogni giro, tanta energia quanta ne entra.
:::

L'altalena lo mostra. Un bambino di tre anni, spingendo al momento giusto, fa oscillare un adulto fino in alto. Un adulto che spinge a caso ottiene poco. È lo stesso setaccio incontrato con le serie di Fourier: di una forza qualunque l'oscillatore ascolta la componente vicina alla sua frequenza e ignora quasi tutto il resto.

Anche un'epidemia ha un numero che decide tutto. Se ogni malato ne contagia in media più di uno, il contagio cresce da solo; se ne contagia meno di uno, si spegne da solo. Il cambiamento di comportamento è netto, come quello fra oscillare e rientrare.

L'analogia dell'altalena ha due limiti.

- Un'altalena ampia rallenta: il suo periodo cresce con l'ampiezza e la risonanza si sfasa da sola. Nell'equazione lineare questo freno manca.
- Chi spinge un'altalena la guarda. Un ponte e i soldati possono influenzarsi a vicenda, e allora la forza dipende dal moto: serve un modello più ricco.

## L'esperimento guidato {#esperimento}

::: previsione Smorzamento e ampiezza di risonanza
Si spinge un oscillatore esattamente alla sua frequenza. Se lo smorzamento diventa dieci volte più piccolo, l'ampiezza a regime:
( ) resta uguale, perché la spinta è la stessa
( ) aumenta del $10\%$
(x) diventa dieci volte più grande
>>> esito
In risonanza l'ampiezza è $\tfrac F{2\gamma\omega}$: soltanto l'attrito la limita. Con $\gamma=0{,}1$ la risposta è $5$ volte quella di una spinta ferma, con $\gamma=0{,}01$ è $50$ volte. Serve però più tempo per arrivarci, circa $\tfrac1\gamma$.
:::

::: laboratorio pendenze
{"vista":"oscillatore","omega":1,"gamma":0.1,"forza":1,"frequenza":0.5,"x0":0,"t":80,"scelte":[{"nome":"ω = 1","omega":1,"gamma":0.1,"forza":1,"frequenza":0.5,"x0":0,"t":80},{"nome":"ω = 1, γ = 0","omega":1,"gamma":0,"forza":1,"frequenza":0.9,"x0":0,"t":80}]}
---
Porta la frequenza della spinta da $0{,}5$ a $2$ e segna l'ampiezza a regime: dove sta il picco? Che cosa resta oltre $2$? Poi scegli il caso senza smorzamento e avvicinati lentamente a $1$: compaiono dei gonfiori periodici. Che cosa succede alla loro durata?
:::

Sotto la risonanza l'oscillatore segue la spinta, sopra si muove appena: è il principio delle sospensioni, che isolano dalle vibrazioni rapide. Senza attrito, le due frequenze vicine si sommano e si annullano a turno; sono i **battimenti**, che chi accorda una chitarra ascolta per sapere quando due corde coincidono. A $\Omega=\omega$ la durata del gonfiore diventa infinita, e l'ampiezza cresce senza fine.

## Il formalismo {#formalismo}

::: legge Risposta di un oscillatore forzato
Per $x''+2\gamma x'+\omega^2x=F\cos\Omega t$, passato il transitorio che cala come $e^{-\gamma t}$, il moto è $A\cos(\Omega t-\varphi)$ con

$$A=\frac F{\sqrt{(\omega^2-\Omega^2)^2+4\gamma^2\Omega^2}}.$$
:::

La frequenza della risposta è quella della spinta, sempre. L'oscillatore decide quanto rispondere e con quale ritardo. In un circuito con induttanza $L$, resistenza $R$ e capacità $C$ la carica obbedisce alla stessa equazione, con $\omega=\tfrac1{\sqrt{LC}}$ e $2\gamma=\tfrac RL$: girare la manopola della radio cambia $C$ e porta la risonanza sulla stazione scelta.

::: definizione Modello SIR
Una popolazione si divide in frazioni: $S$ chi può ammalarsi, $I$ chi è contagioso, $R$ chi è guarito e immune. Con contagio $\beta$ e guarigione $g$:

$$S'=-\beta SI,\qquad I'=\beta SI-gI,\qquad R'=gI.$$

Il **numero di riproduzione** è $R_0=\tfrac\beta g$: quante persone contagia un malato in una popolazione tutta suscettibile.
:::

::: lettura Una soglia che ferma la crescita
{"w":412,"h":246,"items":[{"t":"line","p":[30.5,208,408.5,208],"c":"muted","w":1.4},{"t":"line","p":[34.0,213.3,34.0,8.6],"c":"muted","w":1.4},{"t":"line","p":[34.0,148.7,167.0,148.7],"c":"accent","w":1.8,"dash":true,"parte":"p"},{"t":"line","p":[167.0,208,167.0,148.7],"c":"accent","w":1.8,"dash":true,"parte":"p"},{"t":"poly","pts":[[34.0,30.2],[37.5,30.2],[41.0,30.3],[44.5,30.4],[48.0,30.5],[51.5,30.6],[55.0,30.8],[58.5,31.0],[62.0,31.2],[65.5,31.5],[69.0,31.9],[72.5,32.3],[76.0,32.8],[79.5,33.4],[83.0,34.2],[86.5,35.1],[90.0,36.2],[93.5,37.5],[97.0,39.1],[100.5,41.0],[104.0,43.2],[107.5,45.8],[111.0,48.9],[114.5,52.4],[118.0,56.5],[121.5,61.1],[125.0,66.2],[128.5,71.9],[132.0,78.2],[135.5,84.8],[139.0,91.9],[142.5,99.1],[146.0,106.5],[149.5,113.9],[153.0,121.1],[156.5,128.1],[160.0,134.7],[163.5,140.9],[167.0,146.7],[170.5,152.0],[174.0,156.8],[177.5,161.1],[181.0,165.0],[184.5,168.5],[188.0,171.6],[191.5,174.3],[195.0,176.8],[198.5,178.9],[202.0,180.8],[205.5,182.5],[209.0,184.0],[212.5,185.4],[216.0,186.6],[219.5,187.6],[223.0,188.6],[226.5,189.4],[230.0,190.2],[233.5,190.8],[237.0,191.4],[240.5,192.0],[244.0,192.5],[247.5,192.9],[251.0,193.3],[254.5,193.7],[258.0,194.0],[261.5,194.3],[265.0,194.6],[268.5,194.8],[272.0,195.0],[275.5,195.2],[279.0,195.4],[282.5,195.6],[286.0,195.7],[289.5,195.9],[293.0,196.0],[296.5,196.1],[300.0,196.2],[303.5,196.3],[307.0,196.4],[310.5,196.5],[314.0,196.6],[317.5,196.6],[321.0,196.7],[324.5,196.8],[328.0,196.8],[331.5,196.9],[335.0,196.9],[338.5,196.9],[342.0,197.0],[345.5,197.0],[349.0,197.1],[352.5,197.1],[356.0,197.1],[359.5,197.1],[363.0,197.2],[366.5,197.2],[370.0,197.2],[373.5,197.2],[377.0,197.2],[380.5,197.2],[384.0,197.3],[387.5,197.3],[391.0,197.3],[394.5,197.3],[398.0,197.3],[401.5,197.3]],"c":"force2","w":3,"parte":"s"},{"t":"poly","pts":[[34.0,208.0],[37.5,208.0],[41.0,208.0],[44.5,207.9],[48.0,207.9],[51.5,207.8],[55.0,207.8],[58.5,207.7],[62.0,207.6],[65.5,207.6],[69.0,207.4],[72.5,207.3],[76.0,207.1],[79.5,206.9],[83.0,206.6],[86.5,206.3],[90.0,206.0],[93.5,205.5],[97.0,205.0],[100.5,204.3],[104.0,203.5],[107.5,202.5],[111.0,201.4],[114.5,200.1],[118.0,198.5],[121.5,196.7],[125.0,194.6],[128.5,192.1],[132.0,189.3],[135.5,186.2],[139.0,182.7],[142.5,178.9],[146.0,174.7],[149.5,170.3],[153.0,165.5],[156.5,160.6],[160.0,155.4],[163.5,150.1],[167.0,144.8],[170.5,139.5],[174.0,134.1],[177.5,128.9],[181.0,123.7],[184.5,118.7],[188.0,113.9],[191.5,109.3],[195.0,104.8],[198.5,100.5],[202.0,96.5],[205.5,92.7],[209.0,89.1],[212.5,85.7],[216.0,82.4],[219.5,79.4],[223.0,76.6],[226.5,74.0],[230.0,71.5],[233.5,69.3],[237.0,67.1],[240.5,65.1],[244.0,63.3],[247.5,61.6],[251.0,60.0],[254.5,58.5],[258.0,57.1],[261.5,55.9],[265.0,54.7],[268.5,53.6],[272.0,52.6],[275.5,51.7],[279.0,50.8],[282.5,50.0],[286.0,49.3],[289.5,48.6],[293.0,48.0],[296.5,47.4],[300.0,46.9],[303.5,46.4],[307.0,45.9],[310.5,45.5],[314.0,45.1],[317.5,44.8],[321.0,44.5],[324.5,44.2],[328.0,43.9],[331.5,43.6],[335.0,43.4],[338.5,43.2],[342.0,43.0],[345.5,42.8],[349.0,42.6],[352.5,42.4],[356.0,42.3],[359.5,42.2],[363.0,42.0],[366.5,41.9],[370.0,41.8],[373.5,41.7],[377.0,41.6],[380.5,41.5],[384.0,41.5],[387.5,41.4],[391.0,41.3],[394.5,41.3],[398.0,41.2],[401.5,41.2]],"c":"force3","w":3,"parte":"r"},{"t":"poly","pts":[[34.0,207.8],[37.5,207.8],[41.0,207.7],[44.5,207.7],[48.0,207.6],[51.5,207.5],[55.0,207.4],[58.5,207.3],[62.0,207.1],[65.5,206.9],[69.0,206.7],[72.5,206.4],[76.0,206.1],[79.5,205.7],[83.0,205.2],[86.5,204.6],[90.0,203.8],[93.5,203.0],[97.0,202.0],[100.5,200.8],[104.0,199.3],[107.5,197.7],[111.0,195.7],[114.5,193.5],[118.0,191.0],[121.5,188.3],[125.0,185.2],[128.5,181.9],[132.0,178.5],[135.5,175.0],[139.0,171.4],[142.5,168.0],[146.0,164.8],[149.5,161.9],[153.0,159.4],[156.5,157.4],[160.0,155.9],[163.5,154.9],[167.0,154.5],[170.5,154.6],[174.0,155.1],[177.5,156.0],[181.0,157.2],[184.5,158.8],[188.0,160.5],[191.5,162.4],[195.0,164.4],[198.5,166.5],[202.0,168.7],[205.5,170.8],[209.0,172.9],[212.5,175.0],[216.0,177.0],[219.5,178.9],[223.0,180.8],[226.5,182.6],[230.0,184.3],[233.5,185.9],[237.0,187.4],[240.5,188.9],[244.0,190.2],[247.5,191.5],[251.0,192.7],[254.5,193.8],[258.0,194.8],[261.5,195.8],[265.0,196.7],[268.5,197.6],[272.0,198.3],[275.5,199.1],[279.0,199.7],[282.5,200.4],[286.0,201.0],[289.5,201.5],[293.0,202.0],[296.5,202.5],[300.0,202.9],[303.5,203.3],[307.0,203.6],[310.5,204.0],[314.0,204.3],[317.5,204.6],[321.0,204.8],[324.5,205.1],[328.0,205.3],[331.5,205.5],[335.0,205.7],[338.5,205.9],[342.0,206.1],[345.5,206.2],[349.0,206.4],[352.5,206.5],[356.0,206.6],[359.5,206.7],[363.0,206.8],[366.5,206.9],[370.0,207.0],[373.5,207.1],[377.0,207.1],[380.5,207.2],[384.0,207.3],[387.5,207.3],[391.0,207.4],[394.5,207.4],[398.0,207.5],[401.5,207.5]],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[167.0,154.5,5.5],"c":"accent","parte":"p"},{"t":"text","p":[85.0,55.8],"s":"S","size":18,"c":"force2","i":true,"parte":"s"},{"t":"text","p":[264.0,174.4],"s":"I","size":18,"c":"force","i":true,"parte":"i"},{"t":"text","p":[286.0,34.9],"s":"R","size":18,"c":"force3","i":true,"parte":"r"},{"t":"text","p":[60.0,140.7],"s":"1/R₀","size":15,"c":"accent","parte":"p"},{"t":"text","p":[373.5,230],"s":"giorni","size":14.5,"c":"muted"},{"t":"text","p":[167.0,230],"s":"picco","size":14.5,"c":"accent","parte":"p"}]}
---
$$I'=g\,I\,(R_0\,\parte{s}{S}-1)\qquad\parte{p}{S=\frac1{R_0}}\qquad\parte{i}{I}\qquad\parte{r}{R}$$

[s] $S$ : i suscettibili calano per tutta l'epidemia
[i] $I$ : i contagiosi crescono finché $S$ è sopra la soglia
[p] $S=\tfrac1{R_0}$ : la soglia: in quell'istante $I$ tocca il massimo
[r] $R$ : chi è passato per la malattia: si ferma prima di tutti
:::

Tutto si legge nella seconda equazione. $I$ cresce se $R_0S>1$. All'inizio $S\approx1$, quindi serve $R_0>1$ perché l'epidemia parta. Quando $S$ scende sotto $\tfrac1{R_0}$ il contagio cala, anche se nessuno interviene. Se una frazione $1-\tfrac1{R_0}$ della popolazione è già immune, l'epidemia si spegne sul nascere: è l'**immunità di gruppo**, che per $R_0=3$ chiede due terzi, per il morbillo, con $R_0$ attorno a $15$, oltre il $93\%$.

| $R_0$ | Picco dei contagiosi | Chi si ammala in tutto |
|---|---|---|
| $1{,}5$ | $6\%$ | $58\%$ |
| $2$ | $15\%$ | $80\%$ |
| $3$ | $30\%$ | $94\%$ |

Questi numeri descrivono il modello, che suppone una popolazione rimescolata, senza cambi di comportamento. Una città vera ha famiglie, scuole, prudenza: il modello serve a capire il meccanismo e a confrontare interventi, e per prevedere servono dati e versioni più ricche.

::: approfondimento Crollo del ponte di Tacoma
Il 7 novembre 1940 il ponte di Tacoma, nello stato di Washington, si torse per più di un'ora sotto un vento costante di circa $65$ chilometri all'ora e crollò. Molti libri lo citano come esempio di risonanza forzata, con il vento nel ruolo dei soldati. Le analisi successive raccontano una storia diversa: il vento era costante, privo di un ritmo proprio, ed era il ponte stesso, torcendosi, a modificare il flusso d'aria e a ricavarne energia. Nell'equazione è come se lo smorzamento $\gamma$ diventasse negativo oltre una certa velocità del vento: la soluzione contiene $e^{|\gamma|t}$ e cresce da sola. Si chiama instabilità aeroelastica, e da allora i ponti si provano in galleria del vento. Due equazioni simili possono avere cause e rimedi differenti.
:::

## Le dimostrazioni {#dimostrazione}

**L'ampiezza a regime.** Conviene passare ai numeri complessi: $F\cos\Omega t$ è la parte reale di $Fe^{i\Omega t}$. Si prova $x=ze^{i\Omega t}$: ogni derivata moltiplica per $i\Omega$, e resta $z(-\Omega^2+2i\gamma\Omega+\omega^2)=F$. Il modulo di $z$ è l'ampiezza:

$$|z|=\frac F{|(\omega^2-\Omega^2)+2i\gamma\Omega|}=\frac F{\sqrt{(\omega^2-\Omega^2)^2+4\gamma^2\Omega^2}}.\qquad\square$$

**Quanti si ammalano.** Dividendo la prima equazione per la terza si ha $\tfrac{dS}{dR}=-R_0S$, quindi $S=S(0)\,e^{-R_0R}$, partendo da $R=0$. Alla fine $I=0$ e $S=1-R$: con $S(0)\approx1$ il totale $r$ dei malati soddisfa $1-r=e^{-R_0r}$. Per $R_0>1$ la soluzione è compresa fra $0$ e $1$, estremi esclusi: qualcuno resta sempre fuori. $\square$

## Esempi svolti {#esempi}

::: esempio Sospensione su una strada sconnessa
Ogni ruota di un'automobile porta $400$ kg su una molla da $40\,000$ N/m. La strada ha una gobba ogni $5$ metri. A quale velocità il viaggio è peggiore?

**La frequenza propria.** $\omega=\sqrt{\tfrac km}=\sqrt{100}=10$ rad/s, cioè $1{,}6$ oscillazioni al secondo.

**La risonanza.** Le gobbe arrivano $\tfrac v5$ volte al secondo: $v=5\cdot1{,}59=8$ m/s, circa $29$ km/h.

**Il rimedio.** Gli ammortizzatori alzano $\gamma$ e abbassano il picco. Superata la velocità critica le ruote seguono le gobbe e la carrozzeria quasi le ignora. Sulle piste dei deserti chi guida sa che conviene andare più forte.
:::

::: esempio Soglia di copertura vaccinale
Una malattia ha $R_0=3$, e i malati restano contagiosi in media $10$ giorni. Che cosa cambia vaccinando metà della popolazione?

**I parametri.** $g=0{,}1$ al giorno, $\beta=0{,}3$ al giorno.

**Il nuovo inizio.** $S(0)=0{,}5$: ogni malato contagia all'inizio $3\cdot0{,}5=1{,}5$ persone. L'epidemia parte ancora, più lenta.

**I numeri.** Il calcolo a passi dà un picco del $3\%$ invece del $30\%$, e in tutto il $29\%$ di malati invece del $94\%$: anche chi è senza vaccino ne ha tratto vantaggio. Sopra i due terzi di vaccinati il contagio si spegne subito.
:::

Il programma risolve il modello con Runge e Kutta e riproduce questi confronti.

```python Tre versioni della stessa epidemia
g, h = 0.1, 0.1

def derivate(S, I, R0):
    contagi = R0 * g * S * I
    return -contagi, contagi - g * I

def epidemia(R0, vaccinati=0.0):
    I, giorno, picco, quando = 0.001, 0.0, 0.0, 0.0
    S = inizio = 1 - I - vaccinati
    while I > 1e-6:
        a, b = derivate(S, I, R0)
        c, d = derivate(S + h / 2 * a, I + h / 2 * b, R0)
        e, f = derivate(S + h / 2 * c, I + h / 2 * d, R0)
        p, q = derivate(S + h * e, I + h * f, R0)
        S += h / 6 * (a + 2 * c + 2 * e + p)
        I += h / 6 * (b + 2 * d + 2 * f + q)
        giorno += h
        if I > picco:
            picco, quando = I, giorno
    return picco, quando, inizio - S

for R0, v in ((3, 0), (1.5, 0), (3, 0.5), (3, 0.7)):
    picco, quando, totale = epidemia(R0, v)
    print(f"R0 = {R0:3}, vaccinati {v:4.0%}: picco {picco:5.1%} "
          f"al giorno {quando:3.0f}, in tutto {totale:5.1%}")
>>> uscita
R0 =   3, vaccinati   0%: picco 30.1% al giorno  38, in tutto 94.0%
R0 = 1.5, vaccinati   0%: picco  6.4% al giorno 114, in tutto 58.3%
R0 =   3, vaccinati  50%: picco  3.2% al giorno 100, in tutto 29.2%
R0 =   3, vaccinati  70%: picco  0.1% al giorno   0, in tutto  0.8%
```

Dimezzare i contatti e vaccinare metà delle persone rallentano il contagio allo stesso modo; il secondo protegge in modo stabile, e le persone che si ammalano sono la metà.

## Gli errori tipici {#errori}

::: errore Frequenza forzante e frequenza propria
A regime l'oscillatore vibra con la frequenza della spinta. La sua frequenza propria si sente soltanto nel transitorio iniziale, che poi si spegne.
:::

::: errore Estrapolazione della crescita esponenziale
All'inizio di un'epidemia $I$ cresce come $e^{(\beta-g)t}$. Estrapolando si supera in poche settimane il numero degli abitanti. La crescita rallenta appena $S$ comincia a calare.
:::

::: errore Picco scambiato per fine dell'epidemia
Al picco $S=\tfrac1{R_0}$ e i contagiosi sono al massimo: da lì calano, e intanto continuano a contagiare. Con $R_0=3$ al picco si è ammalato circa il $67\%$, alla fine il $94\%$.
:::

## Esercizi {#esercizi}

::: esercizio Sintonia di un circuito LC [base]
Un circuito ha $L=0{,}1\ \mu$H. Quale capacità lo mette in risonanza a $100$ MHz?
>>> soluzione
**La formula.** $\omega=2\pi f=\tfrac1{\sqrt{LC}}$, quindi $C=\tfrac1{(2\pi f)^2L}$.
---
**Il numero.** $\tfrac1{(6{,}28\cdot10^8)^2\cdot10^{-7}}=2{,}5\cdot10^{-11}$ F, cioè $25$ picofarad.
:::

::: esercizio Ampiezza vicino alla risonanza [base]
Con $\omega=1$, $\gamma=0{,}05$ e $F=1$ calcola l'ampiezza per $\Omega=0{,}5$, $1$ e $2$.
>>> soluzione
**Sotto la risonanza.** $\tfrac1{\sqrt{0{,}75^2+0{,}05^2}}=1{,}33$.
---
**In risonanza.** $\tfrac1{2\cdot0{,}05}=10$.
---
**Sopra.** $\tfrac1{\sqrt{9+0{,}04}}=0{,}33$: l'oscillatore si muove un terzo di quanto farebbe con una spinta ferma.
:::

::: esercizio Immunità di gruppo con un vaccino imperfetto [medio]
Una malattia si diffonde con $R_0=5$ e un vaccino efficace nel $90\%$ dei casi. Quale parte della popolazione va vaccinata perché il contagio non parta?
>>> soluzione
**Gli immuni necessari.** $1-\tfrac15=80\%$.
---
**I vaccinati.** $0{,}9\,v=0{,}8$, quindi $v=89\%$. Con un vaccino efficace al $75\%$ servirebbe più del $100\%$: da solo sarebbe insufficiente.
:::

::: esercizio Battimenti [medio]
Senza attrito, $x''+\omega^2x=F\cos\Omega t$ con $x(0)=x'(0)=0$ e $\Omega\neq\omega$. Trova $x(t)$ e scrivila come prodotto di due seni.
>>> soluzione
**La soluzione.** Particolare $\tfrac F{\omega^2-\Omega^2}\cos\Omega t$; con le condizioni, $x=\tfrac F{\omega^2-\Omega^2}(\cos\Omega t-\cos\omega t)$.
---
**Il prodotto.** $x=\tfrac{2F}{\omega^2-\Omega^2}\sin\tfrac{(\omega-\Omega)t}2\,\sin\tfrac{(\omega+\Omega)t}2$.
---
**La lettura.** Il secondo seno è l'oscillazione rapida, il primo un involucro lento, di durata $\tfrac{2\pi}{|\omega-\Omega|}$. Per $\Omega\to\omega$ il prodotto tende a $\tfrac{Ft}{2\omega}\sin\omega t$: la crescita lineare della risonanza.
:::

::: esercizio Modello di Lotka e Volterra [avanzato]
$x'=x-0{,}1xy$, $y'=0{,}075xy-1{,}5y$ descrivono lepri e linci. Trova l'equilibrio e linearizza vicino a esso. Che moto prevedi?
>>> soluzione
**L'equilibrio.** $1-0{,}1y=0$ e $0{,}075x-1{,}5=0$: $y=10$, $x=20$.
---
**Gli scarti.** Con $x=20+u$, $y=10+w$ e trascurando i prodotti: $u'=-2w$, $w'=0{,}75u$.
---
**Il moto.** $u''=-1{,}5u$: un'oscillazione con periodo $\tfrac{2\pi}{\sqrt{1{,}5}}=5{,}1$. Le linci seguono le lepri con un quarto di periodo di ritardo, e nessuna delle due specie si stabilizza.
:::

## Hai capito? {#domande}

::: domanda Riduzione delle vibrazioni
Un macchinario vibra molto perché lavora alla frequenza propria del pavimento. Quale intervento è inutile?
( ) Cambiare la velocità di rotazione. | Allontana la spinta dalla risonanza, e aiuta.
( ) Aggiungere ammortizzatori. | Alza $\gamma$, che in risonanza è l'unico limite all'ampiezza.
(x) Aspettare che il transitorio finisca. | Il transitorio passa, e ciò che resta è proprio l'oscillazione ampia.
:::

::: domanda Suscettibili al picco dell'epidemia
In un modello SIR con $R_0=4$, quale frazione è ancora suscettibile nel giorno in cui i contagiosi sono al massimo?
(x) Un quarto. | $I'=0$ quando $R_0S=1$.
( ) Metà. | Varrebbe per $R_0=2$.
( ) Quasi zero. | Così basso $S$ arriva, semmai, alla fine.
:::

::: domanda Analogia fra circuito e oscillatore
In un circuito RLC quale grandezza ha il ruolo dell'attrito?
( ) L'induttanza. | Si oppone alle variazioni di corrente, come una massa alle variazioni di velocità.
( ) La capacità. | Accumula energia e la restituisce, come una molla.
(x) La resistenza. | Trasforma l'energia in calore, e $2\gamma=\tfrac RL$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un oscillatore risponde molto alle frequenze vicine alla sua; l'attrito fissa l'altezza del picco.
- Ponti, circuiti e sospensioni obbediscono alla stessa equazione, con nomi diversi per le costanti.
- Un'epidemia parte se $R_0S>1$ e si ferma prima di avere raggiunto tutti.
- Un modello spiega e confronta; per prevedere servono dati e un'idea dei suoi limiti.
:::

**Prima di questa lezione**: [Metodi risolutivi](unit:equazioni-differenziali-3).

**Dopo questa lezione**: [Derivate parziali e gradiente](unit:funzioni-di-piu-variabili-1). Per i sistemi lineari di equazioni: [Sistemi dinamici e matrici stocastiche](unit:autovalori-4).

**Per approfondire**: S. H. Strogatz, *Nonlinear Dynamics and Chaos*, i capitoli 5 e 6; K. Y. Billah e R. H. Scanlan, *Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks*, 1991.
