---
unit: doppia-fenditura-e-ampiezze-3
titolo: Interferometro di Mach-Zehnder
sottotitolo: Due strade per un fotone, e il prezzo di sapere quale
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Uscita oscura di un interferometro
Un fotone alla volta entra in una scatola con due specchi semiriflettenti, due specchi normali e due contatori. Il contatore $B$ tace da ore: scatta sempre $A$. Allora metti una mano su una delle due strade. Metà dei fotoni si ferma sulla mano, com'è ovvio. E $B$ comincia a scattare. Come può un ostacolo far arrivare luce dove prima non arrivava?
:::

Le due fenditure sono belle da vedere, ma scomode: strade infinite, uno schermo intero, frange da contare. Un **interferometro** riduce tutto all'osso. Due strade, due finali, una fase da regolare. È il modo migliore di vedere all'opera le tre regole, ed è lo strumento con cui si misurano le distanze più piccole mai misurate. Questo schema porta i nomi di Ludwig Mach e Ludwig Zehnder.

## L'idea in parole {#idea}

::: idea Un bivio e una riunione
Il primo specchio semiriflettente è un bivio: il fotone va dritto o viene riflesso, metà e metà. Il secondo è una riunione: lì le due strade si incontrano, e da lì partono due uscite. Verso ogni uscita vanno due frecce, una per strada. Verso $A$ sono allineate, verso $B$ sono opposte. Chi cancella una strada cancella una freccia per uscita, e quella rimasta verso $B$ non ha più nulla che la annulli.
:::

Il silenzio di $B$ era un equilibrio fra due contributi. L'ostacolo lo rompe.

L'analogia ha due limiti.

- A un bivio stradale ogni auto prende una via. Qui, finché nulla registra la scelta, vanno considerate entrambe.
- Due strade possono riunirsi in tanti modi. Uno specchio semiriflettente ha un vincolo: se verso un'uscita le frecce si sommano, verso l'altra devono annullarsi, altrimenti le probabilità supererebbero il cento per cento.

## L'esperimento guidato {#esperimento}

Un vetrino sulla strada bassa aggiunge una fase, regolabile con il cursore. Con fase zero tutti i fotoni escono in $A$.

::: previsione Conteggi con una strada bloccata
Con fase zero si chiude la strada bassa e si mandano $1000$ fotoni. Quanti ne conterà in media $B$?
( ) $0$
( ) $500$
(x) $250$
( ) $1000$
>>> esito
Circa $500$ si fermano sull'ostacolo. Gli altri percorrono la strada alta, e al secondo specchio si dividono a metà fra $A$ e $B$. Da quel momento la fase del vetrino è indifferente: per interferire servono due strade.
:::

::: laboratorio fenditure
{"vista":"interferometro","fase":0}
---
Muovi la fase di un giro intero: per quale valore tace $A$? Poi chiudi una strada e muovi ancora la fase. Che cosa è cambiato nelle due curve?
:::

Fra $0°$ e $180°$ la luce passa con continuità da un'uscita all'altra. A $180°$ corrisponde mezza lunghezza d'onda di strada in più, circa trecento nanometri con luce rossa: un interferometro trasforma uno spostamento di quella misura in un segnale che si vede a occhio nudo.

## Il formalismo {#formalismo}

La strada è un qubit: $\ket0$ quella alta, $\ket1$ quella bassa. Ogni specchio semiriflettente agisce come la porta $H$, il vetrino come una porta che moltiplica $\ket1$ per $e^{i\varphi}$.

::: lettura L'interferometro, pezzo per pezzo
{"w":420,"h":220,"items":[{"t":"arrow","p":[20,46,88,46],"c":"force","w":2.6},{"t":"line","p":[104,46,300,46],"c":"accent","w":2.4,"parte":"a"},{"t":"line","p":[300,46,300,150],"c":"accent","w":2.4,"parte":"a"},{"t":"line","p":[104,46,104,156],"c":"force2","w":2.4,"parte":"b"},{"t":"line","p":[104,156,294,156],"c":"force2","w":2.4,"parte":"b"},{"t":"line","p":[89,31,119,61],"c":"ax","w":3,"dash":true,"parte":"h"},{"t":"line","p":[285,141,315,171],"c":"ax","w":3,"dash":true,"parte":"h"},{"t":"line","p":[285,31,315,61],"c":"muted","w":5},{"t":"line","p":[89,141,119,171],"c":"muted","w":5},{"t":"rect","p":[180,142,44,28],"c":"force3","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[202,162],"s":"φ","size":18,"c":"ax","i":true,"parte":"f"},{"t":"arrow","p":[308,156,372,156],"c":"force","w":2.6,"parte":"u"},{"t":"arrow","p":[300,164,300,206],"c":"force","w":2.6,"parte":"u"},{"t":"text","p":[388,162],"s":"A","size":18,"c":"force","parte":"u"},{"t":"text","p":[316,208],"s":"B","size":18,"c":"force","parte":"u"},{"t":"text","p":[202,34],"s":"strada alta","size":14.5,"c":"accent","parte":"a"},{"t":"text","p":[202,190],"s":"strada bassa","size":14.5,"c":"force2","parte":"b"}]}
---
$$\parte{u}{P_A}=\Bigl|\parte{a}{\tfrac12}+\parte{b}{\tfrac12}\,e^{i\parte{f}{\varphi}}\Bigr|^2=\frac{1+\cos\parte{f}{\varphi}}2,\qquad \parte{u}{P_B}=\Bigl|\parte{a}{\tfrac12}-\parte{b}{\tfrac12}\,e^{i\parte{f}{\varphi}}\Bigr|^2=\frac{1-\cos\parte{f}{\varphi}}2$$

[h] specchi a metà : ognuno vale $\tfrac1{\sqrt2}$ per ogni strada, con un segno meno su una sola delle quattro combinazioni
[a] strada alta : due specchi a metà, quindi $\tfrac1{\sqrt2}\cdot\tfrac1{\sqrt2}=\tfrac12$
[b] strada bassa : lo stesso valore, girato dalla fase
[f] $\varphi$ : la fase in più: $2\pi$ per ogni lunghezza d'onda di differenza
[u] $P_A,\,P_B$ : le due uscite, che insieme fanno sempre $1$
:::

::: metodo Calcolo delle uscite di un interferometro
1. Elenca le strade dalla sorgente a ogni uscita.
2. Per ogni strada moltiplica le ampiezze degli specchi e la fase accumulata.
3. Chiediti se qualcosa registra la strada. Se no, somma le ampiezze ed eleva al quadrato. Se sì, somma i quadrati.
4. Controlla che le uscite, più ciò che si è fermato per via, facciano $1$.
:::

**Una traccia parziale.** Mettiamo sulla strada bassa un filtro che ruota la polarizzazione del fotone di un angolo $\vartheta$. Chi misurasse la polarizzazione in uscita potrebbe indovinare la strada, tanto meglio quanto più $\vartheta$ è vicino a $90°$. Lo stato completo è $\tfrac1{\sqrt2}\bigl(\ket0\ket{m_0}+e^{i\varphi}\ket1\ket{m_1}\bigr)$, dove $\ket{m_0}$ e $\ket{m_1}$ sono i due segni lasciati dalle strade.

::: legge Relazione fra nitidezza e distinguibilità
Chiamiamo $V$ la **nitidezza**, cioè l'ampiezza dell'oscillazione: $P_A=\tfrac{1+V\cos\varphi}2$. Chiamiamo $K$ la **conoscenza della strada**: chi guarda il segno nel modo migliore indovina la strada con probabilità $\tfrac{1+K}2$. Allora

$$V=|\braket{m_0}{m_1}|,\qquad V^2+K^2=1.$$
:::

Con due segni uguali $V=1$ e $K=0$; con due segni perpendicolari $V=0$ e $K=1$. In mezzo si può avere un po' di tutti e due: con $K=0{,}6$ le frange conservano nitidezza $0{,}8$. Se il segno è rovinato dal disturbo dell'ambiente si perde da entrambe le parti, e la somma dei quadrati scende sotto $1$.

::: approfondimento Sorgenti di fotoni singoli
Un raggio molto debole contiene in media meno di un fotone, ma ogni tanto due insieme. Per essere certi, Philippe Grangier, Gérard Roger e Alain Aspect usarono nel $1986$ atomi che ne emettono uno per volta. Prima misero due contatori dopo un solo specchio semiriflettente: scattavano quasi sempre uno alla volta, segno che il fotone è indivisibile. Poi aggiunsero il secondo specchio, e con gli stessi fotoni comparvero le frange.
:::

## Le dimostrazioni {#dimostrazione}

**La nitidezza è un prodotto interno.** Dopo il secondo specchio l'ampiezza di uscire in $A$ con il segno in uno stato qualunque è il vettore $\tfrac12\bigl(\ket{m_0}+e^{i\varphi}\ket{m_1}\bigr)$. La probabilità di $A$ è il quadrato della sua lunghezza:

$$P_A=\tfrac14\bigl(1+1+2\,\mathrm{Re}\,e^{i\varphi}\braket{m_0}{m_1}\bigr).$$

Se $\braket{m_0}{m_1}=V e^{i\gamma}$, si ottiene $P_A=\tfrac{1+V\cos(\varphi+\gamma)}2$. La nitidezza è $V$, e un eventuale $\gamma$ sposta soltanto le frange. $\square$

**La conoscenza.** Due vettori unitari che formano un angolo $\vartheta$ hanno prodotto interno $\cos\vartheta$. Il modo migliore di distinguerli sbaglia con probabilità $\tfrac{1-\sin\vartheta}2$: lo dimostreremo in [Distinguibilità di stati e limite di Helstrom](unit:misura-e-regola-di-born-3). Quindi $K=\sin\vartheta$, $V=\cos\vartheta$, e la somma dei quadrati è $1$ per Pitagora. $\square$

**Perché le due uscite sono opposte.** Le ampiezze verso $A$ e verso $B$ formano una matrice che conserva la lunghezza di ogni vettore, perché un fotone che entra deve uscire. Le sue righe sono allora perpendicolari: se la prima è $\tfrac1{\sqrt2}(1,1)$, la seconda è $\tfrac1{\sqrt2}(1,-1)$ a meno di una fase. Il segno meno è obbligato. $\square$

## Esempi svolti {#esempi}

::: esempio Indice di rifrazione dell'aria
Su una strada c'è un tubo di vetro lungo $10$ centimetri, pieno d'aria. Lo si svuota piano con una pompa e si contano $44$ frange che scorrono, con luce di $633$ nanometri. Quanto vale l'indice di rifrazione dell'aria?

**La strada in più.** L'aria rallenta la luce, e il tubo pieno vale $(n-1)\cdot0{,}10$ metri più del tubo vuoto. Sono $44$ lunghezze d'onda: $44\cdot633\cdot10^{-9}\approx 2{,}79\cdot10^{-5}$ metri.

**L'indice.** $n-1\approx\tfrac{2{,}79\cdot10^{-5}}{0{,}10}=2{,}79\cdot10^{-4}$, cioè $n\approx1{,}000279$.

**La lettura.** Un effetto di tre parti su diecimila, misurato contando frange a occhio.
:::

::: esempio Rivelazione delle onde gravitazionali
Un rivelatore di onde gravitazionali è un interferometro con bracci di $4$ chilometri. Un'onda tipica li allunga di una parte su $10^{21}$. La luce, di $1064$ nanometri, percorre ogni braccio circa trecento volte. Quanto vale la fase? Quanti fotoni servono per vederla?

**L'allungamento.** $4000\cdot10^{-21}=4\cdot10^{-18}$ metri, duecento volte meno del raggio di un protone.

**La fase.** Trecento passaggi lo portano a $1{,}2\cdot10^{-15}$ metri: $\varphi=2\pi\cdot\tfrac{1{,}2\cdot10^{-15}}{1{,}064\cdot10^{-6}}\approx 7{,}1\cdot10^{-9}$ radianti.

**I fotoni.** Con $N$ fotoni l'errore sulla fase è circa $\tfrac1{\sqrt N}$, come in [Interferometria di fase](unit:qubit-4). Serve $N\approx\tfrac1{(7{,}1\cdot10^{-9})^2}\approx 2\cdot10^{16}$. Un laser potente li fornisce in una frazione di secondo.
:::

::: esempio Nitidezza con informazione parziale
Un filtro sulla strada bassa ruota la polarizzazione di $30°$. Quanto restano nitide le frange, e quanto bene si può indovinare la strada?

**La nitidezza.** $V=\cos30°\approx 0{,}866$.

**La conoscenza.** $K=\sin30°=0{,}5$, e si indovina con probabilità $\tfrac{1+0{,}5}2=75\%$.

**La lettura.** Tre volte su quattro si sa da dove è passato, e le frange hanno perso appena il $13\%$. Lo scambio è molto conveniente all'inizio, e diventa caro verso la fine.
:::

```python La strada e il suo segno
from cmath import exp, pi
from math import cos, sin, sqrt

def uscita_a(fase, angolo):
    # una lista per strada: le due ampiezze del segno
    alta = [1 / sqrt(2), 0]
    bassa = [exp(1j * fase) * v / sqrt(2) for v in (cos(angolo), sin(angolo))]
    return sum(abs(a + b) ** 2 / 2 for a, b in zip(alta, bassa))

print("gradi  nitidezza  strada indovinata")
for gradi in (0, 30, 45, 60, 90):
    t = gradi * pi / 180
    v = uscita_a(0, t) - uscita_a(pi, t)
    print(f"{gradi:5} {v:10.3f} {100 * (1 + sin(t)) / 2:14.1f}%")
>>> uscita
gradi  nitidezza  strada indovinata
    0      1.000           50.0%
   30      0.866           75.0%
   45      0.707           85.4%
   60      0.500           93.3%
   90      0.000          100.0%
```

La nitidezza è calcolata dalle uscite, senza usare la formula: è la differenza fra i conteggi di $A$ a fase zero e a mezzo giro. Coincide con il coseno dell'angolo fra i due segni.

## Gli errori tipici {#errori}

::: errore Azione a distanza attribuita all'ostacolo
Con la strada bassa chiusa, un fotone arrivato in $B$ è passato dall'alta. Nulla lo ha avvertito. È cambiata la somma: verso $B$ è rimasta una freccia sola. Le ampiezze descrivono l'apparato intero, ostacolo compreso.
:::

::: errore Perdita delle frange attribuita a un urto
A volte un rivelatore spinge la particella, e si dà la colpa a quella spinta. Nel caso della polarizzazione nessuna spinta cambia la strada: basta che i due segni siano diversi. A cancellare le frange è il legame fra strada e segno.
:::

::: errore Alternativa rigida fra onda e particella
Con $K=0{,}6$ e $V=0{,}8$ lo stesso fotone mostra frange abbastanza nitide e una strada abbastanza nota. Le due immagini sono i casi estremi di una regola unica.
:::

## Esercizi {#esercizi}

::: esercizio Conteggi alle due uscite [base]
Con una fase di $120°$ si mandano $2000$ fotoni. Quanti ne contano in media $A$ e $B$? E se la strada alta è chiusa?
>>> soluzione
**Due strade.** $P_A=\tfrac{1+\cos120°}2=\tfrac{1-0{,}5}2=0{,}25$: $500$ in $A$ e $1500$ in $B$.
---
**Una sola.** $1000$ fermati, $500$ in $A$ e $500$ in $B$, qualunque sia la fase.
:::

::: esercizio Limite alla conoscenza della strada [base]
In un esperimento i conteggi di $A$ oscillano fra il $20\%$ e l'$80\%$. Quanto vale la nitidezza? Con quale probabilità, al massimo, qualcuno potrebbe indovinare la strada di ogni fotone?
>>> soluzione
**La nitidezza.** $\tfrac{1+V}2=0{,}8$, quindi $V=0{,}6$.
---
**La conoscenza.** $K\le\sqrt{1-0{,}36}=0{,}8$, e la probabilità è al massimo $\tfrac{1+0{,}8}2=90\%$.
:::

::: esercizio Assorbitore parziale su una strada [medio]
Sulla strada bassa si mette un filtro scuro che lascia passare un fotone su quattro. Con fase zero, quanto valgono $P_A$, $P_B$ e la probabilità di fermarsi?
>>> soluzione
**L'ampiezza.** Passa un quarto delle volte, quindi l'ampiezza è moltiplicata per $\sqrt{\tfrac14}=\tfrac12$.
---
**Le uscite.** $P_A=(\tfrac12+\tfrac14)^2=\tfrac9{16}$ e $P_B=(\tfrac12-\tfrac14)^2=\tfrac1{16}$.
---
**Il controllo.** Si ferma $\tfrac12\cdot\tfrac34=\tfrac38=\tfrac6{16}$, e $9+1+6=16$.
:::

::: esercizio Fase introdotta da una lastra inclinata [medio]
Un vetrino spesso $0{,}1$ millimetri, di indice $1{,}5$, viene inserito su una strada. Di quante lunghezze d'onda, a $633$ nanometri, si allunga la strada ottica? Perché, per lavorare vicino a una fase precisa, serve uno spessore controllato al centesimo di micrometro?
>>> soluzione
**L'allungamento.** $(1{,}5-1)\cdot0{,}1\ \text{mm}=50\ \mu\text{m}$, cioè $\tfrac{50\,000}{633}\approx 79$ lunghezze d'onda.
---
**La sensibilità.** Contano solo le frazioni di giro. Un errore di $0{,}01\ \mu\text{m}$ sullo spessore cambia la strada di $5$ nanometri, cioè la fase di $\tfrac5{633}\cdot360°\approx 2{,}8°$.
:::

::: esercizio Effetto cumulato di molte tracce deboli [avanzato]
Su una strada il fotone urta $n$ molecole, e ognuna conserva un segno poco diverso da quello che avrebbe avuto senza urto: il prodotto interno fra i due stati di una molecola è $c<1$. Quanto vale la nitidezza delle frange? Con $c=0{,}99$, dopo quanti urti si dimezza? Che cosa insegna su una particella di polvere?
>>> soluzione
**Il segno complessivo** è un prodotto tensoriale di $n$ stati, e il prodotto interno di due prodotti tensoriali è il prodotto dei prodotti interni: $V=c^n$.
---
**Il dimezzamento.** $0{,}99^n=\tfrac12$ dà $n=\tfrac{\ln2}{-\ln0{,}99}\approx 69$.
---
**La polvere.** In aria riceve miliardi di urti in un istante. Ognuno porta via pochissimo, e il prodotto è zero prima che qualunque interferenza si possa vedere. Questo processo si chiama **decoerenza**, e da qui dipende [quanto dura un qubit](unit:matrici-densita-e-canali-4).
:::

## Hai capito? {#domande}

::: domanda Uscita oscura e strada alta bloccata
In un interferometro equilibrato $B$ non scatta mai. Chiudendo la strada **alta** invece di quella bassa, che cosa fa $B$?
(x) Scatta per un quarto dei fotoni. | Qualunque strada si chiuda, verso $B$ resta una freccia lunga $\tfrac12$.
( ) Resta muto: dipende dalla strada bassa. | Le due strade hanno lo stesso ruolo.
( ) Scatta per metà dei fotoni. | Metà si ferma prima, e i restanti si dividono fra $A$ e $B$.
:::

::: domanda Informazione distrutta dopo il passaggio
Le due strade lasciano segni perpendicolari in un cristallo, che subito dopo viene buttato via senza essere letto. Le frange ci sono?
(x) No: conta quanto i due segni differiscono, letti o no. | Con prodotto interno zero la nitidezza è zero.
( ) Sì, ma spostate. | Uno spostamento viene da una fase, qui la nitidezza è zero.
( ) Sì, perché l'informazione è persa. | È persa per noi, e nel cristallo esiste ancora.
:::

::: domanda Vincolo di unitarietà per uno specchio semiriflettente
Un inventore propone uno specchio semiriflettente che somma le due strade in entrambe le uscite. Che cosa non va?
( ) Funzionerebbe solo con molta luce. | Il vincolo riguarda il singolo fotone.
(x) Le probabilità farebbero $2$: ogni fotone uscirebbe due volte. | Con due frecce da $\tfrac12$ allineate ovunque si ha $1+1$.
( ) Nulla, basta un vetro di qualità. | Il limite vale per qualunque dispositivo che non perda fotoni.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un interferometro ha due strade e due uscite: $P_A=\tfrac{1+\cos\varphi}2$, $P_B=\tfrac{1-\cos\varphi}2$.
- Chiudere una strada accende l'uscita che era muta.
- La nitidezza è il prodotto interno fra i segni lasciati dalle due strade.
- Nitidezza e conoscenza della strada pagano l'una per l'altra: $V^2+K^2=1$.
- Tante tracce deboli cancellano le frange come una forte.
:::

**Prima di questa lezione**: [Somma delle ampiezze](unit:doppia-fenditura-e-ampiezze-2); [Ampiezze e interferenza](unit:qubit-1).

**Dopo questa lezione**: [Misura senza interazione](unit:doppia-fenditura-e-ampiezze-4); [Interferometria di fase](unit:qubit-4).

**Per approfondire**: P. Grangier, G. Roger, A. Aspect, «Experimental Evidence for a Photon Anticorrelation Effect on a Beam Splitter», 1986; B.-G. Englert, «Fringe Visibility and Which-Way Information: An Inequality», 1996; M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, capitolo 7.
