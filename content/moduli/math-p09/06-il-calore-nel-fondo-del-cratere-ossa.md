---
id: m06
titolo: Il calore nel fondo del cratere Ossa
sottotitolo: Stima della profondità a cui arrivano l'escursione del giorno e quella dell'anno nel suolo di un cratere, con il modello della diffusione; la profondità di penetrazione di un'oscillazione, il ritardo del massimo, il confronto fra il giorno e l'anno, il tempo di raffreddamento della zona scaldata dall'impatto e il peso della diffusività incerta
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: decadimento dei modi nell'equazione del calore; cammino casuale e diffusione; legge di Fick e bilancio di conservazione; esponenziale complesso e oscillatore armonico
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Il flusso di materia e il flusso di calore», «Ogni frequenza possiede un proprio tempo di decadimento» e «Un'esponenziale come legge di evoluzione»; il valore della diffusività del suolo e le misure sono ipotesi di questa stima
---
## Un cratere giovane {#cratere}

Il cratere Ossa si apre nella pianura a qualche chilometro dalla colonia {{colonia}}: largo 89 metri e profondo 9, con il bordo ancora netto. Il corpo che lo ha scavato misurava circa quattro metri e mezzo e arrivò almeno alla velocità di fuga del pianeta, quasi 13 chilometri al secondo; l'aria sottile frena i corpi piccoli, e soltanto quelli grandi arrivano al suolo. Olindo stima l'energia dell'urto: una sfera di ferro di quel diametro ha un volume di circa 48 metri cubi e una massa di circa 370 tonnellate, e a 84 megajoule per chilogrammo porta circa $3\cdot10^{13}$ joule, pari a circa sette chilotoni di tritolo. Una parte di questa energia è rimasta nel suolo come calore. Arduino Tamburrini ha piantato nel fondo del cratere una serie di sonde di temperatura a diverse profondità, e la classe di Gelsomina Rapisarda deve prevedere che cosa misureranno. Olindo Ceccarelli fa due domande: fino a che profondità arriva il caldo del lunghissimo giorno del pianeta? E il fondo del cratere conserva ancora il calore dell'impatto?

## Un'oscillazione che scende nel suolo {#onda}

Gelsomina descrive il suolo con l'equazione del calore in una dimensione, $T_t=\alpha T_{zz}$, dove $z$ è la profondità. In superficie la temperatura oscilla con il periodo del giorno, $P$: Gelsomina la scrive come parte reale di $A\,e^{i\omega t}$, con $\omega=2\pi/P$. Cercando una soluzione della forma $e^{i\omega t}e^{-\gamma z}$, l'equazione richiede $\gamma^2=i\omega/\alpha$, e la radice con parte reale positiva, l'unica che non cresce in profondità, è $\gamma=(1+i)/\delta$, con
$$\delta=\sqrt{\frac{2\alpha}\omega}=\sqrt{\frac{\alpha P}\pi}.$$
La soluzione è
$$T(z,t)=\overline T+A\,e^{-z/\delta}\cos\Big(\omega t-\frac z\delta\Big).$$
L'ampiezza si riduce di un fattore $e$ a ogni profondità $\delta$, e il massimo arriva in ritardo, di un radiante di fase per ogni $\delta$. Gelsomina sottolinea il legame con le frequenze: oscillazioni più rapide penetrano meno, perché $\delta$ è proporzionale alla radice del periodo. Il massimo scende nel suolo come un'onda molto lenta, che percorre una profondità $\delta$ in un tempo pari a $P/(2\pi)$; con i valori di questo pianeta, come si vedrà, procede di circa un centimetro all'ora e si spegne dopo pochi decimetri.

## Il giorno e l'anno {#stima}

Per stimare $\delta$ serve la diffusività del suolo, che Arduino non ha ancora misurato. Il fondo del cratere è coperto di detriti porosi; nell'aria sottile il calore passa male fra i granuli, e Arduino propone come ipotesi di lavoro $\alpha\approx10^{-7}$ metri quadrati al secondo, un valore tipico di sabbie secche e poco compatte. Il giorno del pianeta dura circa 47,8 ore, cioè circa $1{,}7\cdot10^5$ secondi, e la stima dà
$$\delta\approx\sqrt{\frac{10^{-7}\cdot1{,}7\cdot10^5}{3{,}14}}\approx0{,}074\ \text{metri}.$$
L'escursione del giorno, circa 40 gradi fra il massimo e il minimo in superficie, si riduce a circa due quinti a 7 centimetri, a meno di un decimo a 17 centimetri, e a 30 centimetri vale meno di un grado. Il massimo, a 7 centimetri, arriva con un ritardo di circa un sesto del giorno, quasi otto ore.

L'anno dura 201 giorni terrestri, cento volte più del giorno del pianeta. La profondità di penetrazione dell'oscillazione dell'anno è quindi dieci volte maggiore, circa 74 centimetri. Olindo nota la conseguenza pratica: a un metro di profondità il suolo non sente quasi più l'alternanza del giorno e della notte, e sente ancora, smorzata, quella delle stagioni. Gelsomina ricorda che lo stesso principio spiega perché le cantine terrestri restano fresche d'estate. Arduino aggiunge una conseguenza per la colonia: i serbatoi d'acqua interrati a un metro e mezzo di profondità restano quasi alla temperatura media del suolo per tutto il giorno del pianeta, mentre quelli in superficie si scaldano di decine di gradi a ogni mezzogiorno. Per conservare l'acqua e ridurre il lavoro dei processori atmosferici conviene scavare.

## Quanto pesa l'ipotesi {#incertezza}

Gelsomina chiede di variare la diffusività. Con $\alpha=3\cdot10^{-8}$, un valore da suolo molto poroso, la profondità del giorno scende a circa 4 centimetri; con $3\cdot10^{-7}$, da suolo compatto, sale a circa 13. Un fattore 10 sulla diffusività cambia la profondità soltanto di un fattore $\sqrt{10}\approx3{,}2$, perché $\delta$ dipende dalla radice. La stima è quindi robusta: qualunque sia il suolo, l'escursione del giorno resta confinata nei primi decimetri.

Arduino propone di invertire il ragionamento quando le sonde avranno raccolto i dati. Il rapporto fra le ampiezze a due profondità e il ritardo fra i loro massimi dipendono entrambi soltanto da $\delta$, e permettono di misurare la diffusività del suolo del cratere. Le due stime, dall'ampiezza e dal ritardo, dovranno coincidere: se non coincidono, il modello di un suolo omogeneo è sbagliato. Arduino ha programmato le sonde, poste a 0, 5, 10, 20 e 40 centimetri, perché registrino una temperatura ogni ora per dieci giorni del pianeta. Da ogni serie la trasformata discreta di Fourier estrarrà il coefficiente dell'oscillazione di un giro al giorno: il suo modulo darà l'ampiezza a quella profondità, il suo angolo il ritardo del massimo. Le altre frequenze, prodotte dalle nubi di polvere e dai giorni più o meno limpidi, finiranno in coefficienti diversi e disturberanno poco la stima.

## Il calore dell'impatto {#impatto}

Per la seconda domanda di Olindo, Gelsomina usa la scala dei tempi della diffusione: un contrasto di temperatura su una distanza $\ell$ si attenua in un tempo dell'ordine di $\ell^2/\alpha$. La zona scaldata dall'impatto ha dimensioni simili alla profondità del cratere, circa 9 metri. Con la stessa diffusività,
$$t\approx\frac{9^2}{10^{-7}}\approx8\cdot10^8\ \text{secondi},$$
circa 26 anni terrestri. Con una diffusività tre volte maggiore il tempo scende a meno di dieci anni. Il cratere è giovane per i geologi, che misurano le età in migliaia di anni; il calore dell'impatto si è disperso in pochi decenni, e oggi il fondo segue soltanto il ritmo del giorno e delle stagioni.

Olindo chiede perché il tempo cresca con il quadrato della distanza. Gelsomina lo riconduce al cammino casuale: l'energia termica si sposta come una folla di particelle che fanno passi casuali, e lo spostamento tipico cresce come la radice del tempo. Per allontanarsi il doppio servono quattro volte più passi.

## Che cosa resta {#bilancio}

La stima mostra quanto lontano arriva una perturbazione periodica in un mezzo che diffonde il calore: una profondità proporzionale alla radice del periodo e della diffusività, con un'ampiezza che decresce esponenzialmente e un massimo che arriva in ritardo. La dipendenza dalla radice rende la stima poco sensibile all'ipotesi più incerta, e la scala $\ell^2/\alpha$ dà in una riga il tempo di raffreddamento di una zona calda.

## Domande di controllo {#controllo}

::: esercizio Un giorno terrestre [base]
Con la stessa diffusività di $10^{-7}$ metri quadrati al secondo, quanto penetrerebbe l'escursione di un giorno terrestre di 24 ore?
>>> soluzione
Il periodo è circa la metà di quello del pianeta, quindi $\delta$ si riduce di un fattore $\sqrt2$: circa 5,2 centimetri.
:::

::: esercizio L'ampiezza a 15 centimetri [base]
Con $\delta=7{,}4$ centimetri e un'escursione di 40 gradi in superficie, quanto vale l'escursione a 15 centimetri?
>>> soluzione
$40\,e^{-15/7{,}4}\approx40\cdot0{,}13\approx5{,}3$ gradi.
:::

::: esercizio La diffusività dalle sonde [medio]
Le sonde misurano a 10 centimetri un'escursione pari a un quinto di quella di superficie. Quale valore di $\delta$ e quale diffusività se ne ricavano?
>>> soluzione
$e^{-10/\delta}=0{,}2$ dà $\delta=10/\ln5\approx6{,}2$ centimetri. Da $\delta=\sqrt{\alpha P/\pi}$ si ricava $\alpha=\pi\delta^2/P\approx3{,}14\cdot0{,}062^2/(1{,}72\cdot10^5)\approx7\cdot10^{-8}$ metri quadrati al secondo.
:::
