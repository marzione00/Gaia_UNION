---
unit: teletrasporto-e-codifica-superdensa-4
titolo: Scambio di entanglement e ripetitori
sottotitolo: Due qubit che non si sono mai incontrati diventano una coppia, e una linea di mille chilometri diventa possibile
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Perdite in una fibra di mille chilometri
Una buona fibra ottica perde un fotone su due ogni quindici chilometri. Dopo cento chilometri ne arriva uno su cento, dopo mille uno su cento miliardi di miliardi. Una sorgente che tentasse senza sosta, aspettando ogni volta la risposta, consegnerebbe la sua prima coppia in sedici miliardi di anni, più dell'età dell'universo. Le reti ordinarie hanno la stessa fibra e funzionano. Dov'è la differenza?
:::

Ogni ottanta chilometri una rete ordinaria ha un **amplificatore**, che legge il segnale stanco e ne fa molte copie fresche. Su uno stato quantistico quell'apparecchio è [proibito](unit:misura-e-regola-di-born-4): copiare è la sola cosa che non si può fare. Serve un ripetitore di altra natura, che allunghi il legame senza toccare ciò che vi passerà.

## L'idea in parole {#idea}

::: idea Otto dadi sul tavolo
Si devono ottenere otto sei. Un giocatore lancia ogni volta tutti e otto i dadi, e aspetta che escano insieme: in media gli servono $1\,680\,000$ lanci. Un secondo giocatore lascia sul tavolo i dadi che già mostrano sei e rilancia soltanto gli altri. Finisce in circa quindici lanci.
:::

Un fotone che deve attraversare otto tratti di fila è il primo giocatore. Dividere la linea in otto tratti, con una **memoria** a ogni stazione che conserva i successi, è il secondo. Alla fine gli otto legami brevi si uniscono in uno lungo.

L'analogia ha due limiti.

- Un dado sul tavolo resta un sei per sempre. Un qubit in memoria [si deteriora](unit:matrici-densita-e-canali-4), e ha un tempo entro cui va usato.
- Otto sei si contano e basta. Otto coppie vanno **unite**, e a ogni unione si sommano i loro difetti.

## L'esperimento guidato {#esperimento}

In alto la linea fra Ada e Bruno, con le sue stazioni. Sotto, l'attesa media per una coppia al variare della distanza: la scala verticale va a salti di mille volte. La curva grigia è un tratto solo.

::: previsione Mille chilometri in otto tratti
Con un tratto solo servono $5\cdot10^{17}$ secondi per una coppia. La stessa fibra viene divisa in otto tratti uguali, con memorie perfette. Quanto si aspetta, in media?
( ) Un ottavo: due miliardi di anni.
( ) Circa un anno.
( ) Circa un'ora.
(x) Circa mezzo secondo.
>>> esito
Mezzo secondo, un miliardo di miliardi di volte meno. La fibra è la stessa e i fotoni pure: è cambiato il modo di contare i fallimenti. Prima un solo fotone doveva superare otto ostacoli di seguito, ora ogni ostacolo viene superato per conto proprio.
:::

::: laboratorio trasporto
{"vista":"catena","km":1000,"tratti":8,"F":0.98,"scelte":[{"nome":"Milano – Napoli, 750 km","km":750},{"nome":"mille chilometri","km":1000},{"nome":"fra due città, 200 km","km":200}]}
---
Su mille chilometri parti da un tratto e raddoppia: quando l'attesa scende sotto un secondo? E la fedeltà finale? Cerca un numero di tratti che tenga insieme tutte e due le cose, prima con fedeltà $0{,}98$ per tratto, poi con $0{,}995$.
:::

Con $32$ tratti la coppia arriva in due millesimi di secondo, e la sua fedeltà è scesa a $0{,}57$: quasi inutile. La velocità si compra con la qualità.

## Il formalismo {#formalismo}

**Unire due legami.** Ada tiene il qubit $3$, legato al qubit $2$ di una stazione intermedia. La stazione possiede anche il qubit $1$, legato allo $0$ di Bruno. Se la stazione [teletrasporta](unit:teletrasporto-e-codifica-superdensa-2) a Bruno il suo qubit $2$, usando la coppia $1,0$, trasferisce anche il legame con Ada.

::: legge Scambio di entanglement
Due coppie di Bell $\ket{\Phi^+}_{32}\ket{\Phi^+}_{10}$, con una misura di Bell sui qubit $2$ e $1$, lasciano i qubit $3$ e $0$ in uno stato di Bell. Le due cifre lette dicono quale. Dopo la correzione $Z^{m_2}X^{m_1}$ sul qubit $0$ lo stato è $\ket{\Phi^+}_{30}$.
:::

::: lettura Due legami brevi, uno lungo
{"w":436,"h":198,"items":[{"t":"poly","pts":[[50.0,52.0],[52.5,55.5],[55.0,57.0],[57.5,55.5],[60.0,52.0],[62.5,48.5],[65.0,47.0],[67.5,48.5],[70.0,52.0],[72.5,55.5],[75.0,57.0],[77.5,55.5],[80.0,52.0],[82.5,48.5],[85.0,47.0],[87.5,48.5],[90.0,52.0],[92.5,55.5],[95.0,57.0],[97.5,55.5],[100.0,52.0],[102.5,48.5],[105.0,47.0],[107.5,48.5],[110.0,52.0],[112.5,55.5],[115.0,57.0],[117.5,55.5],[120.0,52.0],[122.5,48.5],[125.0,47.0],[127.5,48.5],[130.0,52.0],[132.5,55.5],[135.0,57.0],[137.5,55.5],[140.0,52.0],[142.5,48.5],[145.0,47.0],[147.5,48.5],[150.0,52.0],[152.5,55.5],[155.0,57.0],[157.5,55.5],[160.0,52.0],[162.5,48.5],[165.0,47.0],[167.5,48.5],[170.0,52.0],[172.5,55.5],[175.0,57.0],[177.5,55.5],[180.0,52.0],[182.5,48.5],[185.0,47.0],[187.5,48.5],[190.0,52.0]],"c":"force","w":2,"parte":"a"},{"t":"poly","pts":[[246.0,52.0],[248.5,55.5],[251.0,57.0],[253.5,55.5],[256.0,52.0],[258.5,48.5],[261.0,47.0],[263.5,48.5],[266.0,52.0],[268.5,55.5],[271.0,57.0],[273.5,55.5],[276.0,52.0],[278.5,48.5],[281.0,47.0],[283.5,48.5],[286.0,52.0],[288.5,55.5],[291.0,57.0],[293.5,55.5],[296.0,52.0],[298.5,48.5],[301.0,47.0],[303.5,48.5],[306.0,52.0],[308.5,55.5],[311.0,57.0],[313.5,55.5],[316.0,52.0],[318.5,48.5],[321.0,47.0],[323.5,48.5],[326.0,52.0],[328.5,55.5],[331.0,57.0],[333.5,55.5],[336.0,52.0],[338.5,48.5],[341.0,47.0],[343.5,48.5],[346.0,52.0],[348.5,55.5],[351.0,57.0],[353.5,55.5],[356.0,52.0],[358.5,48.5],[361.0,47.0],[363.5,48.5],[366.0,52.0],[368.5,55.5],[371.0,57.0],[373.5,55.5],[376.0,52.0],[378.5,48.5],[381.0,47.0],[383.5,48.5],[386.0,52.0]],"c":"force","w":2,"parte":"a"},{"t":"rect","p":[184,28,68,48],"c":"accent","r":6,"vuoto":true,"parte":"m"},{"t":"text","p":[218,20],"s":"misura di Bell","size":14.5,"c":"accent","parte":"m"},{"t":"circle","p":[40,52,9],"c":"force","parte":"a"},{"t":"circle","p":[200,52,9],"c":"force","parte":"a"},{"t":"circle","p":[236,52,9],"c":"force","parte":"a"},{"t":"circle","p":[396,52,9],"c":"force","parte":"a"},{"t":"poly","pts":[[50.0,150.0],[52.5,153.5],[54.9,155.0],[57.4,153.5],[59.9,150.0],[62.4,146.5],[64.8,145.0],[67.3,146.5],[69.8,150.0],[72.2,153.5],[74.7,155.0],[77.2,153.5],[79.6,150.0],[82.1,146.5],[84.6,145.0],[87.1,146.5],[89.5,150.0],[92.0,153.5],[94.5,155.0],[96.9,153.5],[99.4,150.0],[101.9,146.5],[104.4,145.0],[106.8,146.5],[109.3,150.0],[111.8,153.5],[114.2,155.0],[116.7,153.5],[119.2,150.0],[121.6,146.5],[124.1,145.0],[126.6,146.5],[129.1,150.0],[131.5,153.5],[134.0,155.0],[136.5,153.5],[138.9,150.0],[141.4,146.5],[143.9,145.0],[146.4,146.5],[148.8,150.0],[151.3,153.5],[153.8,155.0],[156.2,153.5],[158.7,150.0],[161.2,146.5],[163.6,145.0],[166.1,146.5],[168.6,150.0],[171.1,153.5],[173.5,155.0],[176.0,153.5],[178.5,150.0],[180.9,146.5],[183.4,145.0],[185.9,146.5],[188.4,150.0],[190.8,153.5],[193.3,155.0],[195.8,153.5],[198.2,150.0],[200.7,146.5],[203.2,145.0],[205.6,146.5],[208.1,150.0],[210.6,153.5],[213.1,155.0],[215.5,153.5],[218.0,150.0],[220.5,146.5],[222.9,145.0],[225.4,146.5],[227.9,150.0],[230.4,153.5],[232.8,155.0],[235.3,153.5],[237.8,150.0],[240.2,146.5],[242.7,145.0],[245.2,146.5],[247.6,150.0],[250.1,153.5],[252.6,155.0],[255.1,153.5],[257.5,150.0],[260.0,146.5],[262.5,145.0],[264.9,146.5],[267.4,150.0],[269.9,153.5],[272.4,155.0],[274.8,153.5],[277.3,150.0],[279.8,146.5],[282.2,145.0],[284.7,146.5],[287.2,150.0],[289.6,153.5],[292.1,155.0],[294.6,153.5],[297.1,150.0],[299.5,146.5],[302.0,145.0],[304.5,146.5],[306.9,150.0],[309.4,153.5],[311.9,155.0],[314.4,153.5],[316.8,150.0],[319.3,146.5],[321.8,145.0],[324.2,146.5],[326.7,150.0],[329.2,153.5],[331.6,155.0],[334.1,153.5],[336.6,150.0],[339.1,146.5],[341.5,145.0],[344.0,146.5],[346.5,150.0],[348.9,153.5],[351.4,155.0],[353.9,153.5],[356.4,150.0],[358.8,146.5],[361.3,145.0],[363.8,146.5],[366.2,150.0],[368.7,153.5],[371.2,155.0],[373.6,153.5],[376.1,150.0],[378.6,146.5],[381.1,145.0],[383.5,146.5],[386.0,150.0]],"c":"force2","w":2,"parte":"b"},{"t":"circle","p":[40,150,9],"c":"force2","parte":"b"},{"t":"circle","p":[396,150,9],"c":"force2","parte":"b"},{"t":"arrow","p":[218,84,218,126],"c":"muted","w":2},{"t":"text","p":[40,186],"s":"Ada","size":15,"c":"muted"},{"t":"text","p":[218,186],"s":"stazione","size":15,"c":"muted"},{"t":"text","p":[396,186],"s":"Bruno","size":15,"c":"muted"},{"t":"text","p":[236,112],"s":"due cifre a Bruno","size":14,"c":"muted","a":"start"}]}
---
$$\parte{m}{\bra{m_2m_1}H_2C_{21}}\;\parte{a}{\ket{\Phi^+}_{32}\ket{\Phi^+}_{10}}=\tfrac12\;X^{m_1}Z^{m_2}\,\parte{b}{\ket{\Phi^+}_{30}}$$

[a] le due coppie : Ada con la stazione, la stazione con Bruno
[m] la misura di Bell : sui due qubit della stazione, che si sacrificano
[b] $\ket{\Phi^+}_{30}$ : Ada con Bruno, che non si sono mai scambiati nulla
:::

I qubit $3$ e $0$ potevano essere nati da sorgenti diverse, in città diverse. Il legame si crea misurando **altri** due qubit.

::: definizione Attenuazione di una fibra
Un fotone supera $L$ chilometri di fibra con probabilità

$$T=10^{-\alpha L/10},$$

dove $\alpha$ è l'attenuazione in decibel per chilometro: circa $0{,}2$ per le fibre migliori, alla lunghezza d'onda delle telecomunicazioni.
:::

Dividere $L$ in $n$ tratti porta ogni tratto a $T^{1/n}$. L'esponente, che era il guaio, si divide per $n$.

::: metodo Linea con ripetitori quantistici
1. Si divide la linea in $n$ tratti, con una stazione a ogni giunzione e due memorie per stazione.
2. Ogni tratto tenta di creare la propria coppia, e riprova finché riesce. Chi ha finito conserva.
3. Quando i tratti sono pronti, le stazioni fanno le misure di Bell e mandano le cifre a Bruno.
4. Bruno somma tutte le cifre modulo $2$ e applica una sola correzione.
5. Se la fedeltà è scesa troppo, si [distilla](unit:teletrasporto-e-codifica-superdensa-3) prima di unire ancora.
:::

::: legge Tentativi di n tratti con memoria
Se ogni tratto riesce con probabilità $p$ a ogni giro, il numero medio di giri finché tutti e $n$ sono pronti è, per $p$ piccola,

$$\frac1p\Bigl(1+\tfrac12+\tfrac13+\dots+\tfrac1n\Bigr).$$

Senza memorie sarebbe $\tfrac1{p^n}$.
:::

Un giro dura quanto la luce impiega a percorrere il tratto, perché bisogna sapere se il fotone è arrivato: $\tfrac{L/n}{200\,000}$ secondi, con $L$ in chilometri.

::: legge Fedeltà di una catena
Unendo $n$ [coppie di Werner](unit:teletrasporto-e-codifica-superdensa-3) di fedeltà $F$ con misure perfette si ottiene una coppia di Werner di fedeltà

$$F_n=\frac14+\frac34\Bigl(\frac{4F-1}3\Bigr)^n.$$
:::

Ecco mille chilometri, con fedeltà $0{,}98$ per tratto e memorie perfette:

| Tratti | Fotoni che passano un tratto | Attesa media | Fedeltà finale |
|---|---|---|---|
| $1$ | $10^{-20}$ | $16$ miliardi di anni | $0{,}980$ |
| $2$ | $10^{-10}$ | $434$ giorni | $0{,}961$ |
| $4$ | $10^{-5}$ | $4$ minuti | $0{,}923$ |
| $8$ | $0{,}3\%$ | $0{,}54$ secondi | $0{,}854$ |
| $16$ | $5{,}6\%$ | $18$ millisecondi | $0{,}737$ |
| $32$ | $24\%$ | $2{,}4$ millisecondi | $0{,}566$ |

::: approfondimento Stato delle realizzazioni
Lo scambio di entanglement fu osservato nel $1998$. Una linea completa, con memorie abbastanza longeve e misure abbastanza precise da battere la fibra diretta su lunghe distanze, alla fine del $2026$ manca ancora. Ne esistono i pezzi: nel $2021$ a Delft tre nodi con difetti del diamante sono stati collegati in una piccola rete, e nel $2024$ tre gruppi, in Cina, negli Stati Uniti e nei Paesi Bassi, hanno intrecciato memorie distanti attraverso le fibre già posate sotto le città. Un'altra via evita la fibra. Nel $2017$ il satellite Micius ha distribuito coppie fra due stazioni lontane $1200$ chilometri: nel vuoto la luce si allarga e non viene assorbita, e le perdite crescono con il quadrato della distanza invece che esponenzialmente.
:::

## Le dimostrazioni {#dimostrazione}

**Lo scambio.** Scriviamo la prima coppia come $\tfrac1{\sqrt2}(\ket0_3\ket0_2+\ket1_3\ket1_2)$. Per l'[identità del teletrasporto](unit:teletrasporto-e-codifica-superdensa-2), letture $m_2m_1$ sui qubit $2$ e $1$ trasformano lo stato $\ket\psi_2$ in $\tfrac12X^{m_1}Z^{m_2}\ket\psi_0$. La trasformazione è lineare, quindi agisce su ciascuno dei due termini:

$$\tfrac12X^{m_1}Z^{m_2}\,\tfrac1{\sqrt2}\bigl(\ket0_3\ket0_0+\ket1_3\ket1_0\bigr)=\tfrac12X^{m_1}Z^{m_2}\ket{\Phi^+}_{30}.\qquad\square$$

**I giri.** La probabilità che un tratto sia pronto entro $k$ giri è $1-(1-p)^k$, quella che lo siano tutti è $(1-(1-p)^k)^n$. Il numero medio di giri è la somma, per $k\ge0$, della probabilità di essere ancora in attesa. Per $p$ piccola la si vede a tappe: con $n$ tratti in gara il primo finisce in media dopo $\tfrac1{np}$ giri, il secondo dopo altri $\tfrac1{(n-1)p}$, e così via fino all'ultimo, che da solo ne chiede $\tfrac1p$. La somma è quella scritta. $\square$

**La fedeltà.** Una coppia di Werner è una coppia perfetta che ha attraversato un [canale che perde lo stato](unit:matrici-densita-e-canali-3): le tre direzioni della sfera si accorciano del fattore $\lambda=\tfrac{4F-1}3$. Unire due coppie mette in fila i due canali, e i fattori si moltiplicano. Dopo $n$ tratti $\lambda_n=\lambda^n$, e $F_n=\tfrac{1+3\lambda_n}4$. $\square$

## Esempi svolti {#esempi}

::: esempio Linea di duecento chilometri
Confronta l'attesa con un tratto solo e con due tratti da cento chilometri.

**Un tratto.** $T=10^{-4}$: diecimila giri da un millisecondo, $10$ secondi.

**Due tratti.** $p=10^{-2}$, circa $\tfrac{1{,}5}{0{,}01}=150$ giri da mezzo millisecondo: $0{,}075$ secondi.

**La lettura.** Una sola stazione guadagna un fattore $130$. A cinquanta chilometri il guadagno sarebbe quasi nullo: i ripetitori servono dove la fibra perde molto.
:::

::: esempio Lunghezza massima di una catena
Ogni tratto ha $F=0{,}98$. Quanti se ne possono unire prima che la coppia finale smetta di essere intrecciata?

**Il fattore.** $\lambda=\tfrac{4\cdot0{,}98-1}3=0{,}9733$.

**La condizione.** $F_n>\tfrac12$ equivale a $\lambda^n>\tfrac13$, cioè $n<\tfrac{\ln3}{-\ln0{,}9733}=40{,}6$: quaranta tratti.
:::

::: esempio Somma delle cifre
Quattro tratti, tre stazioni. Le letture $m_2m_1$ sono $10$, $11$ e $01$. Quale correzione applica Bruno?

**La somma.** Cifra per cifra, modulo $2$: $1\oplus1\oplus0=0$ per i segni, $0\oplus1\oplus1=0$ per gli scambi.

**La correzione.** Nessuna. Le stazioni possono misurare in qualunque ordine, anche tutte insieme: $X$ e $Z$ si riordinano a meno di un segno.
:::

```python Attesa media, contata e calcolata
import random
from math import comb, log

def giri(p, n):
    """Formula esatta: il massimo di n attese indipendenti."""
    return sum((-1) ** (k + 1) * comb(n, k) / (1 - (1 - p) ** k) for k in range(1, n + 1))

def attesa(p, rng):
    return 1 + int(log(1 - rng.random()) / log(1 - p))

rng = random.Random(4)
L = 1000
print("tratti      p       giri contati  calcolati   secondi     F finale")
for n in (4, 8, 16, 32):
    p = 10 ** (-0.02 * L / n)
    contati = sum(max(attesa(p, rng) for _ in range(n)) for _ in range(20_000)) / 20_000
    esatti = giri(p, n)
    F = 0.25 + 0.75 * ((4 * 0.98 - 1) / 3) ** n
    print(f"{n:4}   {p:.2e}   {contati:11.1f}  {esatti:10.1f}   {esatti * L / n / 2e5:8.4f}   {F:8.3f}")
>>> uscita
tratti      p       giri contati  calcolati   secondi     F finale
   4   1.00e-05      208957.5    208332.8   260.4160      0.923
   8   3.16e-03         859.0       858.6     0.5366      0.854
  16   5.62e-02          58.9        58.9     0.0184      0.737
  32   2.37e-01          15.5        15.5     0.0024      0.566
```

Il conteggio su ventimila prove segue la formula entro l'uno per cento circa.

## Gli errori tipici {#errori}

::: errore Amplificatore di fotoni
Un amplificatore laser produce fotoni uguali a quello in ingresso e ne aggiunge alcuni spontanei, a caso: è il modo in cui la natura rispetta il divieto di copiare. Gli stati ne escono rovinati sempre quanto basta.
:::

::: errore Stazioni senza memoria
Dividere la fibra e pretendere che tutti i tratti riescano **nello stesso istante** riporta a $p^n$, cioè alla fibra intera. Il guadagno sta tutto nelle memorie.
:::

::: errore Stazione che ascolta
La stazione misura un legame e legge due cifre a caso. Dello stato che poi verrà teletrasportato da Ada a Bruno non passa nulla per le sue mani. Una stazione disonesta può guastare le coppie, e Ada e Bruno se ne accorgono controllandone alcune.
:::

## Esercizi {#esercizi}

::: esercizio Fotoni all'arrivo [base]
Con $\alpha=0{,}2$ decibel per chilometro, quale frazione dei fotoni supera $50$, $100$ e $300$ chilometri? Dopo quanti chilometri ne resta la metà?
>>> soluzione
**Le frazioni.** $10^{-1}$, $10^{-2}$, $10^{-6}$.
---
**La metà.** $10^{-0{,}02L}=\tfrac12$ dà $L=\tfrac{\log_{10}2}{0{,}02}=15{,}05$ chilometri.
:::

::: esercizio Due tratti con probabilità un decimo [base]
Due tratti riescono ciascuno con probabilità $0{,}1$ a giro. Quanti giri servono in media con le memorie, e quanti senza?
>>> soluzione
**Senza memorie.** Devono riuscire insieme: $\tfrac1{0{,}01}=100$ giri.
---
**Con le memorie.** La formula approssimata dà $\tfrac{1{,}5}{0{,}1}=15$. Quella esatta, $\tfrac2{0{,}1}-\tfrac1{1-0{,}81}=20-5{,}26=14{,}7$.
:::

::: esercizio Catena di quattro tratti [medio]
Quattro coppie di Werner con $F=0{,}95$ vengono unite. Qual è la fedeltà finale? Qual è la fedeltà media di un teletrasporto fatto con quella coppia?
>>> soluzione
**Il fattore.** $\lambda=\tfrac{2{,}8}3=0{,}9333$, e $\lambda^4=0{,}7588$.
---
**La coppia.** $F_4=\tfrac{1+3\cdot0{,}7588}4=0{,}819$.
---
**Il teletrasporto.** $\tfrac{2\cdot0{,}819+1}3=0{,}879$.
:::

::: esercizio Durata richiesta a una memoria [medio]
Otto tratti da $125$ chilometri: in media servono $859$ giri da $0{,}625$ millisecondi. Quanto deve durare una memoria perché il primo tratto pronto aspetti l'ultimo? Il primo è pronto in media dopo $\tfrac1{8p}$ giri, con $p=0{,}00316$.
>>> soluzione
**Il primo.** $\tfrac1{8\cdot0{,}00316}\approx40$ giri.
---
**L'attesa.** $859-40\approx819$ giri, circa $0{,}51$ secondi.
---
**La lettura.** Serve un tempo di coerenza di molti secondi, per perdere poco in mezzo secondo. Gli ioni e certi atomi lo raggiungono, i qubit superconduttori restano lontani.
:::

::: esercizio Numero migliore di tratti [avanzato]
Mostra che l'attesa su una linea di lunghezza fissa diminuisce sempre, all'aumentare di $n$, finché $T^{1/n}$ è piccola. Poi trova quanti tratti conviene usare se la fedeltà finale deve restare almeno $0{,}90$ e ogni tratto ha $F=0{,}995$.
>>> soluzione
**L'attesa.** Vale circa $\tfrac{L}{nv}\,T^{-1/n}\,H_n$, con $H_n=1+\tfrac12+\dots+\tfrac1n$. Il primo fattore cala come $\tfrac1n$, il secondo cala, il terzo cresce come $\ln n$: vincono i primi due.
---
**Il vincolo.** $\lambda=0{,}99333$. Serve $\tfrac{1+3\lambda^n}4\ge0{,}90$, cioè $\lambda^n\ge0{,}86667$ e $n\le\tfrac{\ln0{,}86667}{\ln0{,}99333}=21{,}4$.
---
**La scelta.** Ventuno tratti: tanti quanti la qualità ne permette. Il numero delle stazioni lo decide la fedeltà, e il tempo segue. $\square$
:::

## Hai capito? {#domande}

::: domanda Ragione del guadagno
Perché una linea divisa in tratti con memorie è tanto più veloce di una fibra intera?
( ) La luce percorre tratti più corti in meno tempo. | È vero, e spiega soltanto un fattore $n$.
(x) Ogni tratto riprova per conto suo, e un fallimento altrove lascia intatto ciò che è già riuscito. | Le probabilità smettono di moltiplicarsi.
( ) Le stazioni rinforzano i fotoni indeboliti. | Un fotone c'è o manca: indebolito vuol dire meno probabile.
:::

::: domanda Funzione della misura centrale
Una stazione misura i suoi due qubit uno alla volta nella base $0,1$, invece di fare una misura di Bell. Che cosa resta ad Ada e Bruno?
( ) Una coppia di Bell, da correggere. | Serviva una domanda sui due qubit insieme.
( ) Una coppia di fedeltà $0{,}75$. | Le cifre note non formano alcun legame quantistico.
(x) Due qubit con cifre note e nessun legame. | Ogni lettura scioglie la sua coppia.
:::

::: domanda Limite al numero delle stazioni
Su una linea di mille chilometri, che cosa impedisce di mettere una stazione ogni chilometro?
( ) Il teorema di non clonazione. | Vieta le copie, e qui nessuno copia.
(x) I difetti di mille unioni: la fedeltà finale scenderebbe a $\tfrac14$. | Con $F=0{,}98$ il legame sparisce dopo quaranta tratti.
( ) L'attesa ricomincerebbe a crescere. | Continua a diminuire, finché i tratti perdono qualcosa.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una misura di Bell su due metà di coppie diverse lega le altre due metà, per quanto lontane.
- La fibra perde i fotoni in modo esponenziale: $10^{-20}$ su mille chilometri.
- Tratti brevi e memorie trasformano un prodotto di probabilità in un'attesa del più lento.
- Ogni unione moltiplica i difetti: $F_n=\tfrac14+\tfrac34\lambda^n$.
- Il numero dei tratti è un compromesso fra velocità e fedeltà, e la distillazione lo sposta.
:::

**Prima di questa lezione**: [Fedeltà e distillazione](unit:teletrasporto-e-codifica-superdensa-3); [Canali quantistici](unit:matrici-densita-e-canali-3).

**Dopo questa lezione**: [Protocollo BB84](unit:distribuzione-di-chiavi-bb84-1).

**Per approfondire**: H.-J. Briegel, W. Dür, J. I. Cirac, P. Zoller, «Quantum repeaters: the role of imperfect local operations in quantum communication», *Physical Review Letters*, 1998; S. Wehner, D. Elkouss, R. Hanson, «Quantum internet: a vision for the road ahead», *Science*, 2018; J. Yin e altri, «Satellite-based entanglement distribution over 1200 kilometers», *Science*, 2017.
