---
unit: apprendimento-per-rinforzo-1
titolo: Esplorazione e sfruttamento
sottotitolo: Provare, vincere, perdere, e decidere quando smettere di provare
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Esplorazione di alternative ignote
In una città nuova hai mangiato bene al primo ristorante. Domani torni lì, o ne provi un altro? Se torni sempre, forse ti perdi il migliore della città, che sta dietro l'angolo. Se provi sempre, quando mangerai finalmente bene? Hai cento sere davanti a te.
:::

Nessuno ti dà la risposta giusta, come farebbe un'etichetta. Ricevi soltanto una **conseguenza**, e solo per la scelta che hai fatto: di tutte le altre non sai nulla. È un modo di imparare diverso da quelli visti finora, e somiglia a quello degli animali.

## L'idea in parole {#idea}

::: idea Le leve nella sala buia
In una sala ci sono tre leve. Ognuna, quando la tiri, dà una moneta con una sua probabilità, scritta sul retro dove nessuno può leggerla. Hai un numero limitato di tiri. Ogni tiro fa due cose insieme: ti **paga**, forse, e ti **insegna** qualcosa su quella leva. Le due cose tirano in versi opposti. La leva che paga di più, per quanto ne sai, insegna poco; quella che insegna di più è spesso quella di cui sai poco.
:::

**Sfruttare** ciò che si sa, oppure **esplorare**: ogni agente che impara dalle conseguenze deve dosare le due cose.

L'analogia ha due limiti.

- Le leve restano uguali nel tempo. Un ristorante cambia cuoco, e allora smettere di esplorare è un errore per sempre.
- Tirare una leva lascia la sala com'era. Nella vita una scelta cambia le possibilità seguenti: è l'argomento della prossima lezione.

## L'esperimento guidato {#esperimento}

::: previsione Strategia avida su tre leve
Tre leve pagano con probabilità $0{,}3$, $0{,}5$ e $0{,}6$. Una persona prova ognuna una volta, e poi tira sempre quella con la media più alta fino a quel momento. In quante partite su cento, dopo $500$ tiri, sta ancora tirando una leva peggiore?
( ) Quasi nessuna: con $500$ tiri le medie sono precise.
( ) Circa dieci.
(x) Circa quaranta.
( ) Tutte.
>>> esito
Su mille partite, il $40\%$. Se la leva migliore comincia male, la sua media resta bassa e nessuno la tira più: il dato che la smentirebbe non arriverà mai. Le medie precise sono soltanto quelle delle leve tirate.
:::

::: laboratorio agenti
{"vista":"leve","strategia":"mano","leve":[0.35,0.6,0.5,0.2]}
---
Gioca tu con quattro leve nuove. Dopo quaranta tiri scegli la migliore, poi scopri le probabilità vere. Quanti premi hai perso per imparare?
:::

::: laboratorio agenti
{"vista":"leve","scelte":[{"nome":"ogni tanto a caso","strategia":"epsilon","giro":0},{"nome":"sempre la migliore finora","strategia":"avida","giro":0},{"nome":"chi può sorprendere","strategia":"ottimista","giro":0},{"nome":"a sorte secondo le credenze","strategia":"credenza","giro":0}]}
---
Confronta quattro strategie sulle stesse leve. Guarda soprattutto la forma delle curve: quali continuano a salire dritte, e quali si piegano?
:::

Dopo $500$ tiri, in media, la prima strategia ha perso $18{,}7$ premi, la seconda $38{,}7$, la terza $29{,}4$, l'ultima $13{,}8$.

## Il formalismo {#formalismo}

::: lettura Agente e ambiente
{"w":424,"h":216,"items":[{"t":"rect","p":[40,72,116,52],"c":"force","r":6,"vuoto":true,"w":2.6},{"t":"text","p":[98,104],"s":"agente","size":17,"c":"force"},{"t":"rect","p":[268,72,116,52],"c":"force3","r":6,"vuoto":true,"w":2.6},{"t":"text","p":[326,104],"s":"ambiente","size":16,"c":"force3"},{"t":"poly","pts":[[98,71],[98,40],[326,40]],"c":"force2","w":2.6,"parte":"a"},{"t":"arrow","p":[326,40,326,70],"c":"force2","w":2.6,"parte":"a"},{"t":"text","p":[212,30],"s":"mossa a","size":15.5,"c":"force2","parte":"a"},{"t":"poly","pts":[[300,125],[300,156],[118,156]],"c":"accent","w":2.8,"parte":"r"},{"t":"arrow","p":[118,156,118,126],"c":"accent","w":2.8,"parte":"r"},{"t":"text","p":[209,148],"s":"premio r","size":15.5,"c":"accent","parte":"r"},{"t":"poly","pts":[[352,125],[352,188],[70,188]],"c":"ax","w":2.2,"parte":"s"},{"t":"arrow","p":[70,188,70,126],"c":"ax","w":2.2,"parte":"s"},{"t":"text","p":[209,206],"s":"stato nuovo s′","size":15.5,"c":"ax","parte":"s"}]}
---
A ogni passo l'agente fa una mossa e l'ambiente risponde. L'obiettivo è la somma dei premi nel tempo.

$$\parte{s}{s_t}\;\to\;\parte{a}{a_t}\;\to\;\parte{r}{r_t},\;\parte{s}{s_{t+1}}$$

[a] mossa : l'unica cosa che l'agente decide
[r] premio : un numero, anche negativo; dice quanto è andata bene, e tace su che cosa si sarebbe dovuto fare
[s] stato : ciò che l'agente vede dell'ambiente; con le leve è sempre lo stesso
:::

**Le medie, un tiro alla volta.** Se $Q_n$ è la media dei primi $n$ premi di una leva, il premio seguente la corregge così:

$$Q_{n+1}=Q_n+\frac1{n+1}\,\big(r_{n+1}-Q_n\big).$$

Stima nuova uguale stima vecchia più un passo per la **sorpresa**. È la forma di quasi ogni regola di questo settore.

**Il rimpianto** misura quanto si è perso, in attesa, rispetto a chi avesse conosciuto dall'inizio la leva migliore, di valore $\mu^*$:

$$R_T=\sum_{t=1}^T\big(\mu^*-\mu_{a_t}\big).$$

**Quattro strategie.**

- **Sempre la migliore finora.** Semplice, e può restare bloccata per sempre.
- **Ogni tanto a caso.** Con probabilità $\varepsilon$ si sceglie a sorte, altrimenti la migliore finora.
- **Chi può sorprendere.** Si sceglie la leva con il valore **plausibile** più alto: media più un margine che cala con i tiri, $Q_a+\sqrt{\tfrac{2\ln t}{n_a}}$.
- **A sorte secondo le credenze.** Per ogni leva si tiene una distribuzione dei valori possibili, con la regola di Bayes. Si estrae un valore da ciascuna e si tira la leva che ha estratto il più alto.

::: legge Crescita del rimpianto
Con una quota fissa di mosse a caso il rimpianto cresce in proporzione al tempo. Le due strategie che guardano l'incertezza hanno un rimpianto che cresce come $\ln T$, e nessuna strategia sempre affidabile può fare molto meglio di così.
:::

Sulle prime centinaia di tiri le costanti contano più della forma: qui la strategia del margine perde più di quella a caso. Il suo vantaggio arriva con il tempo.

::: approfondimento Campionamento di Thompson e sperimentazione clinica
L'ultima strategia è la più antica: la propose William Thompson nel $1933$ pensando ai malati. In una prova con due cure si assegna di solito metà dei pazienti a ciascuna fino alla fine. Se a metà strada una cura sembra migliore, continuare a dare l'altra a metà dei malati ha un costo umano. Estraendo secondo le credenze, sempre più pazienti ricevono la cura che si sta rivelando migliore. Il metodo rimase quasi ignorato per settant'anni. Oggi si usa nelle prove cliniche adattive, e molto di più nella scelta dei titoli e delle immagini che i siti mostrano.
:::

## Le dimostrazioni {#dimostrazione}

**La media corretta.** $Q_{n+1}=\tfrac{nQ_n+r_{n+1}}{n+1}=\tfrac{(n+1)Q_n+r_{n+1}-Q_n}{n+1}$, che è la formula. Basta ricordare due numeri per leva. $\square$

**A caso una volta su dieci.** Con $K$ leve, anche quando la migliore è ormai nota, a ogni tiro si perde in media $\varepsilon\cdot\tfrac1K\sum_a(\mu^*-\mu_a)$. È una quantità fissa: il rimpianto cresce almeno come $T$ volte quel numero. $\square$

**Restare bloccati.** Con due leve, di valori $\mu_1>\mu_2>0$, la strategia della migliore finora prova ognuna una volta. Con probabilità $(1-\mu_1)\mu_2$ la prima dà zero e la seconda un premio. Da lì la media della prima è $0$, quella della seconda resta positiva per sempre, e la prima viene abbandonata. Una probabilità fissa di perdere $\mu_1-\mu_2$ a ogni tiro dà un rimpianto proporzionale a $T$. $\square$

**Da dove viene il margine.** Per premi fra $0$ e $1$ la disuguaglianza di Hoeffding dice che la media di $n$ tiri sta sotto il valore vero di più di $u$ con probabilità al massimo $e^{-2nu^2}$. Con $u=\sqrt{\tfrac{2\ln t}n}$ si ottiene $e^{-4\ln t}=t^{-4}$. Il valore vero supera quindi il limite plausibile soltanto in casi rarissimi. Se si tira una leva peggiore è perché il suo margine è ancora largo, e per restringerlo sotto la differenza $\Delta$ bastano $\tfrac{8\ln t}{\Delta^2}$ tiri. $\square$

## Esempi svolti {#esempi}

::: esempio Aggiornamento incrementale della media
Una leva ha dato in media $0{,}40$ in $9$ tiri. Il decimo dà $1$. Quanto vale la media nuova? E se si usasse un passo fisso di $0{,}1$, dopo un milione di tiri?

**La media.** $0{,}40+\tfrac1{10}(1-0{,}40)=0{,}46$.

**Il passo fisso** dà lo stesso $0{,}46$ anche dopo un milione di tiri: dimentica il passato lontano, e segue le leve che cambiano.

**La lettura.** Se il mondo è fermo conviene la media, se si muove conviene dimenticare.
:::

::: esempio Limite superiore di confidenza
Dopo $100$ tiri la leva A ha media $0{,}60$ in $80$ tiri, la leva B $0{,}45$ in $20$. Quale si tira con il margine $\sqrt{\tfrac{2\ln t}{n}}$?

**I margini.** $2\ln100=9{,}21$. Per A $\sqrt{\tfrac{9{,}21}{80}}\approx 0{,}34$, per B $\sqrt{\tfrac{9{,}21}{20}}\approx 0{,}68$.

**I limiti plausibili.** $0{,}94$ e $1{,}13$: si tira B.

**La lettura.** B ha la media più bassa e viene scelta perché se ne sa poco. Se delude ancora, il margine si stringe e non verrà più scelta tanto spesso.
:::

::: esempio Costo dell'esplorazione casuale
Con le leve $0{,}3$, $0{,}5$, $0{,}6$ e $\varepsilon=0{,}1$, quanto si perde a ogni tiro anche dopo aver capito tutto? E in $10\,000$ tiri?

**La perdita media di una mossa a caso.** $\tfrac{0{,}3+0{,}1+0}3\approx 0{,}133$.

**Per tiro.** $0{,}1\cdot0{,}133=0{,}0133$; in diecimila tiri $133$ premi.

**La lettura.** Una dose che cala nel tempo costa molto meno: si esplora da giovani.
:::

```python Tre strategie, mille tiri
from math import log, sqrt
from random import Random

leve = [0.3, 0.5, 0.6]

def gioca(scegli, seme, T=1000):
    r = Random(seme)
    n, s, perso = [0] * 3, [0] * 3, 0
    for t in range(1, T + 1):
        a = scegli(n, s, t, r)
        n[a] += 1
        s[a] += r.random() < leve[a]
        perso += max(leve) - leve[a]
    return perso

def migliore(v, r):
    return max(range(3), key=lambda a: (v[a], r.random()))

def finora(n, s, t, r):
    return migliore([s[a] / n[a] if n[a] else 9 for a in range(3)], r)

def a_caso(n, s, t, r):
    return r.randrange(3) if r.random() < 0.1 else finora(n, s, t, r)

def credenze(n, s, t, r):
    return migliore([r.betavariate(1 + s[a], 1 + n[a] - s[a]) for a in range(3)], r)

for f in (finora, a_caso, credenze):
    v = sorted(gioca(f, k) for k in range(200))
    print(f"{f.__name__:10} {sum(v) / 200:6.1f} {v[100]:6.1f} {v[190]:6.1f}")
>>> uscita
finora       57.7    1.5  299.5
a_caso       26.9   16.8   99.8
credenze     18.0   14.9   40.0
```

Per ogni strategia: rimpianto medio, mediano, e quello superato una volta su venti. La prima ha una mediana buona e una coda pessima: spesso va benissimo, e quando si blocca perde cento premi o più.

## Gli errori tipici {#errori}

::: errore Valutazione di una scelta dal singolo esito
Tirare la leva migliore può dare zero, e tirare la peggiore un premio. Con premi incerti una buona decisione può andare male: si giudica la strategia su molte partite.
:::

::: errore Stime fondate su poche prove
Una media di $0{,}2$ su cinque tiri dice pochissimo. Confrontarla con una media di $0{,}5$ su cinquecento, come se valessero uguale, è il modo in cui si resta bloccati.
:::

::: errore Sperimentazione senza consenso
Scegliere quale titolo mostrare è innocuo. Scegliere quale prezzo, quale notizia o quale cura dare a una persona per vedere che cosa succede è un esperimento su di lei: servono regole, consenso, e un limite a ciò che si può provare.
:::

## Esercizi {#esercizi}

::: esercizio Medie e scelta avida [base]
In dieci tiri hai avuto: leva A, premi $1,0,1$; leva B, premi $0,0,1,1,0$; leva C, premi $1,1$. Quali sono le medie? Quale sceglie la strategia della migliore finora? Se i valori veri sono $0{,}4$, $0{,}7$, $0{,}5$, quanto rimpianto hai accumulato?
>>> soluzione
**Le medie.** $\tfrac23$, $\tfrac25$, $1$. Si sceglie C.
---
**Il rimpianto.** $3\cdot0{,}3+5\cdot0+2\cdot0{,}2=1{,}3$: i premi ottenuti non c'entrano, contano le leve scelte.
:::

::: esercizio Probabilità di scegliere ogni leva [base]
Con quattro leve e $\varepsilon=0{,}2$, con quale probabilità si tira la leva che sembra migliore? E ognuna delle altre?
>>> soluzione
**La migliore.** $0{,}8+\tfrac{0{,}2}4=0{,}85$. **Le altre.** $0{,}05$ ciascuna.
---
**Controllo.** $0{,}85+3\cdot0{,}05=1$.
:::

::: esercizio Valore di una prova esplorativa [medio]
Conosci una leva sicura che paga $0{,}6$. Una seconda, mai provata, vale $0{,}9$ con probabilità $0{,}3$ e $0{,}2$ con probabilità $0{,}7$; un solo tiro basta a sapere quale. Con $N$ tiri a disposizione, da quale $N$ conviene provarla?
>>> soluzione
**Senza provare.** $0{,}6N$.
---
**Provando.** Il primo tiro vale $0{,}3\cdot0{,}9+0{,}7\cdot0{,}2=0{,}41$. Poi si sceglie: $(N-1)(0{,}3\cdot0{,}9+0{,}7\cdot0{,}6)=0{,}69(N-1)$.
---
**Il confronto.** $0{,}41+0{,}69(N-1)>0{,}6N$ dà $0{,}09N>0{,}28$, cioè $N\ge4$. Con poco tempo davanti si sfrutta, con molto si esplora.
:::

::: esercizio Aggiornamento di una distribuzione beta [medio]
Le credenze su una leva sono una distribuzione $\text{Beta}(1+s,1+f)$, con $s$ successi e $f$ insuccessi. Trova media e deviazione per $s=3,f=1$ e per $s=30,f=10$. Quale delle due leve estrarrà più spesso un valore sopra $0{,}8$?
>>> soluzione
**Le medie.** $\tfrac46\approx 0{,}667$ e $\tfrac{31}{42}\approx 0{,}738$.
---
**Le deviazioni.** $\sqrt{\tfrac{4\cdot2}{36\cdot7}}\approx 0{,}178$ e $\sqrt{\tfrac{31\cdot11}{42^2\cdot43}}\approx 0{,}067$.
---
**Sopra $0{,}8$.** Per la prima $0{,}8$ sta a $0{,}75$ deviazioni, per la seconda a $0{,}93$: la prima lo supera un po' più spesso, pur avendo una media più bassa. È l'incertezza che la fa provare.
:::

::: esercizio Strategia di esplorazione e poi sfruttamento [avanzato]
Due leve hanno valori che differiscono di $\Delta$. Provi ognuna $m$ volte, poi tiri sempre quella con la media più alta fino a $T$. Usando che si sceglie la sbagliata con probabilità al massimo $e^{-m\Delta^2}$, scrivi un limite per il rimpianto e trova l'$m$ che lo rende minimo. Che cosa serve sapere in anticipo?
>>> soluzione
**Il limite.** $R\le m\Delta+T\Delta\,e^{-m\Delta^2}$: il prezzo di provare più quello di sbagliare.
---
**Il minimo.** Derivando in $m$: $\Delta-T\Delta^3e^{-m\Delta^2}=0$, quindi $m=\tfrac{\ln(T\Delta^2)}{\Delta^2}$ e $R\approx\tfrac{\ln(T\Delta^2)+1}\Delta$.
---
**In anticipo** servono $T$ e $\Delta$, che di solito sono ignoti: è il difetto di questo piano. Le strategie basate sull'incertezza ottengono lo stesso logaritmo senza saperli.
:::

## Hai capito? {#domande}

::: domanda Informazione parziale del premio
In che cosa una conseguenza dà meno informazione di un'etichetta?
(x) Riguarda solo la mossa fatta. | Un'etichetta dice qual era la risposta giusta; un premio dice quanto è valsa quella data.
( ) Arriva in ritardo. | Con le leve arriva subito, e il problema resta.
( ) È sempre rumorosa. | Può essere esatta; anche le etichette possono essere sbagliate.
:::

::: domanda Orizzonte temporale ed esplorazione
Come cambia la quantità di esplorazione conveniente se il numero dei tiri raddoppia?
( ) Raddoppia. | Dopo un po' si sa abbastanza, e continuare allo stesso ritmo è uno spreco.
(x) Cresce, molto meno del doppio. | Le strategie buone esplorano in proporzione al logaritmo del tempo.
( ) Resta uguale. | Una scoperta si può sfruttare più a lungo, e vale di più.
:::

::: domanda Abbandono prematuro di un'alternativa
Una leva è stata tirata due volte senza premi, e da allora mai più. La sua media è zero. Che cosa ne sai?
(x) Poco: valori medi sono ancora del tutto possibili. | Le credenze dopo due insuccessi hanno media $\tfrac14$ e sono molto larghe.
( ) Nulla. | Un valore altissimo è diventato meno credibile.
( ) Che non paga. | Con valore $0{,}5$ due insuccessi capitano una volta su quattro.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Chi impara dalle conseguenze conosce soltanto l'esito delle mosse che ha fatto.
- Sfruttare ed esplorare si contendono ogni tiro; chi smette troppo presto può restare bloccato per sempre.
- Il rimpianto misura il prezzo pagato per imparare.
- Le strategie migliori provano ciò che è ancora incerto, sempre più di rado.
:::

**Prima di questa lezione**: [Algoritmi golosi](unit:progettazione-di-algoritmi-1).

**Dopo questa lezione**: [Funzione valore ed equazione di Bellman](unit:apprendimento-per-rinforzo-2).

**Per approfondire**: R. Sutton, A. Barto, *Reinforcement Learning: An Introduction*, capitoli 1 e 2; T. Lattimore, C. Szepesvári, *Bandit Algorithms*; P. Auer, N. Cesa-Bianchi, P. Fischer, «Finite-time Analysis of the Multiarmed Bandit Problem», 2002.
