---
id: m07
titolo: Tre leggi da una formula
sottotitolo: Dimostrazione scritta su un quaderno appoggiato al monolite di Fenos, per ricavare dalla sola legge di Planck la vecchia formula classica che falliva nell'ultravioletto, la legge di Wien con la sua costante, la legge di Stefan-Boltzmann con il valore della costante sigma e l'energia media dei fotoni di un corpo nero
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: legge di Planck e quanti; legge di Wien; legge di Stefan-Boltzmann; fotoni di una sorgente
fonti: Libro della galassia, capitolo «Radiazione termica e luce delle stelle», paragrafi «La catastrofe ultravioletta e i quanti di Planck», «La legge di Wien», «La legge di Stefan-Boltzmann» e «Fotoni: quanti sono»
---
## Il quaderno sul monolite {#quaderno}

Il monolite di Fenos è una torre di roccia nera che spunta dalla distesa di ghiaccio a qualche ora dal borgo di {{colonia}}, e i coloni lo usano come riparo durante le traversate. Maddalena Ruspoli e Samuele Vianello vi aspettano che passi una raffica di vento carica di brina, e Maddalena apre il quaderno. Gli propone un esercizio che lei considera il più bello della fisica del Novecento: ricavare da una formula sola le tre leggi della radiazione termica che si usano ogni giorno.

## La formula di partenza {#partenza}

La legge di Planck dà la radianza spettrale di un corpo nero:

$$B_\lambda(T) = \frac{2hc^2}{\lambda^5}\,\frac{1}{e^{hc/(\lambda kT)} - 1}.$$

Conviene introdurre una variabile senza dimensioni, $x = hc/(\lambda kT)$, che confronta l'energia di un fotone di lunghezza d'onda $\lambda$ con l'energia termica $kT$. A temperatura fissata, $\lambda^{-5}$ è proporzionale a $x^5$, e la radianza diventa proporzionale a

$$\frac{x^5}{e^x - 1}.$$

Tutta la fisica del corpo nero è contenuta nella forma di questa funzione, che ha lo stesso aspetto per ogni temperatura: la temperatura stabilisce soltanto la scala delle lunghezze d'onda.

## La formula classica {#classica}

Per le lunghezze d'onda lunghe, $x$ è piccolo e l'esponenziale si può sostituire con i primi due termini del suo sviluppo, $e^x \approx 1 + x$. Il denominatore diventa $x$, e

$$B_\lambda \approx \frac{2hc^2}{\lambda^5}\,\frac{\lambda kT}{hc} = \frac{2ckT}{\lambda^4}.$$

La costante di Planck è sparita: è la legge di Rayleigh-Jeans, che la fisica classica aveva ricavato assegnando a ogni onda stazionaria della cavità un'energia media $kT$. Samuele nota subito il guaio: per $\lambda$ che tende a zero, $1/\lambda^4$ cresce senza limite, e l'energia totale emessa sarebbe infinita. È la catastrofe ultravioletta. Con la formula completa, invece, per $x$ grande l'esponenziale al denominatore cresce più in fretta di qualunque potenza, e la radianza crolla: i quanti $hf$ molto più grandi di $kT$ si eccitano di rado.

## La legge di Wien {#wien}

Il massimo della radianza si trova dove la derivata della funzione $x^5/(e^x - 1)$ si annulla. Derivando e semplificando, la condizione diventa

$$5\,(1 - e^{-x}) = x.$$

L'equazione si risolve per tentativi, perché manca una soluzione scritta con funzioni elementari. Con $x = 5$ il primo membro vale $5 \times (1 - 0{,}0067) = 4{,}966$, appena meno di 5; con $x = 4{,}965$ i due membri coincidono entro un millesimo. Il massimo cade quindi a $hc/(\lambda kT) = 4{,}965$, cioè

$$\lambda_{\max}T = \frac{hc}{4{,}965\,k} = \frac{1{,}439 \times 10^{-2}}{4{,}965}\ \text{m}\cdot\text{K} = 2{,}898 \times 10^{-3}\ \text{m}\cdot\text{K}.$$

È la legge di Wien, con il valore della sua costante. Wien l'aveva trovata nel 1893 senza conoscere la formula di Planck, e la sua costante si misurava soltanto in laboratorio.

## Il massimo in frequenza {#frequenza}

Maddalena chiede a Samuele di rifare il conto con la radianza per intervallo di frequenza, $B_\nu$, che si ottiene da $B_\lambda$ tenendo conto che un intervallo di frequenze $d\nu$ corrisponde a un intervallo di lunghezze d'onda $d\lambda = c\,d\nu/\nu^2$. A temperatura fissata, $B_\nu$ è proporzionale a $x^3/(e^x - 1)$, e la condizione di massimo diventa $3(1 - e^{-x}) = x$, con soluzione $x \approx 2{,}821$. Il massimo in frequenza cade a $\nu_{\max} = 2{,}821\,kT/h$, circa $5{,}88 \times 10^{10}$ hertz per ogni kelvin. Per il Sole corrisponde a una lunghezza d'onda di circa 880 nanometri, molto lontana dai 502 del massimo per lunghezza d'onda. I due massimi descrivono la stessa curva vista con due righelli diversi, e sono corretti entrambi.

## La legge di Stefan-Boltzmann {#stefan}

Per la potenza totale bisogna sommare la radianza su tutte le lunghezze d'onda e su tutte le direzioni in cui una superficie emette. L'integrale sulle direzioni di un emettitore che irraggia allo stesso modo in ogni direzione dà un fattore $\pi$. L'integrale sulle lunghezze d'onda, con il cambio di variabile da $\lambda$ a $x$, si riduce a un numero puro moltiplicato per $T^4$:

$$F = \pi\int_0^\infty B_\lambda\,d\lambda = \frac{2\pi k^4T^4}{h^3c^2}\int_0^\infty \frac{x^3}{e^x - 1}\,dx.$$

L'integrale vale esattamente $\pi^4/15$, circa 6,494, un risultato che si ottiene sviluppando $1/(e^x - 1)$ in una serie di esponenziali. Si ottiene

$$F = \frac{2\pi^5k^4}{15h^3c^2}\,T^4 = \sigma T^4.$$

La quarta potenza nasce dal cambio di variabile: $\lambda^{-5}$ porta cinque potenze di $T$, e il passaggio da $d\lambda$ a $dx$ ne toglie una. Inserendo i valori delle costanti si trova $\sigma = 5{,}670 \times 10^{-8}$ watt per metro quadrato e per kelvin alla quarta. Stefan l'aveva misurata nel 1879 e Boltzmann aveva dimostrato nel 1884 la dipendenza da $T^4$; la legge di Planck ne fornisce il valore a partire da $h$, $k$ e $c$, che dal 2019 hanno valori esatti nel Sistema internazionale.

## L'energia media dei fotoni {#fotoni}

L'ultimo conto riguarda i fotoni. Il numero di fotoni si ottiene dividendo l'energia a ogni lunghezza d'onda per l'energia di un fotone, $hc/\lambda$, proporzionale a $x$. L'energia media per fotone è quindi il rapporto fra due integrali, quello di $x^3/(e^x - 1)$ e quello di $x^2/(e^x - 1)$, moltiplicato per $kT$. Il primo vale 6,494, il secondo circa 2,404, e il rapporto vale circa 2,70. L'energia media dei fotoni di un corpo nero è $2{,}70\,kT$: per il Sole 1,34 elettronvolt, per la stella del pianeta circa 1,8.

## La prova più severa {#prova}

Samuele chiede come si sappia che la formula è giusta, visto che tutte le leggi del quaderno ne discendono. Maddalena risponde con due misure. Nel 1900, a Berlino, Heinrich Rubens e Ferdinand Kurlbaum misurarono la radiazione di cavità scaldate fino a molte centinaia di gradi nel lontano infrarosso, dove la legge classica funziona, e Otto Lummer ed Ernst Pringsheim nel vicino infrarosso, dove una formula proposta da Wien sbagliava di poco ma in modo sistematico; la formula di Planck descriveva tutte le misure insieme. Novant'anni dopo, nel 1990, lo strumento FIRAS a bordo del satellite COBE misurò lo spettro del fondo cosmico di microonde, la radiazione che riempie l'universo a circa 2,725 kelvin, e lo trovò uguale a quello di un corpo nero entro cinquanta parti per milione del massimo. Una formula nata per spiegare una cavità di laboratorio descrive con quella precisione la luce più antica del cosmo.

Il quaderno mostra anche un'altra cosa: nella formula non compare nessuna proprietà del materiale. Tutto ciò che distingue un corpo reale da un corpo nero sta nell'emissività, che dice quale frazione della radianza di Planck il corpo emette a ogni lunghezza d'onda.

## Riassunto {#riassunto}

Con la variabile $x = hc/(\lambda kT)$ la legge di Planck diventa, a temperatura fissata, proporzionale a $x^5/(e^x - 1)$. Per $x$ piccolo si ritrova la legge classica di Rayleigh-Jeans, $2ckT/\lambda^4$, che diverge nell'ultravioletto. Il massimo, dalla condizione $5(1 - e^{-x}) = x$, cade a $x = 4{,}965$ e dà la legge di Wien con $b = 2{,}898 \times 10^{-3}$ m·K; in frequenza il massimo cade a $x = 2{,}821$. L'integrale su lunghezze d'onda e direzioni dà $\sigma T^4$ con $\sigma = 2\pi^5k^4/(15h^3c^2)$, grazie all'integrale $\pi^4/15$. Il rapporto fra due integrali dà l'energia media dei fotoni, $2{,}70\,kT$.

## Domande di controllo {#controllo}

::: esercizio Il valore di x [base]
Quanto vale $x = hc/(\lambda kT)$ per luce da 500 nm emessa da un corpo a 5800 K, con $hc/k = 1{,}439 \times 10^{-2}$ m·K?
>>> soluzione
$x = 1{,}439 \times 10^{-2}/(5{,}0 \times 10^{-7} \times 5800) \approx 4{,}96$: siamo proprio vicino al massimo della curva.
:::

::: esercizio L'errore della legge classica [medio]
Di quante volte la legge di Rayleigh-Jeans sovrastima la radianza per $x = 5$?
>>> soluzione
Il rapporto fra la legge classica e quella di Planck vale $(e^x - 1)/x = (148{,}4 - 1)/5 \approx 29$.
:::

::: esercizio Il massimo del fondo cosmico [medio]
Con la legge di Wien, dove cade il massimo di $B_\lambda$ per un corpo nero a 2,725 K? E il massimo in frequenza?
>>> soluzione
$\lambda_{\max} = 2{,}898 \times 10^{-3}/2{,}725 \approx 1{,}06$ mm; $\nu_{\max} = 5{,}88 \times 10^{10} \times 2{,}725 \approx 1{,}60 \times 10^{11}$ Hz, circa 160 GHz.
:::

::: esercizio La sigma dalle costanti [avanzato]
Calcola $\sigma$ con $k = 1{,}381 \times 10^{-23}$ J/K, $h = 6{,}626 \times 10^{-34}$ J·s e $c = 2{,}998 \times 10^{8}$ m/s.
>>> soluzione
$\sigma = 2\pi^5k^4/(15h^3c^2) = 2 \times 306{,}0 \times 3{,}637 \times 10^{-92}/(15 \times 2{,}909 \times 10^{-100} \times 8{,}988 \times 10^{16}) \approx 2{,}226 \times 10^{-89}/3{,}922 \times 10^{-82} \approx 5{,}67 \times 10^{-8}$ W/(m²K⁴).
:::
