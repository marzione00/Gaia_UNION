---
unit: piattaforme-fisiche-1
titolo: Temperatura e preparazione dello stato
sottotitolo: Che cosa serve perché un pezzo di materia faccia da qubit, a cominciare dal freddo
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Temperatura di lavoro di due tecnologie
Un processore a circuiti superconduttori lavora a venti millesimi di grado sopra lo zero assoluto, dentro un frigorifero alto come una persona. In un altro laboratorio singoli atomi carichi fanno gli stessi calcoli sopra un tavolo, in un apparecchio a temperatura ambiente. Perché uno ha bisogno del freddo e l'altro no?
:::

Finora un qubit era due vettori, $\ket0$ e $\ket1$. In questa stazione diventa un oggetto. Molte cose in natura hanno due stati, e quasi nessuna va bene. Prima di guardare le macchine vere conviene fare l'elenco di ciò che si chiede, e cominciare dalla prima voce: saper dire «adesso è $\ket0$».

## L'idea in parole {#idea}

::: idea Una scala in un terremoto
Un sasso sta sul primo gradino di una scala. Se il terreno trema appena, resta dov'è. Se le scosse sono alte quanto un gradino, dopo un poco il sasso può trovarsi sopra o sotto, e chi arriva più tardi non sa dirlo. Conta il confronto fra il gradino e la scossa.
:::

Il gradino è l'energia $hf$ che separa i due livelli, la scossa è l'energia del calore $kT$. Per una frequenza di $5$ gigahertz le due sono uguali a $240$ millikelvin. Un frigorifero di casa è mille volte più caldo.

L'analogia ha due limiti.

- La scossa arriva al sasso soltanto se la scala poggia a terra. Un atomo sospeso nel vuoto è quasi isolato: il calore della stanza lo attraversa senza fermarsi, e il gradino piccolo smette di essere un problema.
- Un sasso in alto o in basso si vede. Uno sguardo a un qubit lo misura, e a volte è proprio il modo di rimetterlo a posto.

## L'esperimento guidato {#esperimento}

Nel laboratorio a sinistra ci sono i due livelli, il calore disegnato alla stessa scala del salto e dieci copie del qubit. A destra la quota che si trova in $\ket1$ da sola, al variare della temperatura.

::: previsione Limite di alta temperatura
Si scalda sempre di più un sistema a due livelli. A che cosa tende la quota di qubit in $\ket1$?
( ) Al $100\%$: il calore spinge tutti in alto.
(x) Al $50\%$.
( ) A zero.
( ) Cresce senza limite.
>>> esito
Il calore spinge in su chi è in basso e fa cadere chi è in alto, quasi alla pari. Per superare il $50\%$ scaldare è inutile: bisogna spingere con un impulso, o usare un terzo livello.
:::

::: laboratorio macchine
{"vista":"freddo","frequenza":5,"temperatura":20,"scelte":[{"nome":"circuito superconduttore","frequenza":5,"temperatura":20},{"nome":"spin in un campo di un tesla","frequenza":28,"temperatura":100},{"nome":"ione di bario","frequenza":8,"temperatura":300000},{"nome":"luce per fibra ottica","frequenza":193000,"temperatura":300000}]}
---
Per il circuito superconduttore, a quale temperatura un qubit su cento parte sbagliato? Poi scegli lo ione: quale quota ha in $\ket1$ a temperatura ambiente? E la luce? Quale dei quattro sistemi ha bisogno di un frigorifero, e quale di un'altra idea?
:::

Un qubit su cento a circa $52$ millikelvin. Lo ione è a metà e metà: il freddo non lo aiuterebbe, e lo si prepara con un laser. La luce ha gradini così alti che la stanza è già fredda.

## Il formalismo {#formalismo}

::: legge Occupazione termica di due livelli
Un sistema a due livelli separati da $hf$, in equilibrio alla temperatura $T$, si trova in $\ket1$ con probabilità

$$p=\frac1{1+e^{hf/kT}}.$$
:::

Conta soltanto il rapporto $\tfrac{hf}{kT}$. In unità comode vale $48\cdot\tfrac{f}{T}$, con $f$ in gigahertz e $T$ in millikelvin. A $12$ corrispondono sei qubit sbagliati su un milione, a $4{,}6$ uno su cento, a zero la metà. Lo stato del qubit è la [miscela](unit:matrici-densita-e-canali-1) con $z=1-2p$.

::: lettura Il salto e il calore
{"w":428,"h":194,"items":[{"t":"line","p":[24,44,128,44],"c":"ax","w":3},{"t":"line","p":[24,136,128,136],"c":"ax","w":3},{"t":"text","p":[12,49],"s":"1","size":14,"c":"muted"},{"t":"text","p":[12,141],"s":"0","size":14,"c":"muted"},{"t":"arrow","p":[76,122,76,49],"c":"force","w":2.4,"parte":"s"},{"t":"text","p":[96,94],"s":"hf","size":16,"c":"force","i":true,"parte":"s"},{"t":"rect","p":[150,126,34,10],"c":"accent","r":3,"parte":"k"},{"t":"text","p":[167,156],"s":"kT","size":15,"c":"accent","i":true,"parte":"k"},{"t":"circle","p":[31,129,4],"c":"force2"},{"t":"circle","p":[41,129,4],"c":"force2"},{"t":"circle","p":[51,129,4],"c":"force2"},{"t":"circle","p":[61,129,4],"c":"force2"},{"t":"circle","p":[71,129,4],"c":"force2"},{"t":"circle","p":[81,129,4],"c":"force2"},{"t":"circle","p":[91,129,4],"c":"force2"},{"t":"circle","p":[101,129,4],"c":"force2"},{"t":"circle","p":[111,129,4],"c":"force2"},{"t":"circle","p":[121,129,4],"c":"force2"},{"t":"text","p":[102,182],"s":"freddo: tutti in 0","size":14.5,"c":"ax"},{"t":"line","p":[240,44,344,44],"c":"ax","w":3},{"t":"line","p":[240,136,344,136],"c":"ax","w":3},{"t":"text","p":[228,49],"s":"1","size":14,"c":"muted"},{"t":"text","p":[228,141],"s":"0","size":14,"c":"muted"},{"t":"arrow","p":[292,122,292,49],"c":"force","w":2.4,"parte":"s"},{"t":"text","p":[312,94],"s":"hf","size":16,"c":"force","i":true,"parte":"s"},{"t":"rect","p":[366,40,34,96],"c":"accent","r":3,"parte":"k"},{"t":"text","p":[383,156],"s":"kT","size":15,"c":"accent","i":true,"parte":"k"},{"t":"circle","p":[247,129,4],"c":"force2"},{"t":"circle","p":[257,129,4],"c":"force2"},{"t":"circle","p":[267,129,4],"c":"force2"},{"t":"circle","p":[277,129,4],"c":"force2"},{"t":"circle","p":[287,129,4],"c":"force2"},{"t":"circle","p":[297,37,4],"c":"force2"},{"t":"circle","p":[307,37,4],"c":"force2"},{"t":"circle","p":[317,37,4],"c":"force2"},{"t":"circle","p":[327,37,4],"c":"force2"},{"t":"circle","p":[337,37,4],"c":"force2"},{"t":"text","p":[318,182],"s":"caldo: metà e metà","size":14.5,"c":"ax"}]}
---
$$p=\frac1{1+e^{\,\parte{s}{hf}/\parte{k}{kT}}}$$

[s] $hf$ : l'energia del salto: la decide il sistema, e per un circuito la si progetta
[k] $kT$ : l'energia del calore: a temperatura ambiente vale quanto un salto di $6{,}3$ terahertz
:::

**Tre modi di dire «zero».** Il primo è **aspettare al freddo**: se $kT$ è molto minore di $hf$, dopo qualche $T_1$ il qubit è in $\ket0$ da solo. Il secondo è **misurare e correggere**: si legge il qubit e, se è uscito $1$, si applica una $X$. È più rapido, e l'errore che resta è quello della lettura. Il terzo è il **pompaggio ottico**, il metodo degli atomi. Un laser eccita soltanto chi è in $\ket1$; l'atomo ricade a caso in $\ket0$ o in $\ket1$; chi arriva in $\ket0$ non vede più il laser e ci resta.

::: legge Efficienza del pompaggio
Se a ogni ciclo si arriva in $\ket0$ con probabilità $q$, dopo $n$ cicli in $\ket1$ resta $(1-q)^n$ della quota iniziale.
:::

**L'elenco delle richieste.** Preparare è una delle condizioni che David DiVincenzo raccolse in un articolo del $2000$, diventato il metro con cui si giudica ogni proposta. In breve, una macchina deve avere:

1. qubit ben riconoscibili, cioè due livelli separati da tutti gli altri, e un modo di averne tanti;
2. una preparazione affidabile dello stato $\ket{0\cdots0}$;
3. una [coerenza](unit:matrici-densita-e-canali-4) molto più lunga della durata di una porta;
4. un insieme [universale](unit:universalita-e-compilazione-1) di porte, compresa almeno una fra due qubit;
5. la lettura di un qubit scelto, lasciando in pace gli altri.

La terza e la quarta tirano in direzioni opposte. Per durare a lungo un qubit deve ignorare il mondo; per fare una porta deve sentire noi e il suo vicino. Ogni macchina è un compromesso fra queste due richieste.

| Qubit | Che cosa sono 0 e 1 | Salto | Dove vive |
|---|---|---|---|
| circuito superconduttore | due livelli di un oscillatore elettrico | $4$–$8$ GHz | chip a $20$ mK |
| spin nel silicio | verso dello spin di un elettrone | $10$–$40$ GHz | chip sotto $1$ K |
| ione o atomo | due livelli iperfini | $6{,}8$–$12{,}6$ GHz | vuoto, trappola o pinzette |
| fotone | due cammini o due polarizzazioni | $193$ THz | guide di luce su un chip |

::: approfondimento Insensibilità degli atomi alla radiazione termica
Il calore di una stanza è luce, soprattutto infrarossa, con pochissima energia alle frequenze di qualche gigahertz. I due livelli iperfini di un atomo, inoltre, si parlano con quella radiazione in modo debolissimo: lasciati a sé stessi passerebbero da uno all'altro in migliaia di anni. La temperatura della stanza conta quindi poco. Conta quella del **movimento** dell'atomo, perché un atomo che si agita vede i laser in modo diverso da un istante all'altro. Per questo ioni e atomi si raffreddano lo stesso, con la luce, fino a milionesimi di grado, mentre le pareti dell'apparecchio restano tiepide.
:::

## Le dimostrazioni {#dimostrazione}

**La quota di equilibrio.** Il bagno termico fa cadere il qubit con un ritmo $\Gamma_\downarrow$ e lo fa salire con un ritmo $\Gamma_\uparrow$. All'equilibrio i passaggi si pareggiano: $p\,\Gamma_\downarrow=(1-p)\,\Gamma_\uparrow$. Salire richiede di trovare nel bagno l'energia $hf$, e la legge di Boltzmann dice $\Gamma_\uparrow=e^{-hf/kT}\,\Gamma_\downarrow$. Allora $\tfrac p{1-p}=e^{-hf/kT}$, da cui la formula. $\square$

**Mai oltre la metà.** Per $T>0$ l'esponenziale è maggiore di $1$, quindi $p<\tfrac12$; quando $T$ cresce tende a $1$, e $p$ a $\tfrac12$. $\square$

**Il pompaggio.** A ogni ciclo chi è in $\ket1$ ci resta con probabilità $1-q$, e chi è uscito non rientra. I cicli sono indipendenti: i fattori si moltiplicano. $\square$

## Esempi svolti {#esempi}

::: esempio Stato iniziale di cento qubit
Un chip da $5$ gigahertz sta in un frigorifero a $20$ millikelvin, ma i qubit, scaldati dai cavi, si comportano come se fossero a $50$. Quanto spesso cento qubit partono tutti da $\ket0$?

**Il rapporto.** $48\cdot\tfrac5{50}=4{,}8$: $p\approx0{,}82\%$.

**Tutti insieme.** $0{,}9918^{100}\approx0{,}44$: più di una volta su due almeno uno è già sbagliato.

**Il rimedio.** Leggere e correggere prima di cominciare. Al freddo dichiarato, con $p\approx6\cdot10^{-6}$, come nella lezione sulle [oscillazioni di Rabi](unit:osservabili-e-autovalori-4), il problema sparirebbe.
:::

::: esempio Pompaggio ottico
Un atomo parte a caso fra $\ket0$ e $\ket1$. A ogni ciclo di pompaggio chi è in $\ket1$ arriva in $\ket0$ una volta su tre. Quanti cicli servono per sbagliare meno di una volta su centomila?

**La condizione.** $\tfrac12\bigl(\tfrac23\bigr)^n<10^{-5}$.

**Il numero.** $n>\tfrac{\ln(5\cdot10^4)}{\ln1{,}5}\approx26{,}7$: ventisette cicli, in pochi milionesimi di secondo.

**La lettura.** Lo stato si è fatto più ordinato senza raffreddare nulla. Il disordine è uscito con la luce sparsa in tutte le direzioni.
:::

::: esempio Frequenza di lavoro per uno spin
Uno spin in un campo di un tesla ha $f=28$ gigahertz, e il salto è proporzionale al campo. Si vuole lavorare a un kelvin, dove i frigoriferi sono molto più potenti. Quanto spesso lo spin è sbagliato? Quale campo servirebbe per l'uno per cento?

**A un tesla.** $48\cdot\tfrac{28}{1000}\approx1{,}34$: $p\approx21\%$.

**L'uno per cento.** Serve $\tfrac{hf}{kT}=\ln99\approx4{,}6$: un campo $3{,}4$ volte più grande.

**La lettura.** In pratica si resta con campi moderati e si prepara lo spin misurandolo. Le cinque richieste si influenzano: un campo alto complica le porte.
:::

```python Quattro sistemi e la loro temperatura
from math import exp, log

H_SU_K = 47.99243                                   # h/k in millikelvin per gigahertz
sistemi = [
    ("circuito, 5 GHz", 5, 20),
    ("circuito scaldato", 5, 50),
    ("spin, 1 tesla", 28, 1000),
    ("ione di bario", 8.04, 300_000),
    ("luce, 193 THz", 193_000, 300_000),
]
print("sistema              hf/kT    quota in 1    100 qubit a zero")
for nome, f, T in sistemi:
    x = H_SU_K * f / T
    p = 1 / (1 + exp(x))
    print(f"{nome:18} {x:8.4f}   {p:11.3e}   {(1 - p) ** 100:10.2e}")

for p in (0.01, 0.001, 0.0001):
    print(f"5 GHz con quota {p}: {H_SU_K * 5 / log(1 / p - 1):.0f} mK")

quota, cicli = 0.5, 0
while quota >= 1e-5:
    quota, cicli = quota * 2 / 3, cicli + 1
print("cicli di pompaggio:", cicli)
>>> uscita
sistema              hf/kT    quota in 1    100 qubit a zero
circuito, 5 GHz     11.9981     6.156e-06     9.99e-01
circuito scaldato    4.7992     8.169e-03     4.40e-01
spin, 1 tesla        1.3438     2.069e-01     8.58e-11
ione di bario        0.0013     4.997e-01     8.41e-31
luce, 193 THz       30.8751     3.900e-14     1.00e+00
5 GHz con quota 0.01: 52 mK
5 GHz con quota 0.001: 35 mK
5 GHz con quota 0.0001: 26 mK
cicli di pompaggio: 27
```

Dimezzare la temperatura raddoppia l'esponente: passare da una quota dell'uno per cento a una dell'uno per diecimila chiede soltanto metà dei gradi.

## Gli errori tipici {#errori}

::: errore Basse temperature ritenute necessarie a ogni tecnologia
Il freddo dei circuiti serve a due cose: rende superconduttore il metallo e lascia vuoto il livello $\ket1$. Un atomo isolato non ha bisogno né dell'una né dell'altra.
:::

::: errore Temperatura del qubit e temperatura del criostato
Il termometro sta sulla piastra di rame. Il qubit è collegato a cavi che arrivano da fuori, e la sua quota in $\ket1$ corrisponde spesso a una temperatura più alta. La si misura sul qubit.
:::

::: errore Confusione fra preparazione e correzione
Preparare lo stato iniziale toglie gli errori di partenza. Quelli che arrivano durante il calcolo chiedono altro, e l'attesa al freddo li peggiorerebbe: cancellerebbe anche il dato.
:::

## Esercizi {#esercizi}

::: esercizio Popolazione termica a $30$ millikelvin [base]
Un qubit da $6$ gigahertz sta a $30$ millikelvin. Quanto vale $\tfrac{hf}{kT}$? Con quale probabilità è in $\ket1$?
>>> soluzione
**Il rapporto.** $48\cdot\tfrac6{30}=9{,}6$.
---
**La probabilità.** $\tfrac1{1+e^{9{,}6}}\approx6{,}8\cdot10^{-5}$.
:::

::: esercizio Temperatura efficace di un qubit [base]
Un qubit da $5$ gigahertz si trova in $\ket1$ nell'$1\%$ dei casi, dopo una lunga attesa. A quale temperatura è?
>>> soluzione
**L'esponente.** $e^{hf/kT}=99$, quindi $\tfrac{hf}{kT}\approx4{,}6$.
---
**La temperatura.** $\tfrac{48\cdot5}{4{,}6}\approx52$ millikelvin.
:::

::: esercizio Preparazione tramite misura [medio]
Un qubit è in $\ket1$ nel $2\%$ dei casi. Lo si legge, con un errore di lettura dello $0{,}5\%$ in entrambi i versi, e se esce $1$ si applica una $X$ perfetta. Con quale probabilità alla fine è in $\ket1$?
>>> soluzione
**Chi era in $\ket1$.** Resta in $\ket1$ se la lettura sbaglia: $0{,}02\cdot0{,}005=0{,}0001$.
---
**Chi era in $\ket0$.** Ci finisce per una correzione sbagliata: $0{,}98\cdot0{,}005=0{,}0049$.
---
**In tutto.** $0{,}5\%$: resta l'errore di lettura, qualunque fosse la quota di partenza. Una seconda lettura che conferma lo abbassa ancora.
:::

::: esercizio Criteri di DiVincenzo [medio]
Tre proposte: a) una moneta su un tavolo, testa o croce; b) una molla con infiniti livelli equidistanti; c) lo spin di un nucleo che ignora tutto, compresi i nostri impulsi. Quale delle cinque condizioni violano?
>>> soluzione
**La moneta.** La terza: urtata senza sosta dall'aria e dalla luce, perde ogni accordo fra testa e croce all'istante.
---
**La molla.** La prima: l'impulso che porta da $0$ a $1$ porta anche da $1$ a $2$, e i due livelli non si lasciano isolare. La prossima lezione mostra il rimedio.
---
**Il nucleo.** La quarta e la quinta: dura moltissimo, e nessuno può farci una porta o leggerlo.
:::

::: esercizio Tempo di rilassamento e temperatura [avanzato]
Con $n=\tfrac1{e^{hf/kT}-1}$, i ritmi sono $\Gamma_\downarrow=\Gamma(n+1)$ e $\Gamma_\uparrow=\Gamma n$. Trova $\tfrac1{T_1}$ e il valore finale di $z$. Quanto diventa un $T_1$ di $100$ microsecondi quando $kT=hf$?
>>> soluzione
**L'equazione.** $\dot p=\Gamma_\uparrow(1-p)-\Gamma_\downarrow p$: si va verso l'equilibrio con ritmo $\Gamma_\uparrow+\Gamma_\downarrow=\Gamma(2n+1)$.
---
**Il valore finale.** $z=1-2p=\tfrac{\Gamma_\downarrow-\Gamma_\uparrow}{\Gamma_\downarrow+\Gamma_\uparrow}=\tfrac1{2n+1}$. È $\tanh\tfrac{hf}{2kT}$.
---
**Il caso richiesto.** $n=\tfrac1{e-1}\approx0{,}582$ e $2n+1\approx2{,}16$: $T_1$ scende a $46$ microsecondi, e $z$ a $0{,}46$. Il freddo prepara il qubit e lo fa durare. $\square$
:::

## Hai capito? {#domande}

::: domanda Rapporto fra frequenza e temperatura
Due qubit, uno da $5$ e uno da $10$ gigahertz, sono in due frigoriferi. Il primo è a $20$ millikelvin, il secondo a $40$. Quale parte più spesso sbagliato?
(x) Sbagliano allo stesso modo. | Conta il rapporto $\tfrac{hf}{kT}$, che è lo stesso.
( ) Il secondo, perché è più caldo. | Il suo gradino è anche doppio.
( ) Il primo, perché il gradino è più basso. | È anche più freddo.
:::

::: domanda Preparazione di uno ione a temperatura ambiente
I due livelli di uno ione distano $8$ gigahertz, e l'apparecchio è a temperatura ambiente. Come si ottiene $\ket0$?
( ) È superfluo: uno ione isolato è sempre in $\ket0$. | Isolato vuol dire che resta com'è, qualunque stato abbia.
( ) Aspettando che si raffreddi da solo. | All'equilibrio con la stanza sarebbe a metà e metà.
(x) Con un laser che eccita soltanto chi è in $\ket1$, ripetuto finché tutti sono in $\ket0$. | Chi arriva in $\ket0$ smette di vedere la luce.
:::

::: domanda Compromesso fra isolamento e controllo
Perché un qubit perfettamente isolato sarebbe inutile?
(x) Perché le porte e la lettura passano per lo stesso contatto che porta il rumore. | Senza contatto nessuno può comandarlo.
( ) Perché avrebbe più di due livelli. | Il numero di livelli lo decide il sistema, isolato o no.
( ) Perché perderebbe energia più in fretta. | Isolato, la conserva per sempre.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un qubit in equilibrio con il calore è in $\ket1$ con probabilità $\tfrac1{1+e^{hf/kT}}$.
- Lo zero si prepara aspettando al freddo, misurando e correggendo, oppure con la luce.
- Le cinque richieste: qubit riconoscibili e numerosi, preparazione, coerenza, porte universali, lettura.
- Isolare e comandare sono esigenze opposte, e ogni macchina sceglie un compromesso.
:::

**Prima di questa lezione**: [Rilassamento e decoerenza](unit:matrici-densita-e-canali-4); [Evoluzione temporale e oscillazioni di Rabi](unit:osservabili-e-autovalori-4).

**Dopo questa lezione**: [Il qubit transmon](unit:piattaforme-fisiche-2).

**Per approfondire**: D. P. DiVincenzo, «The physical implementation of quantum computation», 2000; T. D. Ladd e altri, «Quantum computers», 2010; M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, capitolo 7.
