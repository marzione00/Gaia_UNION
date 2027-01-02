---
unit: doppia-fenditura-e-ampiezze-2
titolo: Somma delle ampiezze
sottotitolo: Tre regole per qualunque numero di strade
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Interferenza nelle lamine sottili
Una bolla di sapone diventa sottile in cima, e un attimo prima di scoppiare lì compare una macchia nera. L'acqua saponata c'è ancora: la bolla è intera. Eppure in quel punto non riflette più nulla. Ognuna delle due facce della pellicola, da sola, riflette il $2\%$ della luce. Come fanno due specchi deboli, messi insieme, a diventare nessuno specchio?
:::

La luce che torna indietro ha due strade: la faccia davanti e la faccia dietro. Sono strade che portano allo stesso finale, e nella lezione precedente abbiamo visto che cosa succede in questi casi. Qui scriviamo le regole una volta per tutte, per due strade, per otto, per diecimila.

## L'idea in parole {#idea}

::: idea Un passo per ogni strada
Immagina di camminare in un campo. Per ogni strada possibile fai un passo, lungo quanto è facile quella strada, nella direzione indicata da una lancetta che gira mentre la strada si allunga. Alla fine guardi quanto sei lontano dal punto di partenza. La probabilità è il **quadrato** di quella distanza. Se i passi vanno tutti nella stessa direzione arrivi lontano. Se girano in tondo ti ritrovi dov'eri, con tutta la fatica fatta.
:::

Ogni passo è una freccia nel piano: è l'immagine che Richard Feynman scelse per spiegare la luce a chi non conosce i numeri complessi, e i numeri complessi sono esattamente queste frecce.

L'analogia ha due limiti.

- Chi cammina percorre i passi uno dopo l'altro. Le strade contribuiscono tutte insieme, e l'ordine in cui si mettono in fila le frecce è indifferente.
- Di un camminatore si vede dove si trova a metà. Le frecce intermedie servono al conto, e nessuno strumento le mostra.

## L'esperimento guidato {#esperimento}

Ogni strada ha una freccia della stessa lunghezza, e ognuna è girata di un angolo $\varphi$ rispetto alla precedente. Le lunghezze sono scelte in modo che, con le frecce tutte allineate, la probabilità sia $1$.

::: previsione Tre ampiezze sfasate di 120 gradi
Le strade sono tre, e la fase fra una e la seguente è $120°$. Da sola, ogni strada darebbe $\tfrac19$. Quanto danno insieme?
( ) $\tfrac13$
( ) $1$
( ) $\tfrac19$
(x) $0$
>>> esito
Tre passi uguali, girando ogni volta di un terzo di giro, disegnano un triangolo e riportano alla partenza. Lo stesso vale per otto strade a $45°$, che disegnano un ottagono.
:::

::: laboratorio fenditure
{"vista":"frecce","strade":3,"fase":60}
---
Porta la fase a $120°$ e verifica il triangolo. Poi aumenta il numero di strade: il picco attorno a $0°$ si allarga o si stringe? Per quale fase quattro strade si annullano la prima volta?
:::

Con molte strade basta una fase piccola per annullare tutto. Otto strade si spengono già a $45°$, due soltanto a $180°$. È il motivo per cui un reticolo di migliaia di righe separa i colori molto meglio di due fenditure.

## Il formalismo {#formalismo}

::: legge Regole di composizione delle ampiezze
**Prima.** Lungo una strada fatta di tappe, le ampiezze delle tappe si **moltiplicano**.

**Seconda.** Se più strade portano allo stesso finale, e nulla registra quale è stata percorsa, le loro ampiezze si **sommano**, e la probabilità è il quadrato del modulo della somma.

**Terza.** Finali che si possono distinguere, anche solo in linea di principio, si trattano come eventi separati: si sommano le **probabilità**.
:::

::: lettura Dalla coda alla punta
{"w":440,"h":204,"items":[{"t":"arrow","p":[46,168,124.0,168.0],"c":"accent","w":2.8,"parte":"a"},{"t":"arrow","p":[124.0,168.0,188.7,124.4],"c":"accent","w":2.8,"parte":"a"},{"t":"arrow","p":[188.7,124.4,217.9,52.1],"c":"accent","w":2.8,"parte":"a"},{"t":"arrow","p":[46,168,217.9,52.1],"c":"force","w":3.6,"parte":"s"},{"t":"line","p":[124.0,168.0,176.0,168.0],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[160.0,168.0],[160.0,166.7],[159.9,165.3],[159.8,164.0],[159.6,162.7],[159.4,161.4],[159.1,160.1],[158.8,158.8],[158.4,157.5],[158.0,156.2],[157.6,155.0],[157.0,153.7],[156.5,152.5],[155.9,151.3],[155.3,150.1],[154.6,149.0],[153.8,147.9]],"c":"force2","w":2,"parte":"f"},{"t":"text","p":[172.0,157.0],"s":"φ","size":17,"c":"force2","i":true,"parte":"f"},{"t":"text","p":[86,188],"s":"una strada","size":14.5,"c":"accent","parte":"a"},{"t":"text","p":[96,96],"s":"la somma","size":15,"c":"force","parte":"s"},{"t":"circle","p":[46,168,4],"c":"ax"},{"t":"rect","p":[322,70,74,74],"c":"force","vuoto":true,"w":2.4,"parte":"q"},{"t":"text","p":[359,112],"s":"P","size":20,"c":"force","i":true,"parte":"q"},{"t":"text","p":[359,166],"s":"il suo quadrato","size":14.5,"c":"force","parte":"q"}]}
---
$$\parte{q}{P}=\Bigl|\parte{s}{\sum_k}\,\parte{a}{a_k}\Bigr|^2,\qquad a_k=|a_k|\,e^{i\parte{f}{\varphi_k}}$$

[a] $a_k$ : una strada: la lunghezza dice quanto è facile, la direzione è la fase
[f] $\varphi$ : quanto gira la lancetta fra una strada e la seguente
[s] la somma : dalla partenza all'arrivo, saltando le tappe
[q] $P$ : l'area del quadrato costruito sulla somma
:::

La fase di una strada lunga $\ell$ è $\varphi=2\pi\tfrac\ell\lambda$: un giro per ogni lunghezza d'onda. Una riflessione contro un mezzo in cui la luce va più lenta aggiunge mezzo giro; contro un mezzo in cui va più veloce la fase resta uguale.

**Le tappe sono un prodotto di matrici.** Se fra la partenza e l'arrivo ci sono più stazioni intermedie $m$, le prime due regole insieme danno

$$\braket{f}{i}=\sum_m\braket{f}{m}\braket{m}{i}.$$

È la formula del prodotto riga per colonna. Una successione di apparati è una successione di matrici, e un circuito quantistico è una somma su tutte le strade che i bit potrebbero percorrere.

**Molte strade.** Con $N$ strade uguali, di ampiezza $\tfrac1N$ ciascuna e fase $\varphi$ fra vicine,

$$P=\left(\frac{\sin(N\varphi/2)}{N\sin(\varphi/2)}\right)^2.$$

| | $\varphi=0°$ | $\varphi=45°$ | $\varphi=90°$ | primo zero |
|---|---|---|---|---|
| $N=2$ | $1$ | $0{,}854$ | $0{,}5$ | $180°$ |
| $N=4$ | $1$ | $0{,}427$ | $0$ | $90°$ |
| $N=8$ | $1$ | $0$ | $0$ | $45°$ |

**Fasi in disordine.** Se le fasi cambiano a caso da una prova all'altra, le frecce formano una passeggiata senza meta. In media il quadrato della distanza è la somma dei quadrati dei passi, cioè la somma delle probabilità. Le regole della probabilità ordinaria tornano da sole, ogni volta che le fasi vengono rimescolate. Questo è il mondo di ogni giorno.

::: approfondimento Principio del tempo minimo
Fra una lampada e l'occhio la luce ha infinite strade, comprese quelle che fanno giri assurdi. Attorno alla strada più rapida, però, quelle vicine hanno quasi la stessa durata, e quindi quasi la stessa fase: le frecce si allineano. Lontano da lì strade vicine hanno fasi molto diverse, e le frecce girano in tondo. Resta il contributo della strada più rapida e delle sue vicine. Che la luce «scelga» il percorso più veloce, come diceva Fermat, è il risultato di questa somma.
:::

## Le dimostrazioni {#dimostrazione}

**La formula delle $N$ strade.** Poniamo $z=e^{i\varphi}$. La somma $1+z+\dots+z^{N-1}$ è geometrica e vale $\tfrac{z^N-1}{z-1}$. Per qualunque angolo $|e^{i\alpha}-1|=2|\sin\tfrac\alpha2|$, perché è la corda di un arco $\alpha$ sul cerchio di raggio $1$. Quindi il modulo della somma è $\left|\tfrac{\sin(N\varphi/2)}{\sin(\varphi/2)}\right|$; dividendo per $N$ ed elevando al quadrato si ha la formula. Si annulla la prima volta per $\tfrac{N\varphi}2=180°$, cioè $\varphi=\tfrac{360°}N$. $\square$

**La media con fasi a caso.** Il quadrato della somma è

$$\Bigl|\sum_ka_k\Bigr|^2=\sum_k|a_k|^2+\sum_{j\ne k}|a_j||a_k|\cos(\varphi_j-\varphi_k).$$

Se le fasi sono indipendenti e uniformi sul cerchio, ogni coseno ha media zero. Resta $\sum_k|a_k|^2$. $\square$

**La pellicola di sapone.** La riflessione sulla faccia davanti va dall'aria all'acqua e aggiunge mezzo giro; quella sulla faccia dietro va dall'acqua all'aria e non aggiunge nulla. La seconda strada attraversa due volte lo spessore $e$, dove la lunghezza d'onda è $\tfrac\lambda n$, e accumula $\delta=\tfrac{4\pi ne}\lambda$. Con due frecce lunghe $r$ e il segno meno della prima, $P=r^2|e^{i\delta}-1|^2=4r^2\sin^2\tfrac\delta2$. Per $e$ che tende a zero anche $P$ tende a zero. $\square$

## Esempi svolti {#esempi}

::: esempio Riflessione di una lamina d'acqua saponata
Ogni faccia riflette il $2\%$, e l'acqua ha indice $n=1{,}33$. Quanta luce verde, $\lambda=550$ nanometri, può tornare indietro al massimo? Per quale spessore? E per quale ne torna zero?

**Il massimo.** Le due frecce sono lunghe $r=\sqrt{0{,}02}\approx0{,}141$. Allineate danno $(2r)^2=4\cdot0{,}02=0{,}08$: l'$8\%$, il doppio della somma.

**Lo spessore.** Serve $\tfrac\delta2=\tfrac{2\pi ne}\lambda=90°$, cioè $e=\tfrac\lambda{4n}=\tfrac{550}{5{,}32}\approx 103$ nanometri.

**Gli zeri.** Per $e=\tfrac\lambda{2n}\approx207$ nanometri, e per $e$ vicino a zero. Nel secondo caso si spengono tutti i colori insieme: è la macchia nera.
:::

::: esempio Ampiezze lungo percorsi con una tappa intermedia
Da una sorgente si raggiungono due stazioni con ampiezze $0{,}6$ e $0{,}8$. Dalla prima si va al finale $X$ con ampiezza $0{,}8$ e al finale $Y$ con $0{,}6$; dalla seconda a $X$ con $-0{,}6$ e a $Y$ con $0{,}8$. Quanto sono probabili i due finali? E se una spia annota la stazione?

**Senza spia.** Per $X$: $0{,}6\cdot0{,}8-0{,}8\cdot0{,}6=0$. Per $Y$: $0{,}6\cdot0{,}6+0{,}8\cdot0{,}8=1$. Si arriva sempre in $Y$.

**Con la spia.** Per $X$: $0{,}36\cdot0{,}64+0{,}64\cdot0{,}36=0{,}4608$. Per $Y$ resta $0{,}5392$.

**La lettura.** Nel primo caso si sono moltiplicate due matrici, nel secondo si sono moltiplicate le tabelle dei quadrati. Danno risultati diversi perché il quadrato di una somma è diverso dalla somma dei quadrati.
:::

::: esempio Diffrazione da un compact disc
Le piste di un compact disc distano $1{,}6$ micrometri. A quale angolo dalla perpendicolare si rinforzano tutte, per la luce rossa di $650$ nanometri e per quella blu di $450$?

**La condizione.** Piste vicine hanno strade che differiscono di $g\sin\vartheta$, con $g=1{,}6\ \mu\text{m}$. Le frecce si allineano quando la differenza vale $\lambda$.

**Gli angoli.** $\sin\vartheta=\tfrac{650}{1600}\approx0{,}406$, cioè $24°$ per il rosso; $\tfrac{450}{1600}\approx0{,}281$, cioè $16°$ per il blu.

**La lettura.** Un raggio largo un millimetro copre $625$ piste. Il picco è largo circa $\tfrac{360°}{625}$ di fase, e i colori restano ben separati.
:::

```python Quali colori tornano indietro
from cmath import exp, pi

colori = {"rosso": 650, "verde": 530, "blu": 450}
r, n = 0.02 ** 0.5, 1.33

def torna(spessore, onda):
    davanti = -r
    dietro = r * exp(2j * pi * 2 * n * spessore / onda)
    return abs(davanti + dietro) ** 2

print("  nm", *(f"{c:>6}" for c in colori))
for spessore in (5, 50, 100, 170, 200, 245):
    quote = [f"{100 * torna(spessore, o):5.1f}%" for o in colori.values()]
    print(f"{spessore:4}", *quote)
>>> uscita
  nm  rosso  verde    blu
   5   0.0%   0.0%   0.1%
  50   2.9%   4.0%   5.1%
 100   7.4%   8.0%   7.4%
 170   5.3%   1.6%   0.0%
 200   2.3%   0.0%   2.3%
 245   0.0%   3.5%   7.8%
```

A $5$ nanometri la pellicola è nera per tutti i colori. A $100$ li riflette quasi tutti, e appare bianca. A $170$ manca il blu e torna il rosso, a $200$ manca il verde, a $245$ manca il rosso: le tinte di una bolla sono luce bianca a cui è stato tolto un colore.

## Gli errori tipici {#errori}

::: errore Quadrato calcolato prima della somma
Calcolare la probabilità di ogni strada e poi sommare è la terza regola, che vale per finali distinguibili. Prima di fare il conto conviene chiedersi: potrei sapere, guardando ovunque, quale strada è stata percorsa? Se la risposta è no, si sommano le ampiezze.
:::

::: errore Somma dei moduli al posto delle ampiezze
Due frecce lunghe $0{,}3$ e $0{,}4$ possono dare una somma di qualunque lunghezza fra $0{,}1$ e $0{,}7$. A metà strada, se sono perpendicolari, dà $0{,}5$: lì la probabilità coincide con quella ordinaria.
:::

::: errore Conservazione della luce in un minimo
Quando la pellicola riflette lo $0\%$, tutta la luce passa oltre. L'interferenza sposta la probabilità da un finale all'altro, e la somma su tutti i finali resta $1$. Un conto che dà un totale diverso ha dimenticato una strada o un segno.
:::

## Esercizi {#esercizi}

::: esercizio Probabilità di due ampiezze sfasate [base]
Due strade hanno ampiezze di modulo $0{,}3$ ciascuna. Quanto vale la probabilità se la fase fra le due è $0°$, $90°$, $180°$? In quale caso coincide con quella ordinaria?
>>> soluzione
**A $0°$** la somma è lunga $0{,}6$: $P=0{,}36$. **A $180°$** è zero.
---
**A $90°$**, per Pitagora, $P=0{,}3^2+0{,}3^2=0{,}18$: è il valore ordinario.
:::

::: esercizio Numero di percorsi attraverso due pareti [base]
Fra la sorgente e lo schermo si mettono due pareti, la prima con due fenditure e la seconda con tre. Quante strade portano a un punto dello schermo? Quanti prodotti di ampiezze servono, se ogni strada ha tre tappe? E con dieci pareti da due fenditure?
>>> soluzione
**Le strade** sono $2\cdot3=6$. Ognuna moltiplica tre ampiezze: sorgente e prima parete, prima e seconda, seconda e schermo.
---
**Con dieci pareti** le strade sono $2^{10}=1024$. Il prodotto di matrici evita di elencarle: tiene due numeri per volta, uno per fenditura.
:::

::: esercizio Strato antiriflesso [medio]
Su una lente si deposita uno strato di indice $1{,}38$, compreso fra quello dell'aria e quello del vetro. Le due riflessioni aggiungono entrambe mezzo giro. Quale spessore minimo spegne i riflessi verdi, $\lambda=550$ nanometri? Perché le lenti trattate hanno un riflesso violaceo?
>>> soluzione
**La condizione.** I due mezzi giri si compensano: conta solo la strada in più, $2ne$. Per annullare serve mezza lunghezza d'onda: $2ne=\tfrac\lambda2$.
---
**Lo spessore.** $e=\tfrac\lambda{4n}=\tfrac{550}{5{,}52}\approx 99{,}6$ nanometri.
---
**Il colore.** Per il rosso e per il blu l'annullamento è incompleto. Insieme danno il viola.
:::

::: esercizio Sorgenti coerenti e incoerenti [medio]
Cento sorgenti uguali mandano ciascuna un'ampiezza di modulo $a$ sullo stesso punto. Quanto è intensa la luce, rispetto a una sola, se le fasi sono tutte uguali? E se cambiano a caso? Che cosa accade altrove, nel primo caso?
>>> soluzione
**Fasi uguali.** $(100a)^2=10\,000\,a^2$: diecimila volte.
---
**Fasi a caso.** In media $100\,a^2$: cento volte.
---
**Altrove** la luce manca: l'energia totale è la stessa, concentrata in un'area cento volte più piccola. È ciò che rende sottile un raggio laser.
:::

::: esercizio Ampiezze composte con il prodotto di matrici [avanzato]
Un apparato trasforma le ampiezze di due stazioni con $M=\begin{pmatrix}\cos\alpha&-\sin\alpha\\\sin\alpha&\cos\alpha\end{pmatrix}$. Partendo dalla prima stazione, calcola la probabilità di trovarsi nella seconda dopo un apparato e dopo due. Confrontala, per $\alpha=30°$, con quella che si otterrebbe registrando la stazione fra i due. Per quale numero di apparati si arriva alla seconda con certezza?
>>> soluzione
**Le ampiezze.** $M^2$ è la rotazione di $2\alpha$. Le probabilità sono $\sin^2\alpha$ e $\sin^22\alpha$: a $30°$ valgono $\tfrac14$ e $\tfrac34$.
---
**Registrando in mezzo.** $\tfrac34\cdot\tfrac14+\tfrac14\cdot\tfrac34=\tfrac38$, la metà.
---
**La certezza.** Serve $k\alpha=90°$: tre apparati. Con la registrazione a ogni passo la probabilità tende invece a $\tfrac12$ e la certezza resta fuori portata.
:::

## Hai capito? {#domande}

::: domanda Grandezza sommata fra percorsi alternativi
Un fotone può arrivare a un rivelatore per due strade di pari lunghezza. Su una delle due un filtro gli cambia la polarizzazione, che il rivelatore ignora. Come si calcola la probabilità?
(x) Sommando le probabilità, se le due polarizzazioni sono perpendicolari. | I due finali si potrebbero distinguere con un altro strumento.
( ) Moltiplicando le ampiezze delle due strade. | Si moltiplicano le tappe di una stessa strada.
( ) Sommando le ampiezze, perché il rivelatore non distingue. | La polarizzazione porta la traccia, anche se quel rivelatore la ignora.
:::

::: domanda Attenuazione prodotta da una terza strada
Con due strade aperte un punto è illuminato. Se ne apre una terza e diventa buio. È possibile?
( ) No, una strada in più aggiunge sempre probabilità. | Vale per finali distinguibili.
( ) Sì, ma solo se la terza strada assorbe luce. | Basta la fase giusta, senza alcun assorbimento.
(x) Sì, se la terza freccia riporta le prime due alla partenza. | Accade con tre frecce uguali a $120°$.
:::

::: domanda Assenza di interferenza fra lampadine ordinarie
Perché due lampadine sullo stesso muro non fanno strisce?
(x) Perché la fase fra le due cambia di continuo, e in media le strisce si cancellano. | Resta la somma delle due luci.
( ) Perché sono troppo deboli. | Le strisce si formano anche con un fotone alla volta.
( ) Perché la luce delle lampadine è fatta di particelle. | Tutta la luce lo è, laser compreso.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Le tappe di una strada si moltiplicano, le strade indistinguibili si sommano, i finali distinguibili sommano le probabilità.
- Un'ampiezza è una freccia: lunghezza e direzione. La direzione gira con la lunghezza della strada.
- Con $N$ strade regolari il picco si stringe come $\tfrac{360°}N$.
- Fasi a caso riportano alla probabilità ordinaria.
- Sommare sulle stazioni intermedie è fare un prodotto di matrici.
:::

**Prima di questa lezione**: [Interferenza di singoli elettroni](unit:doppia-fenditura-e-ampiezze-1); [Ampiezze e interferenza](unit:qubit-1).

**Dopo questa lezione**: [Interferometro di Mach-Zehnder](unit:doppia-fenditura-e-ampiezze-3).

**Per approfondire**: R. Feynman, *QED. La strana teoria della luce e della materia*; R. Feynman, *La fisica di Feynman*, volume III, capitolo 3.
