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

Il monolite di Fenos è una torre di roccia nera che spunta dalla distesa di ghiaccio a qualche ora da {{colonia}}, e i coloni lo usano come riparo durante le traversate. Maddalena Ruspoli e Samuele Vianello vi aspettano che passi una raffica di vento carica di brina, e Maddalena apre il quaderno. Gli propone un esercizio che lei considera il più bello della fisica del Novecento: ricavare da una formula sola le tre leggi della radiazione termica che si usano ogni giorno.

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

::: figura libro-catastrofe
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[640,"lunghezza d'onda, μm"],"y":[220,"radianza relativa"],"sx":220,"sy":40,"xt":[[0,"0,1"],[1,"1"],[2,"10"]],"yt":[[0,"10⁻⁴"],[1,"10⁻³"],[2,"10⁻²"],[3,"10⁻¹"],[4,"10⁰"],[5,"10¹"]]},{"t":"plot","o":[90,250],"sx":220,"sy":40,"pts":[[0.07,0.0929018],[0.08,0.2526396],[0.09,0.4076032],[0.1,0.5579013],[0.11,0.70364],[0.12,0.8449231],[0.13,0.9818522],[0.14,1.1145261],[0.15,1.243042],[0.16,1.3674943],[0.17,1.4879756],[0.18,1.6045763],[0.19,1.7173846],[0.2,1.8264871],[0.21,1.9319679],[0.22,2.0339095],[0.23,2.1323926],[0.24,2.2274957],[0.25,2.319296],[0.26,2.4078685],[0.27,2.4932868],[0.28,2.5756227],[0.29,2.6549463],[0.3,2.7313262],[0.31,2.8048295],[0.32,2.8755217],[0.33,2.9434668],[0.34,3.0087275],[0.35,3.0713648],[0.36,3.1314386],[0.37,3.1890073],[0.38,3.2441281],[0.39,3.2968568],[0.4,3.347248],[0.41,3.3953551],[0.42,3.4412304],[0.43,3.4849248],[0.44,3.5264884],[0.45,3.5659699],[0.46,3.6034172],[0.47,3.6388769],[0.48,3.6723948],[0.49,3.7040156],[0.5,3.7337832],[0.51,3.7617404],[0.52,3.7879292],[0.53,3.8123906],[0.54,3.835165],[0.55,3.8562918],[0.56,3.8758095],[0.57,3.8937561],[0.58,3.9101685],[0.59,3.9250832],[0.6,3.9385357],[0.61,3.9505609],[0.62,3.9611932],[0.63,3.970466],[0.64,3.9784122],[0.65,3.9850642],[0.66,3.9904536],[0.67,3.9946114],[0.68,3.9975681],[0.69,3.9993535],[0.7,3.999997],[0.71,3.9995271],[0.72,3.9979722],[0.73,3.9953597],[0.74,3.9917168],[0.75,3.98707],[0.76,3.9814453],[0.77,3.9748681],[0.78,3.9673634],[0.79,3.9589557],[0.8,3.9496689],[0.81,3.9395264],[0.82,3.9285512],[0.83,3.9167657],[0.84,3.9041919],[0.85,3.8908512],[0.86,3.8767647],[0.87,3.8619529],[0.88,3.8464357],[0.89,3.8302329],[0.9,3.8133635],[0.91,3.7958462],[0.92,3.7776991],[0.93,3.7589401],[0.94,3.7395865],[0.95,3.7196552],[0.96,3.6991627],[0.97,3.6781249],[0.98,3.6565575],[0.99,3.6344758],[1.0,3.6118945],[1.01,3.5888281],[1.02,3.5652906],[1.03,3.5412955],[1.04,3.5168563],[1.05,3.4919858],[1.06,3.4666966],[1.07,3.4410007],[1.08,3.4149101],[1.09,3.3884363],[1.1,3.3615905],[1.11,3.3343834],[1.12,3.3068256],[1.13,3.2789275],[1.14,3.2506987],[1.15,3.2221491],[1.16,3.193288],[1.17,3.1641244],[1.18,3.1346671],[1.19,3.1049247],[1.2,3.0749054],[1.21,3.0446172],[1.22,3.0140681],[1.23,2.9832654],[1.24,2.9522165],[1.25,2.9209286],[1.26,2.8894085],[1.27,2.8576629],[1.28,2.8256982],[1.29,2.7935208],[1.3,2.7611367],[1.31,2.7285518],[1.32,2.6957718],[1.33,2.6628022],[1.34,2.6296486],[1.35,2.5963159],[1.36,2.5628094],[1.37,2.5291339],[1.38,2.4952941],[1.39,2.4612947],[1.4,2.4271401],[1.41,2.3928346],[1.42,2.3583825],[1.43,2.3237878],[1.44,2.2890545],[1.45,2.2541863],[1.46,2.2191871],[1.47,2.1840604],[1.48,2.1488096],[1.49,2.1134383],[1.5,2.0779497],[1.51,2.0423469],[1.52,2.0066332],[1.53,1.9708114],[1.54,1.9348845],[1.55,1.8988553],[1.56,1.8627266],[1.57,1.8265011],[1.58,1.7901812],[1.59,1.7537697],[1.6,1.7172688],[1.61,1.680681],[1.62,1.6440085],[1.63,1.6072536],[1.64,1.5704185],[1.65,1.5335053],[1.66,1.4965159],[1.67,1.4594525],[1.68,1.422317],[1.69,1.3851111],[1.7,1.3478368],[1.71,1.3104958],[1.72,1.2730899],[1.73,1.2356207],[1.74,1.1980898],[1.75,1.1604989],[1.76,1.1228494],[1.77,1.0851429],[1.78,1.0473809],[1.79,1.0095646],[1.8,0.9716956],[1.81,0.9337752],[1.82,0.8958046],[1.83,0.8577851],[1.84,0.819718],[1.85,0.7816044],[1.86,0.7434456],[1.87,0.7052426],[1.88,0.6669966],[1.89,0.6287086],[1.9,0.5903797],[1.91,0.5520109],[1.92,0.5136032],[1.93,0.4751575],[1.94,0.4366749],[1.95,0.3981561],[1.96,0.3596022],[1.97,0.3210139],[1.98,0.2823922],[1.99,0.2437378],[2.0,0.2050515],[2.01,0.1663342],[2.02,0.1275865],[2.03,0.0888093],[2.04,0.0500032],[2.05,0.0111689]],"c":"force2","w":2.4},{"t":"plot","o":[90,250],"sx":220,"sy":40,"pts":[[0.82,4.9803032],[0.83,4.9403032],[0.84,4.9003032],[0.85,4.8603032],[0.86,4.8203032],[0.87,4.7803032],[0.88,4.7403032],[0.89,4.7003032],[0.9,4.6603032],[0.91,4.6203032],[0.92,4.5803032],[0.93,4.5403032],[0.94,4.5003032],[0.95,4.4603032],[0.96,4.4203032],[0.97,4.3803032],[0.98,4.3403032],[0.99,4.3003032],[1.0,4.2603032],[1.01,4.2203032],[1.02,4.1803032],[1.03,4.1403032],[1.04,4.1003032],[1.05,4.0603032],[1.06,4.0203032],[1.07,3.9803032],[1.08,3.9403032],[1.09,3.9003032],[1.1,3.8603032],[1.11,3.8203032],[1.12,3.7803032],[1.13,3.7403032],[1.14,3.7003032],[1.15,3.6603032],[1.16,3.6203032],[1.17,3.5803032],[1.18,3.5403032],[1.19,3.5003032],[1.2,3.4603032],[1.21,3.4203032],[1.22,3.3803032],[1.23,3.3403032],[1.24,3.3003032],[1.25,3.2603032],[1.26,3.2203032],[1.27,3.1803032],[1.28,3.1403032],[1.29,3.1003032],[1.3,3.0603032],[1.31,3.0203032],[1.32,2.9803032],[1.33,2.9403032],[1.34,2.9003032],[1.35,2.8603032],[1.36,2.8203032],[1.37,2.7803032],[1.38,2.7403032],[1.39,2.7003032],[1.4,2.6603032],[1.41,2.6203032],[1.42,2.5803032],[1.43,2.5403032],[1.44,2.5003032],[1.45,2.4603032],[1.46,2.4203032],[1.47,2.3803032],[1.48,2.3403032],[1.49,2.3003032],[1.5,2.2603032],[1.51,2.2203032],[1.52,2.1803032],[1.53,2.1403032],[1.54,2.1003032],[1.55,2.0603032],[1.56,2.0203032],[1.57,1.9803032],[1.58,1.9403032],[1.59,1.9003032],[1.6,1.8603032],[1.61,1.8203032],[1.62,1.7803032],[1.63,1.7403032],[1.64,1.7003032],[1.65,1.6603032],[1.66,1.6203032],[1.67,1.5803032],[1.68,1.5403032],[1.69,1.5003032],[1.7,1.4603032],[1.71,1.4203032],[1.72,1.3803032],[1.73,1.3403032],[1.74,1.3003032],[1.75,1.2603032],[1.76,1.2203032],[1.77,1.1803032],[1.78,1.1403032],[1.79,1.1003032],[1.8,1.0603032],[1.81,1.0203032],[1.82,0.9803032],[1.83,0.9403032],[1.84,0.9003032],[1.85,0.8603032],[1.86,0.8203032],[1.87,0.7803032],[1.88,0.7403032],[1.89,0.7003032],[1.9,0.6603032],[1.91,0.6203032],[1.92,0.5803032],[1.93,0.5403032],[1.94,0.5003032],[1.95,0.4603032],[1.96,0.4203032],[1.97,0.3803032],[1.98,0.3403032],[1.99,0.3003032],[2.0,0.2603032],[2.01,0.2203032],[2.02,0.1803032],[2.03,0.1403032],[2.04,0.1003032],[2.05,0.0603032],[2.06,0.0203032]],"c":"force4","w":2.2,"dash":true},{"t":"text","p":[189.0,138.0],"s":"Planck","c":"force2","size":11,"a":"start"},{"t":"text","p":[280.4,54],"s":"Rayleigh-Jeans","c":"force4","size":11,"a":"start"},{"t":"text","p":[541.0,206.0],"s":"le curve coincidono","c":"ax","size":10,"a":"start"}]}
---
Radianza spettrale di un corpo nero a $5772$ K secondo la legge di Planck e secondo la legge classica di Rayleigh-Jeans, in unità del massimo della curva di Planck e su scale logaritmiche. Le due curve coincidono a lunghezze d'onda lunghe; a lunghezze d'onda corte la previsione classica cresce senza limite. A $500$ nm supera il valore vero di circa trenta volte.
:::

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
