---
unit: teletrasporto-e-codifica-superdensa-3
titolo: Fedeltà e distillazione
sottotitolo: Quanto vale una coppia imperfetta, e come ricavarne una buona da molte mediocri
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Valore di una coppia imperfetta
Le due metà di una coppia hanno viaggiato in venti chilometri di fibra, e sono rimaste qualche millisecondo in una memoria. Una verifica dice che il legame è ancora quello giusto otto volte su dieci. Ada la usa per un [teletrasporto](unit:teletrasporto-e-codifica-superdensa-2). Il risultato è migliore di quello che otterrebbe misurando lo stato e raccontando al telefono la cifra letta?
:::

Serve una misura di quanto due stati si somigliano, e una soglia oltre la quale il legame quantistico dà qualcosa che il telefono da solo nega. Una volta trovata la soglia nasce una seconda domanda: con molte coppie mediocri, due persone lontane possono fabbricarne una buona?

## L'idea in parole {#idea}

::: idea Due elenchi copiati male
Ada e Bruno hanno copiato a mano la stessa lunga lista di zeri e uni, e Bruno sbaglia una cifra su cinque. Nessuno dei due sa quali. Prendono allora le cifre a due a due, e ciascuno dice al telefono soltanto se la somma delle sue due è pari o dispari. Se le risposte sono diverse, c'è uno sbaglio, e buttano entrambe le cifre. Se coincidono, buttano la seconda e tengono la prima.
:::

Una cifra sbagliata sopravvive soltanto quando era sbagliata anche la sua compagna: $0{,}04$ contro $0{,}64$. Fra quelle rimaste gli errori scendono dal $20\%$ al $6\%$. L'elenco si è accorciato, ed è diventato più affidabile di quanto fosse la mano di chi copiava.

L'analogia ha due limiti.

- Una cifra può sbagliare in un modo solo. Una coppia intrecciata può sbagliare in tre, e confrontare le cifre ne scopre due.
- Le cifre si potevano leggere e conservare. Di una coppia si può leggere soltanto quella che si sacrifica.

## L'esperimento guidato {#esperimento}

Nella sezione della sfera la freccia grigia è lo stato spedito, quella gialla lo stato arrivato. L'ovale verde raccoglie gli arrivi di tutti gli stati possibili. A destra la linea tratteggiata è ciò che si ottiene senza nessuna coppia.

::: previsione Giro di distillazione
Due coppie hanno fedeltà $0{,}80$, con il difetto ripartito in parti uguali fra i tre legami sbagliati. Ada e Bruno fanno il confronto, le risposte coincidono, e una coppia si salva. Quanto vale ora la sua fedeltà?
( ) $0{,}94$, come per le cifre degli elenchi.
( ) $0{,}64$: due difetti si sommano.
(x) $0{,}84$.
( ) $0{,}80$: il telefono non può migliorare una coppia.
>>> esito
$0{,}84$. Il confronto smaschera le cifre scambiate e tace sui segni, che anzi si propagano dalla coppia sacrificata a quella tenuta. Il guadagno c'è, ed è più lento che per gli elenchi.
:::

::: laboratorio trasporto
{"vista":"fedelta","F":0.8,"stato":60,"giri":0,"scelte":[{"nome":"difetto uniforme","difetto":"bianco"},{"nome":"soltanto segni","difetto":"fase"},{"nome":"soltanto scambi","difetto":"scambio"}]}
---
Porta la fedeltà a $0{,}5$: dove finisce la barra della media? Torna a $0{,}75$ e aumenta i giri di distillazione fino a superare $0{,}95$: quante coppie di partenza servono per ognuna? Poi prova i difetti di un tipo solo: quali stati arrivano indenni?
:::

A $F=0{,}5$ la barra tocca il tratteggio. Da $0{,}75$ servono sette giri, e quasi cinquecento coppie per averne una sola.

## Il formalismo {#formalismo}

::: definizione Fedeltà
La **fedeltà** di uno stato $\rho$ rispetto a uno stato puro $\ket\psi$ è la probabilità di trovarlo in $\ket\psi$ quando lo si misura in una base che lo contiene:

$$F=\bra\psi\rho\ket\psi.$$

Per un qubit con freccia $\vect r$ e uno stato puro con freccia $\vect n$ vale $\tfrac{1+\vect r\cdot\vect n}2$.
:::

Per una coppia il modello è $\ket{\Phi^+}$. Ada e Bruno possono inoltre rimescolare il difetto, applicando a ogni coppia due rotazioni gemelle, scelte a sorte e annunciate al telefono: la fedeltà resta, e i tre legami sbagliati diventano ugualmente probabili.

::: definizione Coppia di Werner
Una **coppia di Werner** di fedeltà $F$ è la [miscela](unit:matrici-densita-e-canali-1) di $\ket{\Phi^+}$ con peso $F$ e degli altri tre stati di Bell con peso $\tfrac{1-F}3$ ciascuno. Con $F=\tfrac14$ è puro caso. È intrecciata quando $F>\tfrac12$.
:::

::: legge Fedeltà media del teletrasporto
Con una coppia che è una miscela di stati di Bell, di fedeltà $F$, la fedeltà media su tutti gli stati spediti è

$$\overline f=\frac{2F+1}3.$$

Senza coppie il massimo è $\tfrac23$. La coppia serve se $F>\tfrac12$.
:::

::: lettura Soglia di utilità di una coppia
{"w":420,"h":242,"items":[{"t":"line","p":[56.0,196.0,405.1,196.0],"c":"muted","w":1.4},{"t":"line","p":[56.0,196.0,56.0,36.0],"c":"muted","w":1.4},{"t":"line","p":[56.0,138.2,396.0,138.2],"c":"accent","w":2,"dash":"6 5","parte":"s"},{"t":"line","p":[56.0,182.7,396.0,49.3],"c":"force","w":3.4,"parte":"t"},{"t":"circle","p":[169.3,138.2,6],"c":"accent","parte":"s"},{"t":"circle","p":[396.0,49.3,6],"c":"force","parte":"t"},{"t":"line","p":[169.3,196.0,169.3,138.2],"c":"muted","w":1.4,"dash":"3 4"},{"t":"text","p":[56.0,214.0],"s":"0,25","size":14,"c":"muted"},{"t":"text","p":[169.3,214.0],"s":"0,5","size":14,"c":"muted"},{"t":"text","p":[282.7,214.0],"s":"0,75","size":14,"c":"muted"},{"t":"text","p":[396.0,214.0],"s":"1","size":14,"c":"muted"},{"t":"text","p":[34.0,187.7],"s":"1/2","size":14,"c":"muted"},{"t":"text","p":[34.0,143.2],"s":"2/3","size":14,"c":"muted"},{"t":"text","p":[34.0,54.3],"s":"1","size":14,"c":"muted"},{"t":"text","p":[394,124],"s":"senza coppia","size":14.5,"c":"accent","a":"end","parte":"s"},{"t":"text","p":[262,66],"s":"teletrasporto","size":15,"c":"force","a":"end","parte":"t"},{"t":"text","p":[398,232],"s":"fedeltà della coppia","size":14,"c":"muted","a":"end"}]}
---
$$\parte{t}{\overline f=\tfrac{2F+1}3}\;>\;\parte{s}{\tfrac23}\quad\Longleftrightarrow\quad F>\tfrac12$$

[t] $\overline f$ : la fedeltà media con la coppia, da $\tfrac12$ per un legame casuale a $1$ per uno perfetto
[s] $\tfrac23$ : misurare, telefonare la cifra e preparare di nuovo lo stato letto
:::

Il numero $\tfrac23$ è il termine di confronto di ogni esperimento. Un teletrasporto con fedeltà $0{,}80$ dimostra che fra i due luoghi c'era un legame; uno con fedeltà $0{,}60$ si poteva imitare con una telefonata.

**Da molte coppie a poche.** Ora il confronto fra elenchi diventa un circuito. Ada e Bruno hanno due coppie. Ciascuno applica una CNOT fra i propri due qubit, con la prima coppia come controllo, e misura il qubit della seconda.

::: metodo Distillazione dell'entanglement
1. Si prendono due coppie di Werner di fedeltà $F>\tfrac12$.
2. Ada applica una CNOT dalla prima alla seconda sul proprio lato, Bruno fa lo stesso sul suo.
3. Ciascuno misura il qubit della seconda coppia e telefona la cifra.
4. Cifre uguali: la prima coppia si tiene, e si rimescola il suo difetto. Cifre diverse: si buttano entrambe.
5. Si ripete con le coppie sopravvissute.
:::

::: legge Guadagno di un giro
Posto $g=\tfrac{1-F}3$, le cifre coincidono con probabilità $p$ e la coppia tenuta ha fedeltà $F'$:

$$p=F^2+2Fg+5g^2,\qquad F'=\frac{F^2+g^2}p.$$

Per $F$ compresa fra $\tfrac12$ e $1$ si ha sempre $F'>F$.
:::

Ogni giro consuma in media $\tfrac2p$ coppie per ognuna che restituisce. Partendo da $F=0{,}75$:

| Giri | $0$ | $1$ | $2$ | $3$ | $5$ | $7$ | $9$ |
|---|---|---|---|---|---|---|---|
| $F$ | $0{,}750$ | $0{,}788$ | $0{,}827$ | $0{,}864$ | $0{,}923$ | $0{,}961$ | $0{,}981$ |
| Coppie per ognuna | $1$ | $2{,}8$ | $7{,}3$ | $18$ | $101$ | $482$ | $2107$ |

Il costo è alto perché il rimescolamento, a ogni giro, trasforma errori di un tipo in errori di tutti i tipi. Le ricette successive lo evitano: alternano il controllo delle cifre a quello dei segni, e superano $0{,}98$ in quattro giri, con quaranta coppie al posto di duemila.

::: approfondimento Intreccio legato
La distillazione è del $1996$, di Bennett, Brassard, Popescu, Schumacher, Smolin e Wootters. Due anni dopo la famiglia Horodecki, padre e due figli, trovò stati di sistemi più grandi di due qubit che sono intrecciati eppure sterili: nessuna quantità di copie, porte locali e telefonate ne ricava una sola coppia buona. Fu chiamato entanglement **vincolato**. Il legame c'è, è costato qualcosa produrlo, e resta chiuso dentro. Per due qubit il caso è escluso: se sono intrecciati, si possono distillare.
:::

## Le dimostrazioni {#dimostrazione}

**La fedeltà media.** Con la coppia in $\ket{\Phi^+}$ arriva $\ket\psi$. Con gli altri stati di Bell arriva $\ket\psi$ con una $Z$, una $X$ o una $XZ$ in più, e la fedeltà è $z^2$, $x^2$ o $y^2$, dove $(x,y,z)$ è il punto di $\ket\psi$ sulla sfera. Su tutta la sfera i tre quadrati hanno la stessa media, e la loro somma è $1$: ciascuno vale $\tfrac13$. Quindi $\overline f=F+(1-F)\tfrac13=\tfrac{2F+1}3$, comunque sia ripartito il difetto. $\square$

**La strada del telefono.** Ada misura nella base $0,1$ e telefona la cifra, Bruno prepara $\ket0$ o $\ket1$. Con $P=\tfrac{1+z}2$ la fedeltà è $P^2+(1-P)^2=\tfrac{1+z^2}2$, in media $\tfrac23$. Nessuna altra misura fa meglio: lo provarono Serge Massar e Sandu Popescu nel $1995$. $\square$

**Il giro di distillazione.** Ogni stato di Bell si descrive con due cifre: $s$, che vale $1$ se il segno è sbagliato, e $c$, che vale $1$ se le cifre sono scambiate. Le due CNOT copiano lo scambio della prima coppia sulla seconda, e il segno della seconda sulla prima:

$$(s_1,c_1),(s_2,c_2)\ \longrightarrow\ (s_1\oplus s_2,\,c_1),\ (s_2,\,c_1\oplus c_2).$$

Le cifre lette sulla seconda coppia coincidono quando $c_1=c_2$. Se $c_1=c_2=0$ ciascuna coppia pesa $F+g$, se $c_1=c_2=1$ pesa $2g$: quindi $p=(F+g)^2+(2g)^2=F^2+2Fg+5g^2$. La coppia tenuta è giusta se inoltre $s_1=s_2$: due coppie perfette, peso $F^2$, oppure due con il solo segno sbagliato, peso $g^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Teletrasporto con fedeltà della coppia 0,8
Rispondi alla domanda iniziale.

**La media.** $\tfrac{2\cdot0{,}8+1}3=0{,}867$.

**Il confronto.** Il telefono da solo arriva a $0{,}667$: la coppia serve. Su cento stati verificati, uno per uno, la differenza è di venti riconosciuti in più.
:::

::: esempio Lettura di un esperimento
Un gruppo annuncia stati teletrasportati verso un satellite con fedeltà media $0{,}80$. Quale fedeltà avevano le coppie?

**Il calcolo.** $F=\tfrac{3\overline f-1}2=\tfrac{2{,}4-1}2=0{,}70$.

**La lettura.** Sopra $\tfrac12$, quindi legate. Questa stima attribuisce tutto il difetto alle coppie: una parte viene dalla misura di Ada e dalla sorgente, e le coppie erano migliori.
:::

::: esempio Calcolo di un giro di distillazione
Da $F=0{,}75$, calcola $p$ e $F'$. Quante coppie restano su mille?

**I pesi.** $g=\tfrac{0{,}25}3=0{,}0833$.

**Il giro.** $p=0{,}5625+0{,}1250+0{,}0347=0{,}7222$ e $F'=\tfrac{0{,}5625+0{,}0069}{0{,}7222}=0{,}7885$.

**Le coppie.** Mille coppie sono cinquecento confronti: ne restano in media $361$.
:::

```python Mezzo milione di coppie, giro dopo giro
import random

def mescola(s, c, rng):
    """Il difetto, se c'è, diventa uno dei tre a sorte."""
    return (0, 0) if (s, c) == (0, 0) else rng.choice([(1, 0), (0, 1), (1, 1)])

def giro(coppie, rng):
    tenute = []
    for (s1, c1), (s2, c2) in zip(coppie[::2], coppie[1::2]):
        if c1 == c2:                                   # le due cifre lette coincidono
            tenute.append(mescola(s1 ^ s2, c1, rng))
    return tenute

rng = random.Random(1)
F = formula = 0.75
coppie = [(0, 0) if rng.random() < F else rng.choice([(1, 0), (0, 1), (1, 1)]) for _ in range(500_000)]
print("giro   coppie   contata   formula")
for k in range(6):
    contata = coppie.count((0, 0)) / len(coppie)
    print(f"{k:4} {len(coppie):8}   {contata:.4f}    {formula:.4f}")
    g = (1 - formula) / 3
    formula = (formula**2 + g * g) / (formula**2 + 2 * formula * g + 5 * g * g)
    coppie = giro(coppie, rng)
>>> uscita
giro   coppie   contata   formula
   0   500000   0.7510    0.7500
   1   180984   0.7891    0.7885
   2    68819   0.8266    0.8270
   3    27302   0.8645    0.8635
   4    11434   0.8953    0.8959
   5     4979   0.9225    0.9231
```

Ogni riga ha circa un terzo delle coppie della precedente. La fedeltà sale piano, poi più in fretta quando gli errori diventano rari.

## Gli errori tipici {#errori}

::: errore Fedeltà del 50% creduta mediocre
Una coppia di Werner con $F=\tfrac12$ sembra buona a metà, e vale zero: due persone con un telefono la fabbricano da sole, preparando ciascuna il proprio qubit secondo cifre concordate. Il legame comincia oltre quel valore.
:::

::: errore Distillazione da coppie non intrecciate
Porte locali e telefonate trasformano legami esistenti, e sono incapaci di crearne. Partendo da $F\le\tfrac12$ nessuna ricetta porta una coppia di Werner oltre $\tfrac12$.
:::

::: errore Verifica su uno stato solo
Una linea che sbaglia soltanto i segni trasmette $\ket0$ e $\ket1$ senza difetti. Chi la controlla con quei due stati la dichiara perfetta. Servono stati in direzioni diverse della sfera, almeno uno per asse.
:::

## Esercizi {#esercizi}

::: esercizio Fedeltà media di tre coppie [base]
Calcola $\overline f$ per coppie con $F=0{,}95$, $0{,}60$ e $0{,}45$. Quali conviene usare?
>>> soluzione
**I valori.** $0{,}967$, $0{,}733$ e $0{,}633$.
---
**La scelta.** Le prime due superano $\tfrac23$. Con la terza è meglio misurare e telefonare.
:::

::: esercizio Requisito sulla coppia [base]
Un'applicazione richiede teletrasporti con fedeltà media almeno $0{,}99$. Quale fedeltà devono avere le coppie?
>>> soluzione
**Il calcolo.** $F\ge\tfrac{3\cdot0{,}99-1}2=0{,}985$.
---
**La lettura.** L'errore ammesso sulla coppia è una volta e mezza quello sul risultato: un terzo degli errori colpisce stati che non se ne accorgono.
:::

::: esercizio Distillazione di coppie già buone [medio]
Da $F=0{,}90$, calcola $p$ e $F'$ dopo un giro. Di quale fattore si riduce l'errore $1-F$? Quante coppie restano su mille?
>>> soluzione
**Il giro.** $g=0{,}0333$, $p=0{,}81+0{,}06+0{,}0056=0{,}8756$, $F'=\tfrac{0{,}8111}{0{,}8756}=0{,}9264$.
---
**L'errore.** Da $0{,}100$ a $0{,}0736$: quasi i tre quarti. Per errori piccoli il fattore tende a $\tfrac23$, perché il confronto scopre due tipi di difetto su tre e raddoppia il terzo.
---
**Le coppie.** $500\cdot0{,}8756\approx438$.
:::

::: esercizio Difetto di un tipo solo [medio]
Le coppie sono $\ket{\Phi^+}$ con probabilità $0{,}8$ e $\ket{\Phi^-}$ con probabilità $0{,}2$. Che cosa succede in un giro di distillazione senza rimescolare? E se prima Ada e Bruno applicano una $H$ ciascuno a ogni qubit?
>>> soluzione
**Senza $H$.** Nessuno scambio di cifre: le risposte coincidono sempre. I segni si sommano, e la coppia tenuta è giusta con probabilità $0{,}64+0{,}04=0{,}68$: peggio di prima.
---
**Con $H$.** $H\otimes H$ lascia $\ket{\Phi^+}$ com'è e porta $\ket{\Phi^-}$ in $\ket{\Psi^+}$: i segni sbagliati diventano scambi, che il confronto vede. Restano $\tfrac{0{,}64}{0{,}64+0{,}04}=0{,}941$.
---
**La lettura.** È il caso degli elenchi copiati male. Conoscere il tipo di errore vale più di un giro in più.
:::

::: esercizio Punti fermi della distillazione [avanzato]
Mostra che $F'-F$ ha lo stesso segno di $(1-F)(2F-1)(4F-1)$. Che cosa succede a una coppia con $F=0{,}4$, giro dopo giro?
>>> soluzione
**Il conto.** $p(F'-F)=F^2+g^2-F(F^2+2Fg+5g^2)$. Moltiplicando per $9$ e ponendo $3g=1-F$ si ottiene $9F^2+(1-F)^2-9F^3-6F^2(1-F)-5F(1-F)^2$.
---
**La scomposizione.** Sviluppando: $1-7F+14F^2-8F^3=(1-F)(2F-1)(4F-1)$. I tre punti fermi sono $\tfrac14$, $\tfrac12$ e $1$.
---
**Il caso $0{,}4$.** Fra $\tfrac14$ e $\tfrac12$ il segno è negativo: la fedeltà scende, e si ferma a $\tfrac14$, il puro caso. Insistere con materiale scadente lo peggiora. $\square$
:::

## Hai capito? {#domande}

::: domanda Significato della soglia due terzi
Un esperimento trasferisce stati con fedeltà media $0{,}64$. Che cosa dimostra?
(x) Nulla che una telefonata non potesse ottenere. | Misurare e preparare di nuovo arriva a $0{,}667$.
( ) Che la coppia era intrecciata, perché $0{,}64>0{,}5$. | Il confronto giusto è con $\tfrac23$.
( ) Che la misura di Ada era difettosa. | Potrebbe dipendere da molte altre parti.
:::

::: domanda Prezzo della distillazione
Perché la coppia sacrificata a ogni giro è indispensabile?
( ) Cede alla prima la propria parte di legame. | I legami restano separati, e si scopre soltanto dove mancano.
( ) Serve a teletrasportare la prima. | Nessuno stato viene trasferito.
(x) Raccoglie lo scambio della prima coppia, e si può leggere senza rovinare quella che si tiene. | La prima coppia non si può misurare direttamente senza scioglierla.
:::

::: domanda Coppie di fedeltà 0,45
Ada e Bruno hanno un milione di coppie di Werner con $F=0{,}45$. Quante coppie buone possono ricavarne?
( ) Circa $450\,000$. | La fedeltà non conta le coppie perfette nascoste fra le altre.
(x) Nessuna. | Sotto $\tfrac12$ manca il legame, e porte locali e telefonate non lo creano.
( ) Poche, dopo molti giri. | Ogni giro le peggiora.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La fedeltà è la probabilità di ritrovare lo stato voluto, $\bra\psi\rho\ket\psi$.
- Con una coppia di fedeltà $F$ il teletrasporto ha in media $\tfrac{2F+1}3$; senza coppia il massimo è $\tfrac23$.
- Una coppia di Werner serve, ed è intrecciata, quando $F>\tfrac12$.
- La distillazione sacrifica una coppia per controllarne un'altra: meno coppie, migliori.
- Il confronto vede gli scambi e ignora i segni; alternare i due controlli risparmia molte coppie.
:::

**Prima di questa lezione**: [Teletrasporto di uno stato](unit:teletrasporto-e-codifica-superdensa-2); [Stati misti e matrice densità](unit:matrici-densita-e-canali-1).

**Dopo questa lezione**: [Scambio di entanglement e ripetitori](unit:teletrasporto-e-codifica-superdensa-4).

**Per approfondire**: C. H. Bennett e altri, «Purification of noisy entanglement and faithful teleportation via noisy channels», *Physical Review Letters*, 1996; D. Deutsch e altri, «Quantum privacy amplification and the security of quantum cryptography over noisy channels», *Physical Review Letters*, 1996; M. Horodecki, P. Horodecki, R. Horodecki, «Mixed-state entanglement and distillation: is there a bound entanglement in nature?», *Physical Review Letters*, 1998.
