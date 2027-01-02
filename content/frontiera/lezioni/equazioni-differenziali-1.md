---
unit: equazioni-differenziali-1
titolo: Equazioni differenziali e problema di Cauchy
sottotitolo: Quando si conosce il ritmo di una grandezza e si cerca la grandezza
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Legge di raffreddamento di Newton
Un caffè esce a $90$ gradi in una stanza a $20$. Dopo cinque minuti è a $70$. Dopo dieci sarà a $50$? E quando arriverà a $40$, la temperatura a cui si beve volentieri? Nessuno conosce in anticipo la formula della temperatura. Si conosce soltanto una regola: più il caffè è caldo rispetto alla stanza, più in fretta si raffredda.
:::

Molte leggi della natura hanno questa forma. Dicono come una grandezza **cambia** in base a quanto vale adesso: una popolazione, una carica elettrica, un'epidemia, un pianeta. Una regola del genere è un'**equazione differenziale**: l'incognita è una funzione intera, e l'informazione disponibile riguarda la sua derivata. In questa lezione impariamo a leggerla come un disegno di pendenze, e a seguirne le soluzioni con il dito prima che con le formule.

## L'idea in parole {#idea}

::: idea Una freccia in ogni punto
$y'=f(x,y)$ assegna una pendenza a ogni punto del piano. Una soluzione è una curva che, dovunque passi, ha esattamente la pendenza scritta lì. Il disegno contiene tutte le soluzioni insieme; il punto di partenza ne sceglie una.
:::

Si pensi a una foglia caduta in un fiume. In ogni punto l'acqua ha una direzione, e la foglia la segue istante per istante, senza conoscere la meta. Due foglie lasciate in punti diversi fanno percorsi diversi, pur obbedendo alla stessa corrente. La corrente è l'equazione, il percorso è la soluzione, il punto in cui la foglia cade è la **condizione iniziale**.

Per il caffè, $T'=-k(T-20)$. Sopra i venti gradi la pendenza è negativa e si scende; a venti è zero e si resta fermi; sotto si sale. Senza risolvere nulla si vede già il finale: qualunque sia la partenza, si arriva alla temperatura della stanza.

L'analogia ha due limiti.

- Una foglia ha inerzia e può tagliare una curva della corrente. Una soluzione segue la pendenza in modo esatto, in ogni punto.
- In un fiume l'acqua si mescola e due foglie possono incontrarsi. Sotto ipotesi miti due soluzioni della stessa equazione non si toccano mai, e la prossima lezione spiega perché.

## L'esperimento guidato {#esperimento}

::: previsione Popolazione iniziale sopra l'equilibrio
$y'=y(1-y)$ descrive una popolazione che cresce fino a riempire lo spazio disponibile, qui uguale a $1$. Che cosa succede se si parte da $1{,}5$?
( ) continua a crescere
(x) scende verso $1$
( ) scende fino a $0$
( ) resta a $1{,}5$
>>> esito
In $1{,}5$ la pendenza è $1{,}5\cdot(-0{,}5)=-0{,}75$: si scende. Avvicinandosi a $1$ la pendenza si spegne, e la curva si appoggia al livello $1$ senza attraversarlo. La popolazione in eccesso si riduce fino a ciò che l'ambiente sostiene.
:::

::: laboratorio pendenze
{"vista":"campo","f":"y*(1-y)","x":[0,8],"y":[-0.4,1.8],"x0":0,"y0":0.1,"scelte":[{"nome":"y′ = y(1 − y)","f":"y*(1-y)","x":[0,8],"y":[-0.4,1.8],"x0":0,"y0":0.1},{"nome":"y′ = x − y","f":"x-y","x":[-1,5],"y":[-2,4],"x0":0,"y0":2},{"nome":"y′ = −y/2","f":"-y/2","x":[0,8],"y":[-3,3],"x0":0,"y0":2.5},{"nome":"y′ = cos x","f":"cos(x)","x":[0,10],"y":[-3,3],"x0":0,"y0":0}]}
---
Tocca il piano per cambiare il punto di partenza. Per la prima equazione prova sopra $1$, fra $0$ e $1$, sotto $0$: quante storie diverse ci sono? Nell'ultima, dove la pendenza dipende soltanto da $x$, che relazione c'è fra due soluzioni qualunque?
:::

La prima ha tre storie: chi parte sopra $1$ scende a $1$, chi parte in mezzo sale a $1$, chi parte sotto $0$ precipita. I livelli $0$ e $1$ sono soluzioni ferme. In $y'=\cos x$ tutte le curve sono copie traslate in verticale di $\sin x$: è il caso già noto delle primitive, dove la costante $C$ sceglie la copia.

## Il formalismo {#formalismo}

::: definizione Equazione differenziale e problema di Cauchy
Un'equazione differenziale lega una funzione incognita $y(x)$ alle sue derivate. L'**ordine** è quello della derivata più alta. Un **problema di Cauchy** del primo ordine è

$$y'=f(x,y),\qquad y(x_0)=y_0.$$

Una **soluzione** è una funzione derivabile che soddisfa entrambe le condizioni su un intervallo contenente $x_0$.
:::

Verificare una soluzione è facile anche quando trovarla è difficile: si deriva e si sostituisce. Per esempio $y=x-1+Ce^{-x}$ soddisfa $y'=x-y$ per ogni $C$, perché $y'=1-Ce^{-x}$ e $x-y=1-Ce^{-x}$. La condizione $y(0)=2$ dà $C=3$.

Quando $f$ dipende soltanto da $y$ l'equazione si dice **autonoma**: la legge è la stessa oggi e domani. Il suo comportamento si legge su una retta sola.

::: lettura Una retta che racconta il futuro
{"w":412,"h":248,"items":[{"t":"line","p":[21.0,132,394.8,132],"c":"muted","w":1.4},{"t":"poly","pts":[[56.6,249.0],[61.4,236.3],[66.2,224.0],[71.0,212.1],[75.8,200.7],[80.6,189.7],[85.4,179.1],[90.2,169.0],[95.0,159.3],[99.9,150.1],[104.7,141.3],[109.5,132.9],[114.3,125.0],[119.1,117.5],[123.9,110.4],[128.7,103.8],[133.5,97.6],[138.3,91.9],[143.1,86.6],[147.9,81.7],[152.7,77.3],[157.5,73.3],[162.3,69.7],[167.1,66.6],[171.9,63.9],[176.8,61.7],[181.6,59.9],[186.4,58.5],[191.2,57.6],[196.0,57.1],[200.8,57.0],[205.6,57.4],[210.4,58.2],[215.2,59.5],[220.0,61.2],[224.8,63.3],[229.6,65.9],[234.4,68.9],[239.2,72.3],[244.0,76.2],[248.8,80.5],[253.6,85.3],[258.5,90.5],[263.3,96.1],[268.1,102.2],[272.9,108.7],[277.7,115.6],[282.5,123.0],[287.3,130.8],[292.1,139.1],[296.9,147.8],[301.7,156.9],[306.5,166.4],[311.3,176.4],[316.1,186.9],[320.9,197.8],[325.7,209.1],[330.5,220.8],[335.3,233.0],[340.2,245.7],[345.0,258.7]],"c":"force2","w":3,"parte":"f"},{"t":"arrow","p":[88.6,132,35.2,132],"c":"force3","w":3.2,"parte":"f"},{"t":"arrow","p":[142.0,132,184.8,132],"c":"force3","w":3.2,"parte":"f"},{"t":"arrow","p":[209.7,132,252.4,132],"c":"force3","w":3.2,"parte":"f"},{"t":"arrow","p":[362.8,132,316.5,132],"c":"force3","w":3.2,"parte":"f"},{"t":"circle","p":[110,132,7.5],"c":"force","parte":"i"},{"t":"circle","p":[110,132,3.6],"c":"body","parte":"i"},{"t":"circle","p":[288,132,7.5],"c":"accent","parte":"s"},{"t":"text","p":[126,158],"s":"0","size":17,"c":"force","parte":"i"},{"t":"text","p":[272,158],"s":"1","size":17,"c":"accent","parte":"s"},{"t":"text","p":[62,110],"s":"instabile","size":14.5,"c":"force","parte":"i"},{"t":"text","p":[332,110],"s":"stabile","size":14.5,"c":"accent","parte":"s"},{"t":"text","p":[199.0,45.0],"s":"y′ = y(1 − y)","size":16,"c":"force2","parte":"f"},{"t":"text","p":[391.2,120],"s":"y","size":16,"c":"muted","i":true}]}
---
$$y'=\parte{f}{y(1-y)}\qquad\parte{i}{y=0}\qquad\parte{s}{y=1}$$

[f] $y(1-y)$ : sopra l'asse si cresce, sotto si cala: le frecce seguono il segno
[i] $y=0$ : equilibrio instabile: le frecce se ne allontanano
[s] $y=1$ : equilibrio stabile: le frecce vi arrivano da entrambi i lati
:::

::: definizione Equilibri
Un valore $\bar y$ con $f(\bar y)=0$ è un **equilibrio**: la funzione costante $y=\bar y$ è una soluzione. È **stabile** se chi parte vicino resta vicino, e **attrattivo** se vi ritorna. Se $f'(\bar y)<0$ l'equilibrio è stabile e attrattivo; se $f'(\bar y)>0$ è instabile.
:::

Le equazioni si scrivono traducendo una frase. Il metodo più sicuro è un bilancio: ritmo di variazione uguale a ciò che entra meno ciò che esce, ciascuno per unità di tempo.

| Frase | Equazione |
|---|---|
| ogni nucleo decade con la stessa probabilità in ogni istante | $N'=-\lambda N$ |
| ci si raffredda in proporzione alla differenza | $T'=-k(T-T_a)$ |
| si cresce in proporzione, con un tetto $K$ | $P'=rP\left(1-\tfrac PK\right)$ |
| massa per accelerazione uguale forza | $m\,x''=F(x,x')$ |

Dal disegno si può anche calcolare. Partendo da un punto si segue la pendenza per un tratto $h$, si rilegge la pendenza nel punto raggiunto, si prosegue: $y_{n+1}=y_n+h\,f(x_n,y_n)$. È il **metodo di Eulero**, e il laboratorio lo mostra spuntando «Passi di Eulero».

::: approfondimento Anagramma di Newton a Leibniz
Nel 1676 Newton scrisse a Leibniz una lunga lettera, in cui dichiarava di possedere un metodo potente senza svelarlo. Per garantirsi la priorità inserì un anagramma: una fila di lettere, `6accdae13eff7i3l…`, che riordinate danno una frase latina. Tradotta liberamente, dice che è utile risolvere equazioni che contengono quantità e i loro ritmi di variazione. Era il cuore della sua fisica: le leggi del moto fissano le derivate, e il moto dei pianeti si trova risolvendo. Tre secoli dopo le previsioni del tempo, le orbite delle sonde e i modelli di un'epidemia partono dalla stessa idea, con il calcolatore al posto della penna.
:::

## Le dimostrazioni {#dimostrazione}

**Perché il segno di $f'$ decide la stabilità.** Sia $f(\bar y)=0$ e $f'(\bar y)<0$. Vicino a $\bar y$ la funzione $f$ è positiva a sinistra e negativa a destra. Una soluzione che parte poco sotto $\bar y$ ha quindi derivata positiva e sale; una che parte poco sopra scende. Entrambe si muovono verso $\bar y$ e lo raggiungono come limite: un limite diverso $\ell$ richiederebbe $f(\ell)=0$, e vicino a $\bar y$ l'unico zero è $\bar y$. Con $f'(\bar y)>0$ i segni sono scambiati e ci si allontana. $\square$

**Con quale rapidità.** Posto $u=y-\bar y$, lo sviluppo di Taylor dà $u'=f(\bar y+u)\approx f'(\bar y)\,u$. Vicino all'equilibrio lo scarto si comporta come $e^{f'(\bar y)\,x}$: la derivata di $f$ è anche la velocità del ritorno.

## Esempi svolti {#esempi}

::: esempio Tempo per una temperatura assegnata
$T'=-k(T-20)$, $T(0)=90$, $T(5)=70$.

**La soluzione.** $T=20+70e^{-kt}$: si verifica derivando, $T'=-70ke^{-kt}=-k(T-20)$, e $T(0)=90$.

**La costante.** $70=20+70e^{-5k}$ dà $k=\tfrac15\ln\tfrac75=0{,}0673$ al minuto.

**Le risposte.** Dopo dieci minuti è a $55{,}7$ gradi: nel secondo intervallo ha perso $14{,}3$ gradi, meno dei $20$ del primo. Arriva a $40$ quando $e^{-kt}=\tfrac27$, cioè dopo $18{,}6$ minuti.
:::

::: esempio Miscelazione in un serbatoio
Un serbatoio contiene $100$ litri di acqua pura. Entrano $2$ litri al minuto con $30$ grammi di sale per litro, la miscela resta omogenea, e ne escono $2$ litri al minuto. Quanto sale c'è dopo molto tempo?

**Il bilancio.** Entrano $60$ grammi al minuto. Escono $2\cdot\tfrac Q{100}=\tfrac Q{50}$. Quindi $Q'=60-\tfrac Q{50}$.

**L'equilibrio.** $60=\tfrac Q{50}$ dà $Q=3000$ grammi, cioè la concentrazione dell'acqua che entra. La derivata del secondo membro è $-\tfrac1{50}<0$: l'equilibrio è stabile.

**Il tempo.** Lo scarto cala come $e^{-t/50}$: per arrivare al $90\%$ servono $50\ln10\approx115$ minuti.
:::

Il programma segue le pendenze del caffè con il metodo di Eulero, a passi sempre più corti.

```python Seguire le pendenze
from math import exp, log

k = log(7 / 5) / 5
vera = 20 + 70 * exp(-20 * k)
print("  h     T(20)    errore")
for h in (5, 2, 1, 0.5, 0.1):
    T = 90.0
    for _ in range(round(20 / h)):
        T += h * (-k * (T - 20))
    print(f"{h:4}  {T:7.3f}  {T - vera:+.3f}")
print(f"esatta {vera:7.3f}")
>>> uscita
  h     T(20)    errore
   5   33.569  -4.653
   2   36.494  -1.728
   1   37.378  -0.844
 0.5   37.804  -0.417
 0.1   38.139  -0.083
esatta  38.222
```

Dimezzando il passo l'errore si dimezza: Eulero è un metodo di ordine $1$. La stima sta sempre sotto, perché ogni tangente ignora che il raffreddamento rallenta.

## Gli errori tipici {#errori}

::: errore Soluzione intesa come numero
La soluzione di $y'=2y$ è una funzione, $Ce^{2x}$. Mettere $y'=0$ e trovare $y=0$ dà soltanto l'equilibrio, una delle infinite soluzioni.
:::

::: errore Ritmo di variazione creduto costante
Il caffè perde $20$ gradi in cinque minuti, e con una proporzione sarebbe a $-10$ dopo venticinque. Il ritmo cambia insieme alla temperatura, e la proporzione vale soltanto per tempi brevissimi.
:::

::: errore Condizione iniziale omessa
Un'equazione da sola descrive una famiglia. Per un'equazione del secondo ordine servono due dati: di un sasso lanciato occorre sapere dove parte e con quale velocità.
:::

## Esercizi {#esercizi}

::: esercizio Verifica di una soluzione [base]
Verifica che $y=\tfrac1{1+Ce^{-x}}$ risolve $y'=y(1-y)$ e trova $C$ se $y(0)=\tfrac1{10}$.
>>> soluzione
**La derivata.** $y'=\tfrac{Ce^{-x}}{(1+Ce^{-x})^2}$.
---
**Il secondo membro.** $1-y=\tfrac{Ce^{-x}}{1+Ce^{-x}}$, e il prodotto con $y$ dà la stessa espressione.
---
**La costante.** $1+C=10$, quindi $C=9$. È la curva di partenza del laboratorio.
:::

::: esercizio Equilibri e stabilità [base]
Trova gli equilibri di $y'=y^2-4$, di' quali sono stabili e descrivi che cosa fa chi parte da $1$ e chi parte da $3$.
>>> soluzione
**Gli equilibri.** $y=2$ e $y=-2$. La derivata del secondo membro è $2y$: in $2$ vale $4$, instabile; in $-2$ vale $-4$, stabile.
---
**Le due storie.** Da $1$ la pendenza è $-3$: si scende verso $-2$. Da $3$ è $5$, e la crescita accelera senza fine.
:::

::: esercizio Velocità limite di un paracadutista [medio]
Un paracadutista di $80$ kg cade con resistenza dell'aria $c\,v^2$, $c=0{,}25$ kg/m. Scrivi l'equazione per $v$ e trova la velocità limite.
>>> soluzione
**L'equazione.** $80\,v'=80\cdot9{,}81-0{,}25\,v^2$.
---
**L'equilibrio.** $v=\sqrt{\tfrac{784{,}8}{0{,}25}}=56$ m/s, circa $200$ km/h.
---
**La stabilità.** Il secondo membro decresce per $v>0$: chi va più piano accelera, chi va più forte rallenta. Aprendo il paracadute $c$ aumenta, e l'equilibrio si sposta in basso.
:::

::: esercizio Due passi del metodo di Eulero [medio]
Per $y'=x-y$ con $y(0)=2$, fai due passi di Eulero con $h=0{,}5$ e confronta con la soluzione $y=x-1+3e^{-x}$ in $x=1$.
>>> soluzione
**Il primo passo.** Pendenza $0-2=-2$: $y=2-1=1$ in $x=0{,}5$.
---
**Il secondo.** Pendenza $0{,}5-1=-0{,}5$: $y=0{,}75$ in $x=1$.
---
**Il confronto.** Il valore esatto è $3e^{-1}=1{,}104$. L'errore è $0{,}35$, grande: con passi così lunghi la pendenza iniziale viene usata troppo a lungo.
:::

::: esercizio Prelievo massimo sostenibile [avanzato]
Una popolazione di pesci segue $y'=y(1-y)-c$, dove $c$ è il prelievo. Studia gli equilibri al variare di $c$. Che cosa succede a $c=\tfrac14$?
>>> soluzione
**Gli equilibri.** $y^2-y+c=0$: $y=\tfrac{1\pm\sqrt{1-4c}}2$.
---
**Prelievo moderato.** Per $c<\tfrac14$ sono due. Il maggiore è stabile, il minore instabile ed è una soglia: sotto di essa la popolazione si estingue.
---
**La soglia.** A $c=\tfrac14$ i due equilibri si fondono in $\tfrac12$; oltre, spariscono, e la popolazione crolla da qualunque valore. Un aumento minimo del prelievo cambia il destino: si chiama biforcazione, ed è il motivo per cui le riserve di pesca possono crollare all'improvviso.
:::

## Hai capito? {#domande}

::: domanda Campo di pendenze di un'equazione autonoma
In un campo di pendenze tutti i trattini sulla stessa orizzontale sono paralleli. Che cosa si deduce?
( ) La pendenza dipende soltanto da $x$. | In quel caso sarebbero paralleli i trattini sulla stessa verticale.
(x) L'equazione è autonoma. | Lungo un'orizzontale cambia soltanto $x$, e la pendenza lo ignora.
( ) Le soluzioni sono rette. | La pendenza cambia salendo o scendendo, e la curva piega.
:::

::: domanda Comportamento asintotico senza formula
$y'=3-y$ con $y(0)=10$. Per $x\to\infty$ la soluzione tende a:
( ) $10$ | È il punto di partenza, dove la pendenza è $-7$.
(x) $3$ | È l'unico equilibrio, e il secondo membro ha derivata $-1$: attrae.
( ) $0$ | In $0$ la pendenza è $3$: di lì si riparte salendo.
:::

::: domanda Modello matematico di una diffusione
«Una voce si diffonde in proporzione agli incontri fra chi la sa e chi la ignora.» Con $y$ la frazione di chi la sa:
( ) $y'=ky$ | Manca chi la ignora: quando tutti sanno, la diffusione deve fermarsi.
( ) $y'=k(1-y)$ | Con $y=0$ nessuno potrebbe raccontarla, eppure la derivata sarebbe positiva.
(x) $y'=ky(1-y)$ | Gli incontri utili sono proporzionali al prodotto delle due frazioni.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un'equazione differenziale assegna una pendenza a ogni punto; una soluzione la rispetta ovunque.
- La condizione iniziale sceglie una curva nella famiglia.
- Gli equilibri sono gli zeri di $f$, stabili dove $f$ passa da positiva a negativa.
- Un bilancio fra entrate e uscite è il modo più sicuro di scriverne una.
:::

**Prima di questa lezione**: [Teorema fondamentale del calcolo](unit:integrali-propri-e-impropri-2).

**Dopo questa lezione**: [Esistenza e unicità della soluzione](unit:equazioni-differenziali-2).

**Per approfondire**: S. H. Strogatz, *Nonlinear Dynamics and Chaos*, i capitoli 2 e 3; V. I. Arnold, *Equazioni differenziali ordinarie*, il primo capitolo.
