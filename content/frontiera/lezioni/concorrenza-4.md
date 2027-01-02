---
unit: concorrenza-4
titolo: Parallelismo e limiti di accelerazione
sottotitolo: Quanto si guadagna con più processori, e perché una piccola parte di lavoro in fila decide per tutti
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Accelerazione inferiore al numero di processori
Un laboratorio ha un programma che impiega dieci ore. Compra una macchina con $64$ processori, riscrive il codice perché lavorino tutti, e si aspetta il risultato in meno di dieci minuti. Arriva dopo un'ora e otto minuti. I processori funzionano, il programma è corretto. Dove sono finiti gli altri cinquantacinque?
:::

## L'idea in parole {#idea}

::: idea Un pranzo per cento
Pelare cento chili di patate è un lavoro che si divide: con dieci persone ci vuole un decimo del tempo. L'arrosto sta in forno due ore, e con dieci cuochi sta in forno due ore. Per quante mani si aggiungano, il pranzo arriva dopo l'arrosto. Prima di chiamare altra gente conviene chiedersi due cose: quanto lavoro c'è **in tutto**, e quanto è lunga la **catena** di cose che si possono fare soltanto una dopo l'altra.
:::

L'analogia ha due limiti.

- In cucina ci si mette d'accordo a voce. I processori lo fanno attraverso la [memoria](unit:memoria-e-cache-4), e quando si passano di continuo gli stessi dati possono andare più piano di uno solo.
- Con più cuochi si può anche decidere di invitare più gente. Questa seconda domanda, quanto lavoro **in più** si fa nello stesso tempo, ha una risposta molto più allegra.

## L'esperimento guidato {#esperimento}

::: previsione Limite di una quota sequenziale
Il cinque per cento di un programma va eseguito per forza in fila; il resto si divide perfettamente. Quante volte più veloce può diventare, al massimo, con un numero illimitato di processori?
( ) Quanto si vuole: basta aggiungerne.
( ) $95$ volte.
(x) $20$ volte.
( ) $5$ volte.
>>> esito
Anche se tutto il resto diventasse istantaneo, il cinque per cento rimarrebbe: un ventesimo del tempo di partenza. Con $64$ processori si arriva a circa $15$ volte, con mille a meno di $20$.
:::

::: laboratorio fili
{"vista":"lavori","scelte":[{"nome":"un progetto","mani":1,"lavori":{"A":{"dura":2,"a":[0,1]},"B":{"dura":4,"dopo":["A"],"a":[1,0]},"C":{"dura":3,"dopo":["A"],"a":[1,1]},"D":{"dura":3,"dopo":["A"],"a":[1,2]},"E":{"dura":2,"dopo":["B","C"],"a":[2,0.5]},"F":{"dura":4,"dopo":["D"],"a":[2,2]},"G":{"dura":1,"dopo":["E","F"],"a":[3,1]}}},{"nome":"dividere e riunire","mani":2,"lavori":{"L":{"dura":1,"a":[0,1.5]},"A":{"dura":3,"dopo":["L"],"a":[1,0]},"B":{"dura":3,"dopo":["L"],"a":[1,1]},"C":{"dura":3,"dopo":["L"],"a":[1,2]},"D":{"dura":3,"dopo":["L"],"a":[1,3]},"R":{"dura":1,"dopo":["A","B","C","D"],"a":[2,1.5]}}},{"nome":"quasi una catena","mani":1,"lavori":{"A":{"dura":3,"a":[0,0]},"B":{"dura":3,"dopo":["A"],"a":[1,0]},"C":{"dura":3,"dopo":["B"],"a":[2,0]},"D":{"dura":3,"dopo":["C"],"a":[3,0]},"E":{"dura":1,"dopo":["A"],"a":[1,1]},"F":{"dura":1,"dopo":["A"],"a":[2,1]}}}]}
---
In ogni esempio aumenta le mani finché il tempo smette di scendere. Quante ne servono? E che cosa hanno in comune i cerchi colorati?
:::

## Il formalismo {#formalismo}

Disegna i lavori come nodi, con una freccia da ciascuno a quelli che lo aspettano: è un [ordine](unit:insiemi-e-relazioni-4) senza giri. Due numeri lo riassumono.

::: definizione Lavoro e cammino critico
Il **lavoro** $T_1$ è la somma di tutte le durate, il tempo con una mano sola. Il **cammino critico** $T_\infty$ è la catena più lunga, il tempo con mani infinite. Con $p$ mani il tempo è $T_p$, e l'**accelerazione** è $T_1/T_p$.
:::

::: legge Limiti al tempo di esecuzione
Se nessuna mano resta ferma quando c'è un lavoro pronto,

$$\max\!\left(\frac{T_1}{p},\,T_\infty\right)\;\le\;T_p\;\le\;\frac{T_1}{p}+T_\infty .$$
:::

Finché $T_1/p$ è molto più grande di $T_\infty$, raddoppiare le mani quasi dimezza il tempo. Quando i due si somigliano, il guadagno finisce: il rapporto $T_1/T_\infty$ dice quante mani vale la pena di avere.

Il caso più semplice è un programma con una quota $s$ di lavoro in fila e il resto che si divide alla perfezione.

::: lettura La legge di Amdahl
{"w":462,"h":182,"items":[{"t":"text","p":[58,44],"s":"p = 1","c":"ax","size":17,"a":"end"},{"t":"poly","pts":[[74,20],[148,20],[148,56],[74,56]],"close":true,"c":"force4","w":2.6,"parte":"s"},{"t":"text","p":[111.0,44.3],"s":"s","c":"force4","size":18,"parte":"s"},{"t":"poly","pts":[[150,20],[450,20],[450,56],[150,56]],"close":true,"c":"force2","w":2.4,"parte":"p"},{"t":"text","p":[300.0,43.6],"s":"1 − s","c":"force2","size":16,"parte":"p"},{"t":"text","p":[58,100],"s":"p = 4","c":"ax","size":17,"a":"end"},{"t":"poly","pts":[[74,76],[148,76],[148,112],[74,112]],"close":true,"c":"force4","w":2.6,"parte":"s"},{"t":"text","p":[111.0,100.3],"s":"s","c":"force4","size":18,"parte":"s"},{"t":"poly","pts":[[150,76],[225,76],[225,112],[150,112]],"close":true,"c":"force2","w":2.4,"parte":"p"},{"t":"text","p":[187.5,99.6],"s":"(1 − s)/4","c":"force2","size":16,"parte":"p"},{"t":"text","p":[58,156],"s":"p = ∞","c":"ax","size":17,"a":"end"},{"t":"poly","pts":[[74,132],[148,132],[148,168],[74,168]],"close":true,"c":"force4","w":2.6,"parte":"s"},{"t":"text","p":[111.0,156.3],"s":"s","c":"force4","size":18,"parte":"s"},{"t":"line","p":[151,130,151,170],"c":"force2","w":3,"parte":"p"}]}
---
$$S(p)=\frac{1}{\parte{s}{s}+\parte{p}{\dfrac{1-s}{p}}}\;<\;\frac1{\parte{s}{s}}$$

[s] $s$ : la quota **in fila** resta lunga uguale
[p] $\frac{1-s}{p}$ : la quota che si **divide** si accorcia, fino a sparire
:::

Con $s=0{,}1$ e $p=64$ si ha $S=1/(0{,}1+0{,}9/64)\approx8{,}8$: dieci ore diventano un'ora e otto minuti. È il caso del laboratorio.

**L'altra domanda.** Chi compra una macchina più grande di solito la usa per problemi più grandi. Se in un tempo fisso la quota in fila è $s$, e la parte che si divide viene allargata per tenere occupate $p$ mani, il lavoro fatto è $s+(1-s)\,p$ volte tanto. Con gli stessi numeri fa $57{,}7$. Le due leggi sono d'accordo, e rispondono a domande diverse.

::: approfondimento Fine della crescita delle frequenze
Per trent'anni i programmi sono diventati più veloci da soli: ogni nuovo processore aveva un orologio più rapido. Verso il $2005$ la frequenza si è fermata intorno a pochi miliardi di battiti al secondo, perché portare via il calore prodotto era diventato impossibile. I transistor continuavano a raddoppiare, e i costruttori li hanno usati per mettere più processori nello stesso pezzo. Da allora un programma scritto in fila corre quasi come allora. Gene Amdahl aveva pubblicato la sua osservazione nel $1967$, per sostenere che conveniva un processore solo e veloce. Nel $1988$ John Gustafson, davanti a una macchina con $1024$ processori che accelerava alcuni calcoli di oltre mille volte, propose l'altra lettura.
:::

## Le dimostrazioni {#dimostrazione}

**I due limiti da sotto.** In $T_p$ secondi $p$ mani fanno al più $p\,T_p$ secondi di lavoro, quindi $p\,T_p\ge T_1$. E la catena più lunga va comunque percorsa: $T_p\ge T_\infty$. $\square$

**Il limite da sopra.** Dividi la durata in istanti **pieni**, con tutte le $p$ mani al lavoro, e istanti **radi**, con almeno una ferma. Gli istanti pieni durano in tutto al più $T_1/p$, perché ciascuno consuma $p$ unità di lavoro. In un istante rado, se una mano è ferma, nessun lavoro pronto sta aspettando: ogni lavoro pronto è in corso. Considera ciò che resta da fare in quel momento, e la sua catena più lunga: comincia con un lavoro pronto, quindi in corso, e si accorcia di pari passo con il tempo. Gli istanti radi durano in tutto al più $T_\infty$. La somma dà il limite. $\square$

**Una conseguenza comoda.** I due addendi sono ciascuno al più la durata **migliore possibile** $T^*$, quindi $T_p\le2\,T^*$. Trovare l'ordine perfetto è un problema [difficile](unit:p-np-e-np-completezza-4); prendere il primo lavoro pronto costa al più il doppio. $\square$

## Esempi svolti {#esempi}

::: esempio Somma parallela ad albero
Sommare $1024$ numeri in fila è una catena di $1023$ somme. L'addizione è [associativa](unit:oggetti-e-funzioni-3), quindi si può cambiare l'ordine: prima $512$ coppie, poi $256$ coppie di risultati, e così via.

**Il lavoro** è lo stesso: $512+256+\dots+1=1023$ somme.

**Il cammino critico** è diventato il numero dei livelli: $\log_21024=10$.

**Con $32$ mani.** I livelli richiedono $16,8,4,2$ passi e poi $1$ per ciascuno dei sei rimasti: $36$ passi in tutto. La legge prometteva fra $1023/32\approx32$ e $32+10=42$. L'accelerazione è $1023/36\approx28$, e il massimo raggiungibile con qualunque numero di mani è $1023/10\approx102$.
:::

Il programma distribuisce lavori con precedenze a chi è libero, e confronta la durata con i due limiti.

```python Un distributore di lavori
from functools import cache

lavori = {"A": (2, ""), "B": (4, "A"), "C": (3, "A"), "D": (3, "A"), "E": (2, "BC"), "F": (4, "D"), "G": (1, "EF")}

@cache
def coda(x):
    """La catena più lunga che comincia con x."""
    dopo = [y for y, (_, prima) in lavori.items() if x in prima]
    return lavori[x][0] + max(map(coda, dopo), default=0)

def durata(p):
    fine, libere = {}, [0] * p
    while len(fine) < len(lavori):
        pronti = {
            x: max((fine[y] for y in prima), default=0)
            for x, (_, prima) in lavori.items()
            if x not in fine and all(y in fine for y in prima)
        }
        mano = libere.index(min(libere))
        ora = max(libere[mano], min(pronti.values()))
        x = max((x for x, t in pronti.items() if t <= ora), key=coda)
        fine[x] = libere[mano] = ora + lavori[x][0]
    return max(fine.values())

lavoro, catena = sum(d for d, _ in lavori.values()), max(map(coda, lavori))
print("lavoro", lavoro, "catena", catena)
for p in range(1, 5):
    print(p, durata(p), f"{max(lavoro / p, catena):5.1f} {lavoro / p + catena:5.1f}")

def amdahl(s, p):
    return 1 / (s + (1 - s) / p)

print([round(amdahl(0.1, p), 2) for p in (2, 8, 64, 1024)])
>>> uscita
lavoro 19 catena 10
1 19  19.0  29.0
2 11  10.0  19.5
3 10  10.0  16.3
4 10  10.0  14.8
[1.82, 4.71, 8.77, 9.91]
```

Con tre mani si tocca il cammino critico, e la quarta resta a guardare. L'ultima riga mostra la stanchezza di Amdahl: da $64$ a $1024$ processori, sedici volte tanti, si passa da $8{,}77$ a $9{,}91$.

## Gli errori tipici {#errori}

::: errore Processori aggiunti senza misura
Prima si misura che cosa è in fila: la lettura di un file, una [serratura](unit:concorrenza-2) contesa, la riunione dei risultati. Dimezzare $s$ da $0{,}1$ a $0{,}05$ raddoppia il limite; raddoppiare i processori spesso lo sfiora appena.
:::

::: errore Suddivisione troppo fine
Affidare un lavoro a un altro filo costa qualche migliaio di operazioni. Se il pezzo ne contiene dieci, si passa il tempo a consegnare. I pezzi devono essere grandi rispetto al costo di darli via, e abbastanza numerosi da tenere tutti occupati.
:::

::: errore Accelerazione rispetto a un riferimento scorretto
Il confronto giusto è con il miglior programma in fila. Un algoritmo parallelo eseguito con $p=1$ ha tutti i costi della divisione e nessun vantaggio: superare lui è facile.
:::

## Esercizi {#esercizi}

::: esercizio Applicazione della legge di Amdahl [base]
Un programma ha una quota in fila del $20$ per cento. (a) Quanto accelera con $4$ processori? (b) Con $16$? (c) Qual è il limite? (d) Se dura un'ora, qual è il tempo più breve che si può sperare?
>>> soluzione
**(a)** $1/(0{,}2+0{,}8/4)=1/0{,}4=2{,}5$. **(b)** $1/(0{,}2+0{,}05)=4$.
---
**(c)** $1/0{,}2=5$. **(d)** Un quinto di un'ora: $12$ minuti, senza mai raggiungerli.
:::

::: esercizio Lavoro totale e cammino critico [base]
Quattro lavori: A dura $3$; B dura $2$ e viene dopo A; C dura $5$; D dura $1$ e viene dopo B e C. Trova $T_1$ e $T_\infty$. Con due mani quanto ci vuole?
>>> soluzione
**I due numeri.** $T_1=3+2+5+1=11$. Le catene sono A, B, D con $6$ e C, D con $6$: $T_\infty=6$.
---
**Due mani.** Una fa A e B, l'altra C: finiscono insieme a $5$. Poi D: $6$. È il cammino critico, e una terza mano sarebbe inutile.
:::

::: esercizio Quota sequenziale da una misura [medio]
Con $8$ processori un programma va $4$ volte più veloce. Supponendo valida la legge di Amdahl, trova $s$. Quanto accelererà con $32$?
>>> soluzione
**L'equazione.** $s+\dfrac{1-s}{8}=\dfrac14$, cioè $8s+1-s=2$, da cui $s=\dfrac17\approx0{,}143$.
---
**La previsione.** $S(32)=\dfrac{1}{\frac17+\frac{6}{7\cdot32}}=\dfrac{7}{1+\frac{6}{32}}=\dfrac{224}{38}\approx5{,}9$. Quadruplicare i processori porta da $4$ a meno di $6$; il limite è $7$.
:::

::: esercizio Leggi di Amdahl e di Gustafson [medio]
Un modello del tempo gira in un'ora: $6$ minuti in fila, $54$ di calcolo che si divide. Con $60$ processori: (a) in quanto finirebbe lo stesso modello? (b) Tenendo fissa l'ora, quante volte più calcolo si potrebbe fare? (c) Perché la prima risposta delude chi vuole la previsione prima, e la seconda rallegra chi la vuole più precisa?
>>> soluzione
**(a)** $6+54/60=6{,}9$ minuti: accelerazione $60/6{,}9\approx8{,}7$.
---
**(b)** In $54$ minuti, $60$ processori fanno $60\cdot54=3240$ minuti di calcolo invece di $54$: la parte che si divide diventa $60$ volte più grande. In tutto $(6+3240)/60=54{,}1$ volte il lavoro di prima.
---
**(c)** Il tempo minimo è fissato dai sei minuti in fila. La precisione cresce con il calcolo, e quello si può moltiplicare, purché i sei minuti restino sei anche con un problema più grande.
:::

::: esercizio Caso sfavorevole di un ordinamento goloso [avanzato]
Con $p$ mani si devono fare $p(p-1)$ lavori da $1$ e uno da $p$, senza precedenze. (a) Qual è la durata migliore? (b) Che cosa succede se il lavoro lungo viene preso per ultimo? (c) Confronta con il fattore $2$ della dimostrazione, e di' quale regola semplice evita il guaio.
>>> soluzione
**(a)** Una mano fa il lavoro lungo, le altre $p-1$ fanno $p$ lavori corti ciascuna: in tutto $p(p-1)$. Durata $p$, ed è il minimo, perché il lungo da solo dura $p$.
---
**(b)** I corti occupano tutte le mani per $p-1$ unità, poi comincia il lungo: $2p-1$. Con $p=3$ sono $5$ invece di $3$.
---
**(c)** Il rapporto è $2-\frac1p$, vicino quanto si vuole a $2$: il fattore della dimostrazione è il migliore possibile per un ordine qualunque. La regola è prendere prima i lavori lunghi, o meglio quelli con la catena più lunga davanti, come fa il laboratorio. $\square$
:::

## Hai capito? {#domande}

::: domanda Accelerazione massima
Una quota $s=0{,}25$ del lavoro è in fila. Qual è l'accelerazione massima?
( ) $25$. | Bisogna dividere per $s$, che è una frazione.
( ) $75$. | È la percentuale che si divide.
(x) $4$. | Resta comunque un quarto del tempo di partenza.
:::

::: domanda Priorità al cammino critico
Un progetto ha lavoro $60$ e cammino critico $15$. Se si riesce a finire in $15$, quante mani servono almeno?
(x) Almeno $4$. | In $15$ unità di tempo $p$ mani fanno al più $15p$ di lavoro, e ne servono $60$.
( ) Ne basta una. | Ci metterebbe $60$.
( ) Almeno $15$. | È la durata: il numero di mani viene da un rapporto.
:::

::: domanda Falsa condivisione
Un programma con due fili è più lento che con uno. Quale spiegazione è plausibile?
( ) È impossibile: due mani fanno sempre almeno quanto una. | Contano anche il tempo per consegnare e per mettersi d'accordo.
(x) I pezzi sono piccoli, e consegnarli costa più che farli. | Oppure i due si contendono di continuo gli stessi dati.
( ) La legge di Amdahl prevede rallentamenti. | Prevede guadagni piccoli, mai perdite: i costi di divisione le mancano.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Due numeri descrivono un lavoro da dividere: quanto è in tutto, e quanto è lunga la catena più lunga.
- Con $p$ mani si finisce fra il maggiore dei due limiti e la loro somma.
- Una quota $s$ in fila limita l'accelerazione a $1/s$.
- A tempo fisso si può fare molto più lavoro: è un'altra domanda, con un'altra risposta.
:::

**Prima di questa lezione**: [Passaggio di messaggi](unit:concorrenza-3), [Memoria e limiti di prestazione](unit:memoria-e-cache-4).

**Dopo questa lezione**: [Fasi della compilazione](unit:compilatori-1).

**Per approfondire**: G. M. Amdahl, *Validity of the Single Processor Approach*, 1967; J. L. Gustafson, *Reevaluating Amdahl's Law*, 1988.
