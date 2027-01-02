---
unit: apprendimento-per-rinforzo-3
titolo: Q-learning e SARSA
sottotitolo: Imparare le mosse giuste senza conoscere le regole
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Apprendimento senza modello dell'ambiente
Nella lezione precedente il robot conosceva la mappa, la probabilità di scivolare, i premi. Adesso ignora tutto. Preme un tasto e vede che cosa succede. Può arrivare alle stesse frecce, camminando e basta? E mentre impara, quanto gli costano gli errori?
:::

È la situazione normale di chi impara a camminare, ad andare in bicicletta, a trattare con un cliente. Le regole del mondo esistono, e nessuno le consegna scritte.

## L'idea in parole {#idea}

::: idea L'ora di arrivo che si corregge per strada
Esci dal lavoro e pensi: «sarò a casa fra trenta minuti». Arrivi in autostrada dopo dieci minuti, la trovi piena, e pensi: «da qui ne servono altri trentacinque». Non serve arrivare a casa per sapere che la prima previsione era sbagliata: bastano i dieci minuti passati più la previsione **nuova**. Domani, uscendo, dirai qualcosa di più vicino a quarantacinque.
:::

Ogni passo corregge la stima del posto lasciato usando quella del posto raggiunto. È l'equazione di Bellman, con un esito vissuto al posto della media su tutti gli esiti.

L'analogia ha due limiti.

- La tua seconda previsione è già buona, perché conosci la strada. All'inizio l'agente corregge ipotesi a caso con altre ipotesi a caso, e solo le notizie dall'arrivo mettono ordine.
- Tu osservi il traffico e basta. L'agente sceglie anche la strada, e deve provarne di nuove.

## L'esperimento guidato {#esperimento}

Un agente deve andare da un angolo all'altro. Fra i due c'è un precipizio: chi ci cade perde $100$ punti e ricomincia dalla partenza. Ogni passo costa $1$, e una mossa su dieci è a caso.

::: previsione Q-learning e SARSA vicino a un pericolo
Due agenti usano regole quasi uguali. Il primo corregge le stime pensando alla mossa **migliore** del posto raggiunto, il secondo a quella che **farà davvero**, caso compreso. Chi raccoglie di più mentre impara?
( ) Il primo, che mira al meglio.
(x) Il secondo, che tiene conto dei propri passi falsi.
( ) Uguale: le due regole imparano la stessa strada.
>>> esito
Il primo impara la strada più corta, $13$ passi sull'orlo, e ogni tanto una mossa a caso lo fa precipitare: circa $-47$ a partita, in media. Il secondo impara a tenersi al largo, $17$ passi, e perde circa $22$.
:::

::: laboratorio agenti
{"vista":"tentativi","scelte":[{"nome":"la mossa migliore","regola":"migliore","partite":100},{"nome":"la mossa fatta","regola":"fatta","partite":100}]}
---
Confronta le due strade dopo $500$ partite. Poi porta a zero le mosse a caso: che cosa cambia nelle strade, e nel raccolto?
:::

Senza mosse a caso i due agenti imparano la stessa strada corta. La differenza nasce dal modo di trattare la propria imprevedibilità.

## Il formalismo {#formalismo}

**Che cosa si impara.** Senza regole scritte il valore di uno stato non basta a scegliere, perché non si sa dove porta ogni mossa. Si tiene allora un numero per ogni coppia: $Q(s,a)$, quanto ci si aspetta facendo $a$ in $s$ e giocando bene dopo. Per scegliere basta guardare la riga di $s$ e prendere il massimo.

::: legge Regola di aggiornamento
Dopo aver fatto $a$ in $s$, ricevuto $r$ e raggiunto $s'$,

$$Q(s,a)\leftarrow Q(s,a)+\alpha\,\big(\underbrace{r+\gamma\max_{a'}Q(s',a')}_{\text{ciò che si è trovato}}-Q(s,a)\big).$$

La parentesi è la sorpresa. Se è zero in media, la stima è giusta.
:::

Questa regola si chiama **Q-learning**. L'altra, chiamata **SARSA** dalle iniziali di stato, azione, premio, stato, azione in inglese, usa la mossa che verrà fatta davvero:

$$Q(s,a)\leftarrow Q(s,a)+\alpha\,\big(r+\gamma\,Q(s',a')-Q(s,a)\big).$$

::: lettura Due strade per lo stesso traguardo
{"w":424,"h":196,"items":[{"t":"rect","p":[20,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[52,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[84,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[116,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[148,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[180,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[212,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[244,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[276,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[308,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[340,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[372,36,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[20,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[52,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[84,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[116,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[148,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[180,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[212,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[244,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[276,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[308,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[340,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[372,68,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[20,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[52,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[84,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[116,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[148,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[180,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[212,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[244,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[276,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[308,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[340,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[372,100,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[20,132,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"rect","p":[52,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[84,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[116,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[148,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[180,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[212,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[244,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[276,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[308,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[340,132,30,30],"c":"force2","r":3,"vuoto":false,"w":1.2},{"t":"rect","p":[372,132,30,30],"c":"muted","r":3,"vuoto":true,"w":1.2},{"t":"poly","pts":[[31.0,147.0],[31.0,51.0],[383.0,51.0],[383.0,147.0]],"c":"force3","w":3.4,"parte":"f"},{"t":"arrow","p":[383.0,51.0,383.0,153.0],"c":"force3","w":3.4,"parte":"f"},{"t":"poly","pts":[[39.0,147.0],[39.0,115.0],[391.0,115.0],[391.0,147.0]],"c":"accent","w":3.4,"parte":"m"},{"t":"arrow","p":[391.0,115.0,391.0,153.0],"c":"accent","w":3.4,"parte":"m"},{"t":"text","p":[60,24],"s":"al largo: 17 passi","size":15,"c":"force3","a":"start","parte":"f"},{"t":"text","p":[236,24],"s":"sull’orlo: 13 passi","size":15,"c":"accent","a":"start","parte":"m"},{"t":"text","p":[212,184],"s":"precipizio: −100 e si riparte","size":15,"c":"force2"}]}
---
La stessa mappa, gli stessi premi, due idee di che cosa vuol dire «bene».
[m] sull'orlo : la strada migliore per chi da domani smetterà di fare mosse a caso
[f] al largo : una strada buona per chi continuerà a sbagliare una volta su dieci
:::

**Imparare guardando altri.** Il Q-learning stima la strategia migliore qualunque sia quella seguita: può imparare da partite altrui, o da vecchi registri. SARSA valuta la strategia che sta usando, esplorazione compresa.

**Da tabella a rete.** Con milioni di stati la tabella si sostituisce con una rete che riceve $s$ e dà un numero per mossa. Si addestra a ridurre il quadrato della sorpresa. Servono due accorgimenti:

- **ripescare**: si conservano le esperienze e se ne pescano a caso, perché quelle consecutive si somigliano troppo;
- **un bersaglio fermo**: il termine $\max Q(s',a')$ si calcola con una copia della rete aggiornata di rado, altrimenti si insegue una meta che scappa a ogni passo.

::: approfondimento Reti profonde e giochi Atari
Nel $2015$ una rete con questi accorgimenti imparò $49$ giochi per una vecchia console, ricevendo soltanto i punti dello schermo e il punteggio. In più della metà superò tre quarti del risultato di un giocatore professionista. In uno, dove per il primo premio bisogna scendere scale, saltare e prendere una chiave, restò a zero: le mosse a caso non arrivano mai fino al primo premio, e senza premi non c'è sorpresa da cui imparare.
:::

## Le dimostrazioni {#dimostrazione}

**Dove si ferma la correzione.** Se $Q$ resta in media immobile, allora $\mathbb E\big[r+\gamma\max_{a'}Q(s',a')\big]=Q(s,a)$ per ogni coppia: è l'equazione di Bellman scritta per le coppie, che con $\gamma<1$ ha una soluzione sola. Con SARSA la media è sulla mossa che si farà, e la soluzione è il valore della strategia seguita. $\square$

**Quando ci arriva.** Si dimostra che la tabella converge se ogni coppia viene provata infinite volte e i passi $\alpha_n$ calano in modo che $\sum\alpha_n=\infty$ e $\sum\alpha_n^2<\infty$. La prima condizione permette di arrivare ovunque da qualunque inizio, la seconda spegne il rumore. I passi $\tfrac1n$, cioè le medie, le soddisfano entrambe. Con $\alpha$ fisso si resta a tremare vicino alla soluzione. $\square$

**Il massimo di stime rumorose è troppo alto.** Se $\hat Q_1,\dots,\hat Q_K$ sono stime giuste in media, allora $\mathbb E[\max_k\hat Q_k]\ge\max_k\mathbb E[\hat Q_k]$, perché il massimo supera sempre ciascuna. Con quattro mosse ugualmente inutili e stime con deviazione $1$ il massimo vale in media circa $1{,}03$: l'agente crede di aver trovato qualcosa. Si rimedia con due tabelle: una sceglie la mossa, l'altra la valuta. $\square$

## Esempi svolti {#esempi}

::: esempio Aggiornamenti di Q-learning e SARSA
$Q(s,a)=-4$. L'agente fa $a$, paga $1$, arriva in $s'$ dove le stime sono $-3$, $-2$, $-5$, $-6$. Con $\alpha=0{,}5$ e $\gamma=1$, quanto vale la stima nuova secondo le due regole, se la mossa seguente è la terza?

**Q-learning.** Trovato $-1-2=-3$, sorpresa $+1$, stima $-3{,}5$.

**SARSA.** Trovato $-1-5=-6$, sorpresa $-2$, stima $-5$.

**La lettura.** Lo stesso passo è una buona notizia per una regola e una cattiva per l'altra, che conta anche la mossa sbagliata appena scelta.
:::

::: esempio Rischio atteso lungo il percorso breve
Sull'orlo ci sono $10$ caselle da cui un passo falso porta giù. Con una mossa a caso su dieci, fra quattro possibili, quanto è probabile cadere almeno una volta in una traversata?

**A ogni casella.** $\tfrac{0{,}1}4=0{,}025$.

**Su dieci.** $1-0{,}975^{10}\approx 22\%$.

**La lettura.** Risolvendo le equazioni, la strada corta rende $-51{,}8$ a partita e quella larga $-22{,}3$. Senza mosse a caso i due numeri diventano $-13$ e $-17$, e l'ordine si rovescia.
:::

::: esempio Propagazione di un premio
Quattro stati in fila portano a un premio di $1$. Tutte le stime partono da zero, $\alpha=0{,}5$, $\gamma=1$. Dopo quante partite la prima stima smette di essere zero? Quanto vale allora?

**Partita 1.** Cambia solo l'ultima: $0{,}5$.

**Partita 2.** La terza diventa $0{,}25$, l'ultima $0{,}75$. **Partita 3.** La seconda $0{,}125$. **Partita 4.** La prima $0{,}0625$.

**La lettura.** Con premi lontani si impara piano: ogni partita porta la notizia indietro di un passo. Rivedere le esperienze a ritroso, o correggere più passi insieme, accorcia l'attesa.
:::

```python Due regole sull'orlo
from random import Random

mosse = [(-1, 0), (0, 1), (1, 0), (0, -1)]
partenza, arrivo = (3, 0), (3, 11)

def passo(s, a):
    y = min(max(s[0] + mosse[a][0], 0), 3)
    x = min(max(s[1] + mosse[a][1], 0), 11)
    if y == 3 and 0 < x < 11:
        return partenza, -100
    return (y, x), -1

def impara(migliore, seme, partite=500, alfa=0.2, eps=0.1):
    r = Random(seme)
    Q = {(y, x): [0.0] * 4 for y in range(4) for x in range(12)}

    def scegli(s):
        if r.random() < eps:
            return r.randrange(4)
        return max(range(4), key=lambda a: (Q[s][a], r.random()))

    raccolti = []
    for _ in range(partite):
        s, totale = partenza, 0
        a = scegli(s)
        while s != arrivo:
            t, premio = passo(s, a)
            b = scegli(t)
            futuro = max(Q[t]) if migliore else Q[t][b]
            Q[s][a] += alfa * (premio + futuro - Q[s][a])
            s, a, totale = t, b, totale + premio
        raccolti.append(totale)
    s, strada = partenza, 0
    while s != arrivo and strada < 99:
        s, strada = passo(s, Q[s].index(max(Q[s])))[0], strada + 1
    return strada, sum(raccolti[-200:]) / 200

for nome, regola in (("Q-learning", True), ("SARSA", False)):
    print(nome, [impara(regola, k) for k in (1, 3, 4)])
>>> uscita
Q-learning [(13, -39.115), (13, -48.17), (13, -49.18)]
SARSA [(17, -23.26), (17, -24.36), (15, -20.785)]
```

Per ogni regola, tre prove: passi della strada imparata e raccolto medio delle ultime $200$ partite.

## Gli errori tipici {#errori}

::: errore Esplorazione mai ridotta
Le mosse a caso servono all'inizio. Chi le tiene fisse continua a cadere anche quando ha capito tutto. Di solito la dose cala con il tempo, e nell'uso vero si azzera.
:::

::: errore Apprendimento diretto in ambiente pericoloso
Nel programma si può precipitare mille volte. Un braccio robotico, una terapia, un'auto non possono. Si impara in un simulatore, con un limite alle mosse concesse, e si passa al mondo vero con cautela, perché il simulatore è sempre un po' diverso.
:::

::: errore Attribuzione errata di un premio ritardato
L'agente accredita alla mossa ciò che viene dopo. Se il premio dipende da qualcosa di nascosto, che nello stato manca, impara superstizioni: un gesto inutile che per caso ha preceduto due vittorie.
:::

## Esercizi {#esercizi}

::: esercizio Aggiornamento di un elemento della tabella [base]
Con $\alpha=0{,}1$ e $\gamma=0{,}9$, $Q(s,a)=2$. L'agente riceve $r=1$ e arriva in $s'$ dove le stime sono $3$ e $5$. Quanto vale la nuova $Q(s,a)$ con il Q-learning? E con SARSA, se la mossa seguente è la prima? E se $s'$ è finale?
>>> soluzione
**Q-learning.** $2+0{,}1(1+4{,}5-2)=2{,}35$.
---
**SARSA.** $2+0{,}1(1+2{,}7-2)=2{,}17$. **Stato finale.** $2+0{,}1(1-2)=1{,}9$.
:::

::: esercizio Differenze temporali in un tragitto [base]
La stima per il tragitto da casa al lavoro è $30$ minuti. Oggi in autostrada, dopo $10$ minuti, la stima del tempo restante è $35$. Con $\alpha=0{,}4$ e $\gamma=1$, quanto diventa la prima stima? Se ogni giorno succedesse lo stesso, a che cosa tenderebbe?
>>> soluzione
**La correzione.** $30+0{,}4(10+35-30)=36$.
---
**A lungo andare** $45$: ogni giorno la distanza si riduce del $40\%$.
:::

::: esercizio Soglia di esplorazione fra due percorsi [medio]
Semplifichiamo: la strada corta costa $13$, più $100$ per ogni caduta attesa; quella larga $17$ senza cadute. Con $10$ caselle a rischio e probabilità $\tfrac\varepsilon4$ di cadere in ognuna, per quali $\varepsilon$ conviene la corta? Perché il conto vero è ancora più severo?
>>> soluzione
**Le cadute attese.** Circa $10\cdot\tfrac\varepsilon4=2{,}5\,\varepsilon$, che costano $250\,\varepsilon$.
---
**Il confronto.** $13+250\varepsilon<17$ dà $\varepsilon<0{,}016$: meno di due mosse a caso su cento.
---
**Più severo**, perché dopo ogni caduta si riparte dall'inizio e si rischia di nuovo.
:::

::: esercizio Numero di stati di un videogioco [medio]
Una vecchia console mostra $84\times84$ punti con $4$ grigi e si guardano $4$ schermi insieme, con $18$ mosse possibili. Quante righe avrebbe la tabella, come potenza di dieci? Perché una rete può cavarsela con un milione di pesi?
>>> soluzione
**Le righe.** $4^{84\cdot84\cdot4}=4^{28\,224}$, e $28\,224\cdot\log_{10}4\approx 16\,993$: un numero con quasi diciassettemila cifre.
---
**La rete** riconosce palle, bordi, nemici, senza ricordare gli schermi uno per uno. Schermi mai visti ricevono così stime vicine a quelle di schermi che somigliano loro.
:::

::: esercizio Distorsione del massimo [avanzato]
In uno stato ci sono due mosse, entrambe di valore vero $0$. Le stime sono indipendenti e valgono $+1$ o $-1$ con probabilità $\tfrac12$. Quanto vale in media il massimo? Con due coppie di stime indipendenti, una per scegliere e una per valutare, che cosa cambia? E con $K$ mosse a che cosa tende il massimo?
>>> soluzione
**Il massimo** è $-1$ solo se entrambe lo sono: $\tfrac34\cdot1-\tfrac14\cdot1=0{,}5$.
---
**Due coppie.** La prima indica una mossa. La seconda ignora quella scelta e la valuta in media $0$, il valore giusto.
---
**Con $K$ mosse.** $1-2\cdot2^{-K}$, che tende a $1$: più mosse si confrontano, più l'illusione cresce. È lo stesso effetto dei confronti multipli in statistica.
:::

## Hai capito? {#domande}

::: domanda Vantaggio dei valori di azione
Che cosa permette di fare $Q(s,a)$ che $V(s)$ da solo non permette?
( ) Contare anche i premi lontani. | Li contano entrambi.
(x) Scegliere la mossa senza sapere dove porta. | Con $V$ bisogna conoscere le probabilità di arrivo di ogni mossa.
( ) Occupare meno memoria. | Occupa di più: un numero per ogni coppia.
:::

::: domanda Apprendimento da dati registrati
Hai le partite registrate di un giocatore mediocre, e vuoi ricavarne la strategia migliore. Quale regola è adatta?
( ) Nessuna: bisogna giocare di persona. | Giocare aiuta a provare mosse mancanti, e le partite altrui insegnano già molto.
( ) SARSA. | Stimerebbe quanto vale giocare come quel giocatore.
(x) Il Q-learning, purché nel registro ci siano anche le mosse buone. | Valuta la mossa migliore di ogni posto, chiunque abbia giocato.
:::

::: domanda Differenza fra strategia appresa e comportamento
Un agente con Q-learning ha imparato la strada più corta, e il raccolto durante l'apprendimento resta basso. Che cosa succede se si azzerano le mosse a caso?
( ) Resta basso: la strada è sbagliata. | La strada è la migliore per chi non sbaglia.
( ) Deve ricominciare a imparare. | La tabella resta quella, e cambia solo il modo di usarla.
(x) Sale subito a $-13$. | Le perdite venivano dai passi falsi sull'orlo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Senza conoscere le regole si correggono le stime con ciò che ogni passo fa trovare.
- Si stima il valore delle coppie stato e mossa: scegliere diventa guardare una riga.
- Il Q-learning mira alla strategia migliore, SARSA valuta quella seguita, errori compresi.
- Con molti stati la tabella diventa una rete, e il massimo di stime rumorose rende troppo ottimisti.
:::

**Prima di questa lezione**: [Funzione valore ed equazione di Bellman](unit:apprendimento-per-rinforzo-2).

**Dopo questa lezione**: [Gradiente della strategia e premi appresi](unit:apprendimento-per-rinforzo-4).

**Per approfondire**: R. Sutton, A. Barto, *Reinforcement Learning: An Introduction*, capitolo 6; C. Watkins, P. Dayan, «Q-learning», 1992; V. Mnih e altri, «Human-level control through deep reinforcement learning», 2015.
