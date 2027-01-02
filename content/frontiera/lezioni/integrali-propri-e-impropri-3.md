---
unit: integrali-propri-e-impropri-3
titolo: Ricerca delle primitive
sottotitolo: Leggere al contrario le regole di derivazione, e sapere quando fermarsi
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Asimmetria fra derivazione e integrazione
Derivare $x\sin(x^2)$ richiede trenta secondi e nessuna fantasia. Risalire da $x\cos(x^2)$ alla sua primitiva è facile se si vede il trucco. Togliendo la $x$ davanti, $\cos(x^2)$, il trucco sparisce: una primitiva esiste, e nessuna combinazione di funzioni note la esprime. Come si procede quando la strada di ritorno è senza segnali?
:::

La derivazione è un procedimento meccanico: a ogni operazione corrisponde una regola. L'integrazione è un riconoscimento, e i riconoscimenti si allenano. In questa lezione rileggiamo al contrario la regola della catena e quella del prodotto, impariamo a spezzare le frazioni e costruiamo un ordine in cui provare le cose. Alla fine stabiliamo anche un criterio per smettere di cercare e passare al calcolo numerico, che è una risposta altrettanto buona.

## L'idea in parole {#idea}

::: idea Ogni regola di derivazione, letta al contrario
La regola della catena letta al contrario è la **sostituzione**: si cambia unità di misura sull'asse finché la funzione diventa familiare. La regola del prodotto letta al contrario è l'integrazione **per parti**: si scambia un'area con quella che le sta accanto nello stesso rettangolo.
:::

La sostituzione somiglia a un cambio di valuta. Una spesa in dollari e la stessa spesa in euro sono la stessa spesa, purché si converta ogni importo. Passando da $x$ a $u=x^2$ ogni tratto dell'asse si allunga o si accorcia, e il fattore di conversione è la derivata: $du=2x\,dx$. Chi cambia la variabile e dimentica il fattore ha sommato euro e dollari.

L'integrazione per parti somiglia invece a un baratto. Nel rettangolo disegnato più avanti una curva separa due regioni; la somma delle due aree è nota, perché è un'area rettangolare. Conoscerne una equivale a conoscere l'altra, e si sceglie di calcolare la più comoda.

L'analogia ha due limiti.

- Il cambio fra valute è un numero fisso in un dato momento. Qui varia da punto a punto lungo l'asse.
- Ogni somma si può convertire. Una sostituzione è utile soltanto se ciò che resta è più semplice di prima, e questo si scopre provando.

## L'esperimento guidato {#esperimento}

::: previsione Riconoscimento di una sostituzione
Per quale di questi integrali la sostituzione $u=x^2$ funziona subito?
( ) $\int\cos(x^2)\,dx$
(x) $\int x\,e^{x^2}\,dx$
( ) $\int x^2\cos x\,dx$
( ) $\int e^{x}\cos x\,dx$
>>> esito
Serve la derivata di $u$, cioè $2x$, fra i fattori. In $x\,e^{x^2}$ c'è, a meno del $2$: $\int x\,e^{x^2}dx=\tfrac12\int e^u\,du=\tfrac12e^{x^2}+C$. Nel primo manca; gli ultimi due sono prodotti, e si trattano per parti.
:::

::: laboratorio funzioni
{"vista":"area","f":"x*exp(-x^2)","x":[0,2],"n":64,"regola":"centro","scelte":[{"nome":"x·e^(−x²), 0…2","f":"x*exp(-x^2)","x":[0,2],"n":64,"regola":"centro"},{"nome":"x·sin x, 0…π","f":"x*sin(x)","x":[0,3.141592654],"n":64,"regola":"centro"},{"nome":"ln x, 1…e","f":"ln(x)","x":[1,2.718281828],"n":64,"regola":"centro"},{"nome":"1/(x² + 3x + 2), 0…1","f":"1/(x^2+3*x+2)","x":[0,1],"n":64,"regola":"centro"}]}
---
Usa il laboratorio come correttore. Calcola a mano ciascuna delle quattro aree con i metodi di questa lezione, poi confronta con il valore numerico. Se differiscono, l'errore più comune è un segno, il secondo è un fattore dimenticato.
:::

Un consiglio di metodo: scrivi il risultato prima di guardare la riga «area esatta», e annota accanto quale regola hai usato. Dopo una decina di integrali l'elenco delle annotazioni vale più di una tavola di primitive.

I valori esatti sono $\tfrac12(1-e^{-4})=0{,}4908$, $\pi=3{,}1416$, $1$ e $\ln\tfrac43=0{,}2877$. Il primo viene da una sostituzione, il secondo e il terzo da un'integrazione per parti, il quarto da una frazione spezzata in due.

## Il formalismo {#formalismo}

::: legge Integrazione per sostituzione
Se $u=g(x)$ ha derivata continua, $\displaystyle\int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$. Cambiano la variabile, il differenziale e gli estremi: tutti e tre insieme.
:::

::: legge Integrazione per parti
Se $u$ e $v$ hanno derivata continua, $\displaystyle\int_a^bu\,v'\,dx=\big[u\,v\big]_a^b-\int_a^bu'\,v\,dx$.
:::

::: lettura Due aree in un rettangolo
{"w":412,"h":262,"items":[{"t":"poly","pts":[[116.2,226],[116.2,188.5],[121.9,188.3],[127.5,187.7],[133.2,186.9],[138.8,185.9],[144.5,184.7],[150.1,183.3],[155.8,181.8],[161.4,180.1],[167.1,178.2],[172.8,176.2],[178.4,174.0],[184.1,171.7],[189.7,169.3],[195.4,166.7],[201.0,164.0],[206.7,161.1],[212.3,158.1],[218.0,155.0],[223.6,151.8],[229.3,148.5],[235.0,145.0],[240.6,141.4],[246.3,137.8],[251.9,133.9],[257.6,130.0],[263.2,126.0],[268.9,121.9],[274.5,117.6],[280.2,113.2],[285.8,108.8],[291.5,104.2],[297.2,99.5],[302.8,94.8],[308.5,89.9],[314.1,84.9],[319.8,79.8],[325.4,74.6],[331.1,69.4],[336.7,64.0],[342.4,58.5],[342.4,226]],"close":true,"fill":true,"c":"force2","parte":"v"},{"t":"poly","pts":[[46,188.5],[116.2,188.5],[121.9,188.3],[127.5,187.7],[133.2,186.9],[138.8,185.9],[144.5,184.7],[150.1,183.3],[155.8,181.8],[161.4,180.1],[167.1,178.2],[172.8,176.2],[178.4,174.0],[184.1,171.7],[189.7,169.3],[195.4,166.7],[201.0,164.0],[206.7,161.1],[212.3,158.1],[218.0,155.0],[223.6,151.8],[229.3,148.5],[235.0,145.0],[240.6,141.4],[246.3,137.8],[251.9,133.9],[257.6,130.0],[263.2,126.0],[268.9,121.9],[274.5,117.6],[280.2,113.2],[285.8,108.8],[291.5,104.2],[297.2,99.5],[302.8,94.8],[308.5,89.9],[314.1,84.9],[319.8,79.8],[325.4,74.6],[331.1,69.4],[336.7,64.0],[342.4,58.5],[46,58.5]],"close":true,"fill":true,"c":"force","parte":"u"},{"t":"line","p":[38.2,226,397.0,226],"c":"muted","w":1.4},{"t":"line","p":[46,233.5,46,26],"c":"muted","w":1.4},{"t":"poly","pts":[[116.2,188.5],[121.9,188.3],[127.5,187.7],[133.2,186.9],[138.8,185.9],[144.5,184.7],[150.1,183.3],[155.8,181.8],[161.4,180.1],[167.1,178.2],[172.8,176.2],[178.4,174.0],[184.1,171.7],[189.7,169.3],[195.4,166.7],[201.0,164.0],[206.7,161.1],[212.3,158.1],[218.0,155.0],[223.6,151.8],[229.3,148.5],[235.0,145.0],[240.6,141.4],[246.3,137.8],[251.9,133.9],[257.6,130.0],[263.2,126.0],[268.9,121.9],[274.5,117.6],[280.2,113.2],[285.8,108.8],[291.5,104.2],[297.2,99.5],[302.8,94.8],[308.5,89.9],[314.1,84.9],[319.8,79.8],[325.4,74.6],[331.1,69.4],[336.7,64.0],[342.4,58.5]],"c":"ax","w":3},{"t":"poly","pts":[[46,58.5],[342.4,58.5],[342.4,226]],"c":"force3","w":2.6,"parte":"r"},{"t":"poly","pts":[[46,188.5],[116.2,188.5],[116.2,226]],"c":"force3","w":2.6,"dash":true,"parte":"r"},{"t":"rect","p":[220.5,172.0,80,32],"c":"body","r":6,"parte":"v"},{"t":"rect","p":[95.69999999999999,90.5,80,32],"c":"body","r":6,"parte":"u"},{"t":"text","p":[260.5,195.0],"s":"∫ u dv","size":19,"c":"force2","parte":"v"},{"t":"text","p":[135.7,113.5],"s":"∫ v du","size":19,"c":"force","parte":"u"},{"t":"text","p":[116.2,247],"s":"v₁","size":16,"c":"muted","i":true},{"t":"text","p":[342.4,247],"s":"v₂","size":16,"c":"muted","i":true},{"t":"text","p":[26,194.5],"s":"u₁","size":16,"c":"muted","i":true},{"t":"text","p":[26,64.5],"s":"u₂","size":16,"c":"muted","i":true}]}
---
$$\parte{v}{\int u\,dv}+\parte{u}{\int v\,du}=\parte{r}{u_2v_2-u_1v_1}$$

[v] $\int u\,dv$ : l'area sotto la curva, letta dal basso
[u] $\int v\,du$ : l'area a sinistra della curva, letta di lato
[r] $u_2v_2-u_1v_1$ : il rettangolo grande meno quello piccolo
:::

La formula serve quando l'area di lato è più facile di quella sotto. Si sceglie come $u$ il fattore che derivando si semplifica: un logaritmo prima di tutto, poi le potenze di $x$; seni ed esponenziali si lasciano a $v'$, perché integrandoli restano come sono.

| Riconosco | Provo | Esempio |
|---|---|---|
| una funzione e la sua derivata | sostituzione | $\int\tfrac{\ln x}x\,dx=\tfrac{\ln^2x}2$ |
| potenza per seno o esponenziale | per parti | $\int x\,e^x\,dx=(x-1)\,e^x$ |
| un logaritmo o un arcotangente soli | per parti con $v'=1$ | $\int\ln x\,dx=x\ln x-x$ |
| un quoziente di polinomi | fratti semplici | $\int\tfrac{dx}{x^2-1}=\tfrac12\ln\left\vert\tfrac{x-1}{x+1}\right\vert$ |
| $\sqrt{a^2-x^2}$ | $x=a\sin t$ | $\int_0^a\sqrt{a^2-x^2}\,dx=\tfrac{\pi a^2}4$ |

Una frazione si spezza quando il denominatore si fattorizza: $\tfrac1{(x+1)(x+2)}=\tfrac A{x+1}+\tfrac B{x+2}$. Moltiplicando per $x+1$ e ponendo $x=-1$ si legge $A=1$; allo stesso modo $B=-1$. Se il numeratore ha grado uguale o maggiore, prima si divide.

Quando il denominatore contiene un fattore di secondo grado senza radici reali, come $x^2+1$, il pezzo corrispondente ha la forma $\tfrac{Ax+B}{x^2+1}$ e porta un logaritmo e un arcotangente. Con questi tre mattoni, potenze di $\tfrac1{x-a}$, logaritmi e arcotangenti, ogni quoziente di polinomi ha una primitiva elementare: è una delle poche classi in cui il successo è garantito in partenza.

Davanti a un integrale nuovo conviene un ordine fisso.

1. **Semplificare.** Sviluppare un quadrato, dividere i polinomi, usare un'identità come $\cos^2x=\tfrac{1+\cos2x}2$.
2. **Guardare la simmetria.** Fra $-a$ e $a$ una funzione dispari dà zero, una pari il doppio di metà: $\int_{-2}^2x^3\cos x\,dx=0$ senza altri conti.
3. **Cercare una funzione con accanto la sua derivata.** Se c'è, sostituire.
4. **Provare per parti**, se c'è un prodotto o un logaritmo solo.
5. **Passare ai numeri.** Dopo qualche minuto senza progressi, una stima a strisce con errore controllato è una risposta completa.

Due verifiche costano poco e scoprono quasi ogni errore: derivare il risultato, e confrontare l'integrale definito con una stima a strisce.

::: approfondimento Teorema di Liouville
Nel 1835 Joseph Liouville dimostrò che le primitive di $e^{-x^2}$, di $\tfrac{\sin x}x$ e di molte altre funzioni semplici sfuggono a ogni combinazione finita di potenze, radici, esponenziali, logaritmi e funzioni trigonometriche. Le aree ci sono, e manca soltanto un nome per scriverle. Alle più usate il nome è stato dato: la funzione degli errori per la campana, il seno integrale per le antenne, gli integrali ellittici per il pendolo ampio. Nel 1969 Robert Risch trovò un procedimento che decide, per una classe vastissima di funzioni, se una primitiva elementare esiste e in caso affermativo la costruisce: i programmi di calcolo simbolico ne usano una versione. Un problema che per tre secoli aveva chiesto intuito è diventato in larga parte un algoritmo.
:::

## Le dimostrazioni {#dimostrazione}

**La sostituzione.** Sia $F$ una primitiva di $f$. Per la regola della catena $\tfrac d{dx}F(g(x))=f(g(x))\,g'(x)$. Quindi l'integrale di sinistra è $F(g(b))-F(g(a))$, che è anche il valore di quello di destra. $\square$

**Integrazione per parti.** $(uv)'=u'v+uv'$. Integrando fra $a$ e $b$ il primo membro dà $\big[uv\big]_a^b$; si porta a destra $\int u'v$. $\square$

## Esempi svolti {#esempi}

::: esempio Sostituzione in un integrale definito
$\displaystyle\int_0^2x\,e^{-x^2}dx$

**La variabile.** $u=x^2$, $du=2x\,dx$, quindi $x\,dx=\tfrac12du$.

**Gli estremi.** $x=0$ diventa $u=0$, $x=2$ diventa $u=4$.

**L'integrale.** $\tfrac12\int_0^4e^{-u}du=\tfrac12\left(1-e^{-4}\right)=0{,}4908$. Tornare a $x$ è superfluo, perché gli estremi sono già convertiti.
:::

::: esempio Integrazione per parti ciclica
$I=\displaystyle\int e^x\cos x\,dx$

**Prima volta per parti.** $u=\cos x$, $v'=e^x$: $I=e^x\cos x+\int e^x\sin x\,dx$.

**Seconda volta.** $\int e^x\sin x\,dx=e^x\sin x-\int e^x\cos x\,dx=e^x\sin x-I$.

**L'equazione.** $2I=e^x(\cos x+\sin x)$, quindi $I=\tfrac{e^x}2(\sin x+\cos x)+C$. L'integrale è tornato uguale a sé stesso, e questo è bastato per trovarlo.
:::

::: esempio Integrale del logaritmo
$\displaystyle\int_1^e\ln x\,dx$

**Il prodotto nascosto.** $\ln x=\ln x\cdot1$. Si prende $u=\ln x$ e $v'=1$, quindi $u'=\tfrac1x$ e $v=x$.

**La formula.** $\big[x\ln x\big]_1^e-\int_1^ex\cdot\tfrac1x\,dx=e-(e-1)=1$.

**Lo sguardo sulla figura.** L'area sotto $\ln x$ fra $1$ ed $e$ è un rettangolo di base $e$ e altezza $1$ meno l'area a sinistra della curva, cioè $\int_0^1e^y\,dy=e-1$. È il disegno di questa lezione, letto di lato.
:::

::: esempio Equazione logistica
Una popolazione $y$, misurata in frazione del massimo, cresce al ritmo $y(1-y)$ al mese. Quanto tempo impiega a passare dal $10\%$ al $90\%$?

**Il tempo come integrale.** Per crescere di $dy$ serve il tempo $\tfrac{dy}{y(1-y)}$: il totale è $\int_{0{,}1}^{0{,}9}\tfrac{dy}{y(1-y)}$.

**I fratti.** $\tfrac1{y(1-y)}=\tfrac1y+\tfrac1{1-y}$, con primitiva $\ln\tfrac y{1-y}$.

**Il risultato.** $\ln9-\ln\tfrac19=2\ln9\approx4{,}4$ mesi. Rivedremo questa curva fra le equazioni differenziali, dove lo stesso integrale nasce da un metodo generale: raccogliere da una parte tutto ciò che contiene $y$.
:::

Il programma fa la verifica consigliata: confronta la derivata numerica di ogni primitiva con la funzione, in tre punti.

```python Controllare un'intera pagina di primitive
from math import atan, cos, exp, log, sin

prove = {
    "x e^x": (lambda x: x * exp(x), lambda x: (x - 1) * exp(x)),
    "ln x": (lambda x: log(x), lambda x: x * log(x) - x),
    "e^x cos x": (lambda x: exp(x) * cos(x), lambda x: exp(x) * (sin(x) + cos(x)) / 2),
    "arctan x": (lambda x: atan(x), lambda x: x * atan(x) - log(1 + x * x)),
}
h = 1e-5
for nome, (f, F) in prove.items():
    scarto = max(abs((F(x + h) - F(x - h)) / (2 * h) - f(x)) for x in (0.5, 1.0, 2.0))
    esito = "giusta" if scarto < 1e-6 else "sbagliata"
    print(f"{nome:10} {esito:10} {scarto:.1e}")
>>> uscita
x e^x      giusta     5.9e-10
ln x       giusta     6.5e-11
e^x cos x  giusta     2.3e-10
arctan x   sbagliata  5.0e-01
```

L'ultima primitiva contiene un errore vero, lasciato apposta: il fattore giusto davanti al logaritmo è $\tfrac12$, perché la derivata di $1+x^2$ è $2x$.

## Gli errori tipici {#errori}

::: errore Estremi non aggiornati dopo la sostituzione
In $\int_0^2x\,e^{-x^2}dx$ con $u=x^2$ gli estremi diventano $0$ e $4$. Lasciando $0$ e $2$ si ottiene $0{,}4323$, un numero credibile e sbagliato.
:::

::: errore Integrale di un prodotto fattore per fattore
L'integrale di $x\cos x$ è $x\sin x+\cos x$. Moltiplicare le due primitive darebbe $\tfrac{x^2}2\sin x$, e basta derivarlo per vedere che è un'altra cosa.
:::

::: errore Scelta inefficace delle parti
In $\int x\,e^x\,dx$ con $u=e^x$ e $v'=x$ compare $\int\tfrac{x^2}2e^x\,dx$, più difficile di prima. Se l'integrale nuovo è peggiore, si scambiano i ruoli. Un altro giro a vuoto nasce scambiandoli a metà strada: la seconda integrazione annulla la prima e si ritorna al punto di partenza.
:::

## Esercizi {#esercizi}

::: esercizio Integrali per sostituzione [base]
Calcola $\int\cos(3x)\,dx$, $\int\tfrac{x}{1+x^2}\,dx$ e $\int_0^{\pi/2}\sin^2x\cos x\,dx$.
>>> soluzione
**La prima.** $u=3x$: $\tfrac13\sin(3x)+C$.
---
**La seconda.** $u=1+x^2$: $\tfrac12\ln(1+x^2)+C$.
---
**La terza.** $u=\sin x$, estremi $0$ e $1$: $\int_0^1u^2du=\tfrac13$.
:::

::: esercizio Integrazione per parti ripetuta [base]
Calcola $\int_0^\pi x\sin x\,dx$ e $\int x^2e^x\,dx$.
>>> soluzione
**Il primo.** $\big[-x\cos x\big]_0^\pi+\int_0^\pi\cos x\,dx=\pi+0=\pi$.
---
**Il secondo.** $x^2e^x-2\int xe^x\,dx=(x^2-2x+2)\,e^x+C$. Ogni passaggio abbassa di uno il grado della potenza.
:::

::: esercizio Scomposizione in fratti semplici [medio]
Calcola $\int_0^1\dfrac{dx}{x^2+3x+2}$ e $\int\dfrac{x^2}{x^2+1}\,dx$.
>>> soluzione
**Il primo.** $\tfrac1{(x+1)(x+2)}=\tfrac1{x+1}-\tfrac1{x+2}$, quindi $\left[\ln\tfrac{x+1}{x+2}\right]_0^1=\ln\tfrac23-\ln\tfrac12=\ln\tfrac43$.
---
**Il secondo.** I gradi sono uguali, e si divide: $1-\tfrac1{x^2+1}$. L'integrale è $x-\arctan x+C$.
:::

::: esercizio Sostituzione trigonometrica e area del cerchio [medio]
Con $x=a\sin t$ calcola $\int_0^a\sqrt{a^2-x^2}\,dx$ e ricava l'area del cerchio di raggio $a$.
>>> soluzione
**La conversione.** $dx=a\cos t\,dt$, $\sqrt{a^2-x^2}=a\cos t$, estremi $0$ e $\tfrac\pi2$.
---
**L'integrale.** $a^2\int_0^{\pi/2}\cos^2t\,dt=a^2\int_0^{\pi/2}\tfrac{1+\cos2t}2\,dt=\tfrac{\pi a^2}4$.
---
**Il cerchio.** Quattro quarti: $\pi a^2$.
:::

::: esercizio Formula ricorsiva per le potenze del seno [avanzato]
Sia $I_n=\int_0^{\pi/2}\sin^nx\,dx$. Dimostra per parti che $I_n=\tfrac{n-1}nI_{n-2}$ e calcola $I_4$ e $I_5$.
>>> soluzione
**Le parti.** $u=\sin^{n-1}x$, $v'=\sin x$: il termine ai bordi è zero e $I_n=(n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,dx$.
---
**L'equazione.** Con $\cos^2x=1-\sin^2x$: $I_n=(n-1)(I_{n-2}-I_n)$, da cui $nI_n=(n-1)I_{n-2}$.
---
**I valori.** $I_0=\tfrac\pi2$, $I_1=1$. $I_4=\tfrac34\cdot\tfrac12\cdot\tfrac\pi2=\tfrac{3\pi}{16}\approx0{,}589$; $I_5=\tfrac45\cdot\tfrac23=\tfrac8{15}\approx0{,}533$.
:::

## Hai capito? {#domande}

::: domanda Scelta del metodo per $\int x^3\ln x\,dx$
Per $\int x^3\ln x\,dx$ la prima mossa sensata è:
( ) La sostituzione $u=x^3$. | Resta $\ln x$, che in $u$ si trascina una radice.
(x) Per parti, con $u=\ln x$. | Derivando il logaritmo diventa $\tfrac1x$, e resta una potenza: $\tfrac{x^4}4\ln x-\tfrac{x^4}{16}$.
( ) Per parti, con $u=x^3$. | Servirebbe la primitiva di $\ln x$, e l'integrale si complica.
:::

::: domanda Fattore di scala in una sostituzione
Con $u=5x+1$, l'integrale $\int_0^1(5x+1)^3\,dx$ diventa:
( ) $\int_0^1u^3\,du$ | Mancano la conversione di $dx$ e quella degli estremi.
( ) $5\int_1^6u^3\,du$ | $du=5\,dx$, quindi $dx=\tfrac15du$: il fattore sta al contrario.
(x) $\tfrac15\int_1^6u^3\,du$ | Estremi $1$ e $6$, e $dx=\tfrac15du$.
:::

::: domanda Integrale privo di primitiva elementare
Serve $\int_0^1\cos(x^2)\,dx$. Che cosa conviene fare?
( ) Concludere che l'integrale non esiste. | La funzione è continua, quindi l'area esiste.
(x) Calcolarlo con le strisce o con uno sviluppo di Taylor. | Entrambi danno $0{,}9045$, con l'errore sotto controllo.
( ) Scrivere $\sin(x^2)$ e dividere per $2x$. | Il fattore $\tfrac1{2x}$ cambia con $x$ e resta dentro l'integrale. Derivando si vede l'errore.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Sostituzione: catena al contrario, con variabile, differenziale ed estremi cambiati insieme.
- Per parti: prodotto al contrario, scegliendo come $u$ ciò che derivando si semplifica.
- I quozienti di polinomi si dividono e si spezzano.
- Una primitiva si verifica derivandola; se manca, il calcolo numerico basta.
:::

**Prima di questa lezione**: [Teorema fondamentale del calcolo](unit:integrali-propri-e-impropri-2).

**Dopo questa lezione**: [Integrali impropri](unit:integrali-propri-e-impropri-4).

**Per approfondire**: M. Bramanti, C. D. Pagani e S. Salsa, *Analisi matematica 1*, il capitolo sul calcolo integrale; P. J. Nahin, *Inside Interesting Integrals*.
