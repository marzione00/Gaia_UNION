---
id: m11
titolo: Il software della sonda Duver
sottotitolo: Dialogo davanti alla memoria di una sonda che calcolava la propria quota dalla pressione, con un metodo di Newton e derivate ottenute dai numeri duali; le regole dei duali, la regola della catena incorporata nelle operazioni, il confronto con il rapporto incrementale, le derivate in una direzione e i punti in cui il procedimento perde significato
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: numeri duali e derivazione automatica; metodo di Newton e convergenza quadratica; arrotondamento e precisione finita; cancellazione numerica
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafo «Numeri duali: il valore e la sua variazione nello stesso calcolo», e problemi AV-P08.07, AV-P08.08 e AV-P08.09; la sonda, il suo software e il dialogo sono di fantasia
---
## La scena {#scena}

La sonda Duver fu lanciata dalla colonia {{colonia}} per studiare l'atmosfera. Perse il contatto durante la discesa e arrivò al suolo con il paracadute, dopo aver misurato pressione e temperatura fino a terra, dove registrò {{pBar|2}} bar e {{Tc|0}} gradi. Una squadra ne ha recuperato la memoria, e Romualdo Pezzimenti, che cura i calcolatori della sala centrale, ha ricostruito il programma che stimava la quota della sonda a partire dalla pressione. Soravi, studente che viene dal {{villaggio}}, lo raggiunge nella sala centrale mentre il codice scorre sullo schermo.

## Il dialogo {#dialogo}

**Soravi.** La sonda conosceva la pressione e voleva sapere a che quota si trovava. Non bastava una formula?

**Romualdo.** In una prima versione sì. Il software usava il modello $p(h)=p_0e^{-h/H}$, con la pressione al suolo $p_0=0{,}736$ bar e un'altezza di scala $H$ di 5,4 chilometri, e la formula inversa $h=H\ln(p_0/p)$ dà la quota in un passo. Ma poi i progettisti aggiunsero correzioni per la temperatura, che cambiava con la quota, e la formula inversa non esisteva più. Il programma risolveva l'equazione $p(h)-p_{\text{misurata}}=0$ con il metodo di Newton.

**Soravi.** E Newton ha bisogno della derivata. Chi la calcolava?

**Romualdo.** Il programma stesso, con i numeri duali. Un numero duale è una coppia di numeri reali scritta $a+b\epsilon$, dove $\epsilon$ è un simbolo con la regola $\epsilon^2=0$. Si sommano componente per componente, e il prodotto è $(a+b\epsilon)(c+d\epsilon)=ac+(ad+bc)\epsilon$, perché il termine $bd\epsilon^2$ sparisce.

**Soravi.** Il coefficiente di $\epsilon$ nel prodotto è $ad+bc$. Assomiglia alla regola del prodotto delle derivate.

**Romualdo.** È proprio quella. Se metti nella funzione il numero $a+\epsilon$, ogni operazione trasporta insieme il valore e la sua derivata rispetto all'ingresso. Per un polinomio, $(a+\epsilon)^n=a^n+na^{n-1}\epsilon$, perché tutti gli altri termini del binomio contengono $\epsilon^2$. Quindi $p(a+\epsilon)=p(a)+p'(a)\epsilon$, esattamente.

**Soravi.** E l'esponenziale? Non è un polinomio.

**Romualdo.** Per le funzioni elementari si definisce l'estensione ai duali con la regola $f(a+b\epsilon)=f(a)+f'(a)\,b\,\epsilon$. Per l'esponenziale, $e^{a+b\epsilon}=e^a+be^a\epsilon$. Poi la composizione fa il resto: applicando $f$ a $g(a+\epsilon)=g(a)+g'(a)\epsilon$ si ottiene $f(g(a))+f'(g(a))g'(a)\epsilon$. La regola della catena è incorporata nell'algebra.

**Soravi.** Prova con la sonda.

**Romualdo.** Supponiamo che la pressione misurata sia 0,60 bar e che il programma parta da una quota di 2 chilometri. Mettiamo $h=2+\epsilon$. Il quoziente $-h/H$ diventa $-0{,}3704-0{,}1852\epsilon$; l'esponenziale dà $0{,}6905-0{,}1279\epsilon$; moltiplicando per $p_0$ si ottiene $0{,}5082-0{,}0941\epsilon$. Il valore è la pressione prevista a 2 chilometri, 0,508 bar; il coefficiente di $\epsilon$ è la derivata, $-0{,}0941$ bar per chilometro.

**Soravi.** Allora il passo di Newton è $2-\frac{0{,}5082-0{,}60}{-0{,}0941}$, cioè circa 1,02 chilometri.

**Romualdo.** Al passo successivo il programma ottiene 1,1027, poi 1,1032, che è la quota vera con le cifre che contano. Nessuno ha mai scritto la formula della derivata. È nata dalle operazioni, una dopo l'altra, mentre il programma calcolava il valore.

**Soravi.** Perché non usare il rapporto incrementale, $(p(h+\delta)-p(h))/\delta$ con $\delta$ piccolo? Sembra più semplice.

**Romualdo.** Perché nasconde una scelta delicata. Il rapporto differisce dalla derivata per un errore proporzionale a $\delta$, e se riduci $\delta$ sottrai due valori sempre più vicini: gli errori di arrotondamento di ciascuno vengono divisi per $\delta$ e crescono. Con un calcolatore a dieci cifre conviene un passo intorno a un centomillesimo, e la derivata ha comunque solo cinque cifre corrette. Con i duali spariscono sia la scelta del passo sia la sottrazione fra valori vicini, e restano soltanto gli arrotondamenti delle operazioni stesse.

**Soravi.** E la divisione? Con $\epsilon^2=0$ qualcosa deve andare storto.

**Romualdo.** Un duale $a+b\epsilon$ ha inverso soltanto se $a\ne0$, e allora $(a+b\epsilon)^{-1}=\frac1a-\frac b{a^2}\epsilon$, come verifichi moltiplicando. Il numero $\epsilon$ da solo è privo di inverso. Se l'avesse, moltiplicando $\epsilon^2=0$ per l'inverso otterresti $\epsilon=0$. I duali formano un anello in cui il prodotto di due elementi diversi da zero può essere zero.

**Soravi.** Prova la funzione $x/(1+x^2)$ in 1.

**Romualdo.** Con $x=1+\epsilon$, il denominatore vale $2+2\epsilon$, e il quoziente è $\frac12+\frac{2\cdot1-1\cdot2}{4}\epsilon=\frac12+0\epsilon$. La derivata in 1 è zero: il punto è stazionario, anche se questo da solo non dice se sia un massimo o un minimo.

**Soravi.** La temperatura cambiava durante la discesa. La pressione dipendeva da due variabili.

**Romualdo.** In quel caso si sceglie una direzione. Se la pressione dipende dalla quota $h$ e dalla temperatura $T$, assegni $h=a+u\epsilon$ e $T=b+v\epsilon$, e il coefficiente di $\epsilon$ nell'uscita è la derivata nella direzione $(u,v)$. Per avere le due derivate parziali basta ripetere il calcolo con $(1,0)$ e con $(0,1)$. Con molte variabili e una sola uscita conviene una propagazione all'indietro, che il software della sonda non usava.

**Soravi.** Quanto costa tutto questo? Ogni numero diventa una coppia.

**Romualdo.** Il costo è dello stesso ordine del calcolo del solo valore: ogni somma diventa due somme, ogni prodotto tre prodotti e una somma. La sonda aveva un processore lento, e il tempo in più era comunque piccolo rispetto a quello della misura. Il guadagno era grande, perché i progettisti potevano cambiare il modello della temperatura senza riscrivere a mano la derivata, con il rischio di sbagliarla.

**Soravi.** Allora i duali funzionano sempre.

**Romualdo.** Funzionano sulle funzioni derivabili e lungo il calcolo che il programma esegue davvero. Per $|x|$ in zero non esiste una derivata da trasportare. Se il programma sceglie un ramo con una condizione, la derivata del ramo eseguito non dice nulla del ramo vicino. E se un ciclo si ferma dopo un numero di passi deciso da una tolleranza, derivare quel numero fissato di passi è diverso dal derivare la soluzione esatta. Il software della sonda aveva proprio un ramo per le quote sopra i venti chilometri, con un'altra legge per la temperatura, e sul confine le due derivate non coincidevano.

**Soravi.** E Newton? I duali gli danno la derivata giusta, quindi converge sempre?

**Romualdo.** No. I duali automatizzano la derivata; le condizioni di convergenza restano quelle di Newton. Se Newton cicla per un polinomio, ciclerà anche con una derivata calcolata alla perfezione.

## Che cosa resta {#bilancio}

Il software della sonda mostra la derivazione automatica in avanti. Ogni operazione trasporta una coppia formata dal valore e dalla sua variazione al primo ordine, e la regola della catena è incorporata nell'algebra dei duali, dove $\epsilon^2=0$. Il metodo evita la scelta del passo e la cancellazione del rapporto incrementale, calcola derivate in una direzione per funzioni di più variabili, e richiede attenzione nei punti in cui la funzione calcolata non è derivabile o il programma cambia ramo.

## Domande di controllo {#controllo}

::: esercizio Un inverso duale [base]
Calcola l'inverso di $2+3\epsilon$ e verificalo con il prodotto.
>>> soluzione
$(2+3\epsilon)^{-1}=\frac12-\frac34\epsilon$; infatti $(2+3\epsilon)(\frac12-\frac34\epsilon)=1+(\frac32-\frac32)\epsilon=1$.
:::

::: esercizio Una composizione trascendente [medio]
Usa i duali per valutare $f(x)=e^{x^2}\sin x$ in $x=0$, conservando la derivata.
>>> soluzione
Da $0+\epsilon$ il quadrato è $0$, l'esponenziale è $1$ e il seno è $\epsilon$; il prodotto è $0+1\epsilon$. Quindi $f(0)=0$ e $f'(0)=1$.
:::

::: esercizio Una direzione e due variabili [medio]
Per $H(x,y)=xy+y^2$ nel punto $(2,1)$, propaga l'ingresso duale $(2+\epsilon,\ 1-2\epsilon)$ e ricava la derivata nella direzione $(1,-2)$.
>>> soluzione
$xy=(2+\epsilon)(1-2\epsilon)=2-3\epsilon$ e $y^2=1-4\epsilon$, quindi l'uscita è $3-7\epsilon$: la derivata nella direzione $(1,-2)$ vale $-7$. Lungo il cammino $(2+t,1-2t)$ si ha $H=3-7t+2t^2$, con derivata $-7$ in zero.
:::

::: esercizio Un quoziente duale [base]
Calcola $f(1+\epsilon)$ per $f(x)=x/(1+x)$ e controlla la derivata.
>>> soluzione
Il denominatore è $2+\epsilon$; con la regola della divisione, $\frac{1+\epsilon}{2+\epsilon}=\frac12+\frac{1\cdot2-1\cdot1}{4}\epsilon=\frac12+\frac14\epsilon$. Infatti $f'(x)=1/(1+x)^2$ dà $f'(1)=\frac14$.
:::
