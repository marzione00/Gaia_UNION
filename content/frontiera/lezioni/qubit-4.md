---
unit: qubit-4
titolo: Interferometria di fase
sottotitolo: Orologi atomici, polarizzazione, numeri casuali e ricostruzione di uno stato
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Orologio atomico al cesio
Dal 1967 il secondo è definito contando $9\,192\,631\,770$ oscillazioni della radiazione che separa due livelli dell'atomo di cesio. Un oscillatore a microonde deve restare accordato su quella frequenza. Come si scopre che se ne è allontanato di pochi decimillesimi di hertz, una parte su trentamila miliardi?
:::

Nessuno strumento conta nove miliardi di oscillazioni al secondo con un errore così piccolo in una volta sola. Il metodo usato negli orologi atomici è un altro, e contiene tutto ciò che le tre lezioni precedenti hanno insegnato: si prepara un qubit, si lascia che una fase si accumuli, si trasforma la fase in una probabilità e si misura.

I due livelli del cesio sono $\ket{0}$ e $\ket{1}$. Lo stesso schema, con altri qubit, misura campi magnetici, accelerazioni e distanze. In questa lezione lo seguiamo in dettaglio, insieme ad altre tre applicazioni in cui basta un qubit alla volta.

## L'idea in parole {#idea}

::: idea Lasciare girare, poi leggere
Un qubit sull'equatore della sfera funziona come una lancetta. Se la sua frequenza è leggermente diversa da quella dell'oscillatore, la lancetta ruota lentamente attorno all'asse verticale. Più si aspetta, più l'angolo cresce. Una porta $H$ finale trasforma l'angolo in altezza, e l'altezza in probabilità.
:::

L'effetto si accumula nel tempo, e qui sta la forza del metodo. Due corridori che procedono quasi alla stessa velocità sembrano appaiati per i primi metri. Dopo un'ora il distacco si vede benissimo. Per confrontare velocità quasi uguali conviene aspettare.

L'analogia ha due limiti.

- I corridori si possono osservare in ogni momento. Guardare il qubit durante l'attesa distrugge la fase: si legge soltanto alla fine, e ogni lettura dà un solo bit.
- In una gara si contano i giri completi. La fase li dimentica: un angolo di $370°$ è indistinguibile da uno di $10°$.

## L'esperimento guidato {#esperimento}

Il circuito del laboratorio prepara il qubit con $H$, aggiunge una fase di $60°$ con la porta $P$, chiude con un'altra $H$.

::: previsione Probabilità da una fase accumulata
La lancetta ha ruotato di un sesto di giro. Con quale probabilità la misura finale dà $0$?
( ) $100\%$
(x) $75\%$
( ) $50\%$
( ) $17\%$, cioè un sesto.
>>> esito
La probabilità è $\tfrac{1+\cos 60°}{2}=\tfrac{1+0{,}5}{2}=0{,}75$. La legge è un coseno: per piccoli angoli la probabilità cambia pochissimo, attorno a $90°$ cambia rapidamente. Chi vuole accorgersi di piccole variazioni lavora vicino a $90°$.
:::

::: laboratorio circuiti
{"qubit":1,"porte":"H 0; P(pi/3) 0; H 0","esempi":false}
---
Segui il punto sulla sfera a ogni passo. Poi sostituisci la porta centrale con $P(\pi/2)$ e con $P(\pi)$: per quale fase la misura è più incerta? Confronta le frequenze di $100$ esecuzioni con quelle di $10\,000$.
:::

## Il formalismo {#formalismo}

Chiamiamo $\delta$ la differenza, in hertz, fra la frequenza dell'atomo e quella dell'oscillatore, e $T$ il tempo di attesa. Durante l'attesa lo stato passa da $\ket{+}$ a

$$\frac{\ket{0}+e^{i\varphi}\ket{1}}{\sqrt2},\qquad \varphi=2\pi\,\delta\,T.$$

La rotazione ha un'origine semplice. In un sistema isolato ogni livello di energia $E$ accumula una fase proporzionale a $E$ e al tempo. La parte comune ai due livelli è una fase globale, invisibile. Resta la differenza: la lancetta gira con frequenza $\tfrac{E_1-E_0}{h}$, dove $h$ è la costante di Planck. Per il cesio sono più di nove miliardi di giri al secondo. L'oscillatore gira quasi alla stessa velocità, e ciò che si osserva è il ritardo dell'uno sull'altro, cioè $\delta$.

La seconda porta $H$ porta la proiezione lungo $x$, che vale $\cos\varphi$, sull'asse $z$. Lo schema si chiama **interferometria di Ramsey**.

::: lettura Le frange di Ramsey
{"w":440,"h":226,"items":[{"t":"axes","o":[56,176],"x":[362,"φ"],"y":[158,"p₀"],"sx":51,"sy":130,"xt":[[1.5708,"π/2"],[3.1416,"π"],[4.7124,"3π/2"],[6.2832,"2π"]],"yt":[[0.5,"1/2"],[1,"1"]]},{"t":"plot","o":[56,176],"sx":51,"sy":130,"pts":[[0.0,1.0],[0.13,0.9958],[0.26,0.9832],[0.39,0.9625],[0.52,0.9339],[0.65,0.898],[0.78,0.8555],[0.91,0.8069],[1.04,0.7531],[1.17,0.6951],[1.3,0.6337],[1.43,0.5702],[1.56,0.5054],[1.69,0.4405],[1.82,0.3767],[1.95,0.3149],[2.08,0.2563],[2.21,0.2017],[2.34,0.1522],[2.47,0.1086],[2.6,0.0716],[2.73,0.0418],[2.86,0.0197],[2.99,0.0057],[3.12,0.0001],[3.25,0.0029],[3.38,0.0141],[3.51,0.0335],[3.64,0.0608],[3.77,0.0955],[3.9,0.137],[4.03,0.1847],[4.16,0.2376],[4.29,0.295],[4.42,0.3559],[4.55,0.4192],[4.68,0.4838],[4.81,0.5487],[4.94,0.6128],[5.07,0.675],[5.2,0.7343],[5.33,0.7895],[5.46,0.8399],[5.59,0.8846],[5.72,0.9228],[5.85,0.9538],[5.98,0.9772],[6.11,0.9925],[6.24,0.9995],[6.37,0.9981]],"c":"force","parte":"c"},{"t":"line","p":[95.3,59.0,176.9,163.0],"c":"accent","w":2,"dash":true,"parte":"d"},{"t":"circle","p":[136.1,111.0,5.5],"c":"accent","parte":"d"},{"t":"line","p":[56,179.9,136.1,179.9],"c":"force3","w":5,"parte":"f"}]}
---
$$\parte{c}{p_0}=\frac{1+\cos\parte{f}{\varphi}}{2},\qquad \parte{d}{\frac{\mathrm d p_0}{\mathrm d\varphi}}=-\frac{\sin\varphi}{2}$$

La curva è la stessa che si osserva spostando uno specchio in un interferometro ottico.
[c] $p_0$ : la probabilità di misurare $0$, fra $0$ e $1$
[f] $\varphi$ : la fase accumulata, proporzionale alla differenza di frequenza e al tempo di attesa
[d] $\tfrac{\mathrm d p_0}{\mathrm d\varphi}$ : la pendenza, massima a $\varphi=\tfrac{\pi}{2}$: lì una piccola variazione di fase produce il cambiamento più grande
:::

Le altre tre applicazioni usano la regola della proiezione.

**Polarizzazione.** Un fotone polarizzato orizzontalmente è $\ket{0}$, verticalmente $\ket{1}$. Un filtro polarizzatore inclinato di un angolo $\vartheta$ esegue una misura lungo un asse che sulla sfera è inclinato di $2\vartheta$. La probabilità di passare è $\tfrac{1+\cos 2\vartheta}{2}=\cos^2\vartheta$, la legge di Malus dell'ottica.

**Numeri casuali.** Preparare $\ket{0}$, applicare $H$ e misurare fornisce un bit imprevedibile. La differenza rispetto a un programma è di principio: un programma parte da un seme e chi lo conosce ricava tutta la sequenza, mentre qui il risultato manca prima della misura.

**Tomografia.** Per ricostruire uno stato sconosciuto se ne preparano molte copie. Si dividono in tre gruppi e si misura ciascuno lungo un asse diverso. Dalle tre frequenze del «più» si ricavano le coordinate: $x=2f_x-1$, $y=2f_y-1$, $z=2f_z-1$.

Una quarta applicazione, la distribuzione di chiavi segrete, sfrutta il fatto che misurare lungo l'asse sbagliato lascia una traccia. La sua stazione è *Distribuzione di chiavi BB84*, in questa stessa galassia.

## La dimostrazione {#dimostrazione}

::: legge Incertezza sulla fase
Se $\varphi$ si ricava dalla frequenza del risultato $0$ su $N$ prove indipendenti, l'errore tipico è $\Delta\varphi=\tfrac{1}{\sqrt N}$ radianti, qualunque sia $\varphi$ diverso da un multiplo di $\pi$, purché $N$ sia grande.
:::

**Dimostrazione.** La frequenza su $N$ prove ha deviazione standard

$$\Delta p=\sqrt{\frac{p_0(1-p_0)}{N}}.$$

Con $p_0=\tfrac{1+\cos\varphi}{2}$ si ha $p_0(1-p_0)=\tfrac{(1+\cos\varphi)(1-\cos\varphi)}{4}=\tfrac{\sin^2\varphi}{4}$, quindi $\Delta p=\tfrac{|\sin\varphi|}{2\sqrt N}$.

Un piccolo errore sulla frequenza si traduce in un errore sulla fase dividendo per la pendenza della curva:

$$\Delta\varphi=\frac{\Delta p}{\left|\mathrm d p_0/\mathrm d\varphi\right|}=\frac{|\sin\varphi|/(2\sqrt N)}{|\sin\varphi|/2}=\frac{1}{\sqrt N}.\qquad\square$$

Dove la curva è più ripida il rumore è più grande, e i due effetti si compensano esattamente. In presenza di disturbi il compenso si rompe e la zona attorno a $90°$ diventa davvero la migliore, come mostra un esercizio.

Per la frequenza si divide ancora per $2\pi T$: $\Delta\delta=\tfrac{1}{2\pi T\sqrt N}$. Raddoppiare le prove riduce l'errore di un fattore $\sqrt2$; raddoppiare l'attesa lo dimezza.

## Esempi svolti {#esempi}

::: esempio Precisione di un orologio a fontana
In un orologio a fontana gli atomi vengono lanciati verso l'alto e ricadono: l'attesa è $T=0{,}5\ \text{s}$. Con un milione di atomi, qual è l'errore sulla frequenza in un solo ciclo?

**La fase.** $\Delta\varphi=\tfrac{1}{\sqrt{10^6}}=10^{-3}$ radianti.

**La frequenza.** $\Delta\delta=\tfrac{10^{-3}}{2\pi\cdot 0{,}5}\approx 3{,}2\cdot 10^{-4}\ \text{Hz}$.

**L'errore relativo.** $\tfrac{3{,}2\cdot 10^{-4}}{9{,}19\cdot 10^9}\approx 3{,}5\cdot 10^{-14}$. È la parte su trentamila miliardi del problema.

**Oltre.** Ripetendo il ciclo per giorni e facendo la media si arriva a poche parti su $10^{16}$. La localizzazione satellitare vive di questa precisione: un errore di un miliardesimo di secondo sposta la posizione di trenta centimetri.
:::

::: esempio Ricostruzione di uno stato dai conteggi
Tre serie di mille prove hanno dato il risultato «più» $810$ volte lungo $x$, $801$ lungo $y$, $752$ lungo $z$. Quale stato è stato preparato?

**Le coordinate.** $x=2\cdot 0{,}810-1=0{,}620$; $y=0{,}602$; $z=0{,}504$.

**La lunghezza.** $\sqrt{0{,}620^2+0{,}602^2+0{,}504^2}\approx 1{,}0004$. Per uno stato puro deve essere $1$: l'accordo è ottimo, e il piccolo eccesso è rumore statistico. Il punto stimato si riporta sulla superficie dividendo per la lunghezza.

**Gli angoli.** $\theta=\arccos 0{,}504\approx 59{,}7°$; $\varphi=\arctan\tfrac{0{,}602}{0{,}620}\approx 44{,}2°$.

**L'errore.** Con mille prove ogni coordinata ha un'incertezza di circa $0{,}03$, cioè un paio di gradi. I dati sono compatibili con $\theta=60°$ e $\varphi=45°$.
:::

::: esempio Scelta del tempo di attesa
Simuliamo un oscillatore che sbaglia di $0{,}02$ hertz e cerchiamo di scoprirlo. Per lavorare dove la curva è ripida si aggiunge una fase nota di $-90°$, così la probabilità diventa $\tfrac{1+\sin\varphi}{2}$ e il segno di $\delta$ si vede.

```python Stimare una frequenza
from math import asin, pi, sin, sqrt
import random

def frequenza(p, n, caso):
    return sum(caso.random() < p for _ in range(n)) / n

delta, n, caso = 0.02, 10000, random.Random(5)
for T in (0.1, 1.0, 10.0):
    fase = 2 * pi * delta * T
    f = frequenza((1 + sin(fase)) / 2, n, caso)
    stima = asin(2 * f - 1) / (2 * pi * T)
    errore = 1 / (2 * pi * T * sqrt(n))
    print(f"T = {T:4} s   stima {stima:.4f} Hz   errore tipico {errore:.4f} Hz")
>>> uscita
T =  0.1 s   stima 0.0124 Hz   errore tipico 0.0159 Hz
T =  1.0 s   stima 0.0199 Hz   errore tipico 0.0016 Hz
T = 10.0 s   stima 0.0201 Hz   errore tipico 0.0002 Hz
```

**La lettura.** Il numero delle prove è lo stesso. Con un'attesa cento volte più lunga l'errore diventa cento volte più piccolo.
:::

## Gli errori tipici {#errori}

::: errore Ambiguità dei giri completi
Da $p_0=0{,}75$ si ricava $\varphi=60°$, ma anche $300°$, $420°$ e così via. Un'attesa lunga è precisa e ambigua. In pratica si comincia con attese brevi, che indicano il giro giusto, e si allunga gradualmente. Per distinguere $\varphi$ da $-\varphi$ si ripete la misura con una fase aggiuntiva di $90°$.
:::

::: errore Omissione della perdita di contrasto
Durante l'attesa l'ambiente disturba la fase, un po' diversamente a ogni prova. L'altezza delle frange si riduce: $p_0=\tfrac{1+V\cos\varphi}{2}$, con il **contrasto** $V$ minore di $1$ e decrescente nel tempo. Oltre un certo punto aspettare peggiora il risultato.
:::

::: errore Casualità quantistica attribuita a un simulatore
Il laboratorio di questa pagina calcola le probabilità e poi estrae i risultati con un generatore ordinario, che parte da un seme. Riproduce le frequenze giuste, e la sua sequenza resta prevedibile. L'imprevedibilità di principio richiede un vero dispositivo fisico.
:::

## Esercizi {#esercizi}

::: esercizio Fasi compatibili con una frequenza osservata [base]
In un esperimento di Ramsey il risultato $0$ compare nel $25\%$ dei casi. Quali fasi fra $0°$ e $360°$ sono compatibili? Con $T=2\ \text{s}$, quali valori di $\delta$ corrispondono alle due fasi?
>>> soluzione
**Il coseno.** $\tfrac{1+\cos\varphi}{2}=0{,}25$ dà $\cos\varphi=-\tfrac12$.
---
**Le fasi.** $\varphi=120°$ oppure $\varphi=240°$, cioè un terzo e due terzi di giro.
---
**Le frequenze.** $\delta=\tfrac{\varphi}{360°\cdot T}$: $\tfrac{1/3}{2}\approx 0{,}167\ \text{Hz}$ oppure $\tfrac{2/3}{2}\approx 0{,}333\ \text{Hz}$.
---
**L'ambiguità.** Ai due valori se ne aggiungono altri, distanziati di $\tfrac{1}{T}=0{,}5\ \text{Hz}$, uno per ogni giro completo.
:::

::: esercizio Fotone attraverso tre filtri [base]
Un fotone polarizzato orizzontalmente incontra un filtro verticale: con quale probabilità passa? E se prima di quello si inserisce un filtro inclinato di $45°$? Interpreta il risultato sulla sfera.
>>> soluzione
**Un filtro solo.** $\cos^2 90°=0$: il fotone è assorbito.
---
**Due filtri.** Il primo lo lascia passare con probabilità $\cos^2 45°=\tfrac12$ e lo lascia polarizzato a $45°$. Il secondo, che forma con questa direzione un angolo di $45°$, lo lascia passare con probabilità $\tfrac12$.
---
**In tutto.** $\tfrac14$. Aggiungere un ostacolo ha fatto passare la luce.
---
**Sulla sfera.** Gli assi sono a $0°$, $90°$ e $180°$. È la catena di misure con $n=2$ della lezione precedente, che trascina $\ket{0}$ in $\ket{1}$ con probabilità $\tfrac14$.
:::

::: esercizio Estrattore di von Neumann [medio]
Un generatore quantistico difettoso dà $1$ con probabilità $0{,}6$, in modo indipendente a ogni prova. Von Neumann propose di leggere i bit a coppie: da $01$ si ricava $0$, da $10$ si ricava $1$, le coppie $00$ e $11$ si scartano. Dimostra che il risultato è equo e calcola quanti bit buoni si ottengono in media per ogni prova.
>>> soluzione
**Le due coppie utili.** $01$ ha probabilità $0{,}4\cdot 0{,}6=0{,}24$. $10$ ha probabilità $0{,}6\cdot 0{,}4=0{,}24$. Sono uguali, qualunque sia lo squilibrio.
---
**L'equità.** Fra le coppie conservate metà danno $0$ e metà danno $1$.
---
**La resa.** Si conserva una coppia con probabilità $0{,}48$, e ogni coppia costa due prove: $0{,}24$ bit per prova.
---
**L'ipotesi essenziale.** Le prove devono essere indipendenti. Se un risultato influenza il successivo, il procedimento lascia passare lo squilibrio.
:::

::: esercizio Errore di fase con contrasto ridotto [medio]
Con contrasto $V$ la probabilità è $p_0=\tfrac{1+V\cos\varphi}{2}$. Trova l'errore sulla fase, mostra che è minimo a $\varphi=90°$ e calcola quante prove in più servono con $V=0{,}8$ per avere la precisione del caso ideale.
>>> soluzione
**Il rumore.** $p_0(1-p_0)=\tfrac{1-V^2\cos^2\varphi}{4}$, quindi $\Delta p=\tfrac{\sqrt{1-V^2\cos^2\varphi}}{2\sqrt N}$.
---
**La pendenza.** In modulo vale $\tfrac{V|\sin\varphi|}{2}$.
---
**L'errore.** $\Delta\varphi=\dfrac{\sqrt{1-V^2\cos^2\varphi}}{V|\sin\varphi|\sqrt N}$. Il quadrato della parte che dipende dall'angolo è $\tfrac{1-V^2\cos^2\varphi}{\sin^2\varphi}=V^2+\tfrac{1-V^2}{\sin^2\varphi}$, minimo quando $\sin^2\varphi=1$.
---
**A $90°$.** $\Delta\varphi=\tfrac{1}{V\sqrt N}$. Con $V=0{,}8$ l'errore è $1{,}25$ volte quello ideale.
---
**Le prove.** Per compensare servono $1{,}25^2\approx 1{,}56$ volte le prove, il $56\%$ in più.
:::

::: esercizio Tempo di attesa ottimale [avanzato]
Il contrasto decade come $V=e^{-T/T_2}$, dove $T_2$ è una costante del dispositivo. Si dispone di un tempo totale $\tau$ da dividere in prove di durata $T$, quindi $N=\tau/T$. Quale $T$ rende minimo l'errore sulla frequenza, lavorando a $90°$?
>>> soluzione
**L'errore.** $\Delta\delta=\dfrac{1}{2\pi T\,V\sqrt N}=\dfrac{1}{2\pi\,T\,e^{-T/T_2}\sqrt{\tau/T}}=\dfrac{e^{T/T_2}}{2\pi\sqrt{\tau\,T}}$.
---
**Che cosa minimizzare.** Conviene il logaritmo della parte che dipende da $T$: $g(T)=\tfrac{T}{T_2}-\tfrac12\ln T$.
---
**La derivata.** $g'(T)=\tfrac{1}{T_2}-\tfrac{1}{2T}$, nulla per $T=\tfrac{T_2}{2}$. Prima è negativa e dopo è positiva: è un minimo.
---
**Il significato.** Si aspetta metà del tempo caratteristico dei disturbi. Con attese più brevi si accumula poca fase, con attese più lunghe le frange sono quasi scomparse. L'errore minimo è $\tfrac{1}{2\pi}\sqrt{\tfrac{2e}{\tau\,T_2}}$, e diminuisce se si costruiscono qubit meglio isolati.
:::

## Hai capito? {#domande}

::: domanda Ruolo della prima porta di Hadamard
Nell'interferometria di Ramsey, che cosa succederebbe senza la prima porta $H$?
( ) La fase si accumulerebbe più lentamente. | La velocità di rotazione dipende da $\delta$, e resterebbe uguale.
(x) La fase sarebbe inosservabile, perché $\ket{0}$ sta su un polo. | Ruotare attorno all'asse verticale lascia fermi i poli. Serve uno stato con entrambe le ampiezze.
( ) Le frange avrebbero periodo doppio. | Le frange scomparirebbero: la probabilità finale sarebbe $\tfrac12$ per ogni attesa.
:::

::: domanda Riduzione dell'errore sulla frequenza
Si vuole dimezzare l'errore sulla frequenza, con disturbi trascurabili. Quale scelta basta?
( ) Raddoppiare il numero delle prove. | L'errore si riduce di $\sqrt2$, circa il $29\%$ in meno. Per dimezzarlo servirebbero quattro volte le prove.
(x) Raddoppiare il tempo di attesa. | L'errore è inversamente proporzionale a $T$.
( ) Misurare più volte lo stesso qubit alla fine di ogni prova. | Le letture successive alla prima ripetono il suo risultato e sono prive di informazione nuova.
:::

::: domanda Ripartizione delle copie fra gli assi
Si preparano tremila copie di uno stato sconosciuto. Come conviene usarle per ricostruirlo?
( ) Misurarle tutte lungo $z$, per avere la massima precisione. | Si conoscerebbe bene l'altezza, e la fase relativa resterebbe ignota.
( ) Misurare ogni copia lungo $x$, poi lungo $y$, poi lungo $z$. | La prima misura cambia lo stato, e le altre due descrivono ciò che la prima ha lasciato.
(x) Dividerle in tre gruppi e misurare ciascuno lungo un asse. | Ogni gruppo fornisce una coordinata, e ogni copia si misura una volta sola.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lo schema $H$, attesa, $H$ trasforma una differenza di frequenza in una probabilità: $p_0=\tfrac{1+\cos\varphi}{2}$, con $\varphi=2\pi\delta T$.
- L'errore sulla fase è $\tfrac{1}{\sqrt N}$; quello sulla frequenza si riduce anche allungando l'attesa, finché i disturbi lo permettono.
- Un filtro polarizzatore a $\vartheta$ misura lungo un asse a $2\vartheta$ sulla sfera.
- Uno stato si ricostruisce con molte copie, misurate in tre gruppi lungo tre assi.
- L'imprevedibilità di una misura quantistica è di principio; quella di un simulatore dipende dal seme.
:::

**Prima di questa lezione**: [Misura lungo un asse](unit:qubit-3).

**Dopo questa lezione**: [La radice di NOT](unit:porte-a-un-qubit-1), dove cominciano i circuiti; [Rilassamento e decoerenza](unit:matrici-densita-e-canali-4), quando le frange svaniscono.

**Altrove nella prima galassia**: le stesse frange, ottenute con la luce, sono in [Interferenza e interferometri](unit:physics-28).

**Per approfondire**: N. Ramsey, *A Molecular Beam Resonance Method with Separated Oscillating Fields* (1950); M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezione 8.4.2 per la tomografia.
