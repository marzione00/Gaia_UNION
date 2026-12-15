---
id: m09
titolo: La molla della molecola
sottotitolo: Dalla funzione di Morse alla costante elastica del legame, dalla frequenza di vibrazione all'energia di punto zero, fino all'effetto degli isotopi sulle energie di legame e sulla velocità delle reazioni
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: sito:abbandonato
concetti: funzione di Morse e vibrazione molecolare; energia di dissociazione ed energia di punto zero; curva di energia potenziale e lunghezza di legame; ordini di grandezza
fonti: P. M. Morse, Diatomic molecules according to the wave mechanics. II. Vibrational levels, Physical Review 34 (1929) 57-64; K. P. Huber, G. Herzberg, Molecular Spectra and Molecular Structure IV: Constants of Diatomic Molecules, Van Nostrand Reinhold, 1979, voci H₂, HD e D₂; P. W. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 7 e 11; Libro della galassia, capitolo «Legame covalente ed energia di legame», riquadro «La funzione di Morse»
---
## Che cosa si vuole dimostrare {#obiettivo}

In un capannone abbandonato del primo impianto minerario di {{colonia}}, che la scuola usa come aula per le lezioni sul campo, Bernardo Riva appende due palline di legno a una molla e le fa oscillare. Poi scrive alla lavagna gli obiettivi della lezione. Mostrare che vicino al fondo della buca di energia un legame si comporta come una molla, e ricavare la sua costante elastica dalla funzione di Morse. Calcolare la frequenza di vibrazione della molecola di idrogeno e la sua energia di punto zero. Spiegare perché le molecole con isotopi più pesanti hanno legami un poco più difficili da spezzare e reagiscono più lentamente.

## La buca vicino al fondo {#fondo}

La funzione di Morse descrive l'energia di una molecola biatomica in funzione della distanza fra i nuclei:

$$V(r) = D_e\left[1 - e^{-a(r - r_e)}\right]^2 - D_e.$$

Vicino al minimo, quando $x = r - r_e$ è piccolo, l'esponenziale si può approssimare con $e^{-ax} \simeq 1 - ax$, e la parentesi quadra diventa $ax$. L'energia diventa

$$V(r) \simeq -D_e + D_e a^2 x^2 = -D_e + \tfrac12 k x^2,\qquad k = 2D_e a^2.$$

È l'energia di una molla di costante $k$. Per l'idrogeno, con $D_e = 4{,}748$ elettronvolt, cioè $7{,}607\cdot10^{-19}$ joule, e $a = 1{,}944\cdot10^{10}$ per metro, si ottiene $k \simeq 575$ newton per metro. Una molla da laboratorio di questa rigidità si allungherebbe di un centimetro sotto un peso di quasi sei newton.

## La frequenza di vibrazione {#frequenza}

Nel moto di vibrazione i due nuclei oscillano uno rispetto all'altro, e la massa che conta è la massa ridotta $m_r = m_1 m_2/(m_1 + m_2)$, che per due atomi uguali è metà della massa di uno. Per l'idrogeno vale circa $8{,}37\cdot10^{-28}$ chilogrammi. La pulsazione della vibrazione è

$$\omega = \sqrt{\frac{k}{m_r}} \simeq 8{,}29\cdot10^{14}\un{rad/s},$$

che corrisponde a un numero d'onda $\omega/(2\pi c)$ di circa 4400 per centimetro, nell'infrarosso. Gli spettroscopisti, analizzando le righe di vibrazione della molecola, ricavano proprio questo valore per la frequenza armonica dell'idrogeno: il calcolo dalla funzione di Morse riproduce la misura.

## L'energia di punto zero {#punto-zero}

Secondo la meccanica quantistica un oscillatore armonico ha livelli di energia $(v + \tfrac12)\hbar\omega$, con $v = 0, 1, 2, \dots$, e il livello più basso, quello occupato allo zero assoluto, ha energia $\tfrac12\hbar\omega$. Per la molecola di idrogeno vale circa $4{,}37\cdot10^{-20}$ joule, cioè circa 26,3 kilojoule per mole. È la ragione per cui l'energia di dissociazione misurata, $D_0 = 432$ kilojoule per mole, è minore della profondità della buca, $D_e = 458$: la molecola parte sempre da un gradino sopra il fondo. La differenza misurata, 26,0 kilojoule per mole, coincide quasi con il calcolo; il piccolo scarto viene dalla forma reale della buca, che si allarga salendo più di quanto faccia una parabola.

## Gli isotopi {#isotopi}

La curva di energia dipende dagli elettroni e dalle cariche dei nuclei, e quindi è la stessa per le molecole $\mathrm{H_2}$, $\mathrm{HD}$ e $\mathrm{D_2}$, dove D indica il deuterio, l'isotopo dell'idrogeno con un neutrone nel nucleo. La massa ridotta invece cambia: per $\mathrm{D_2}$ è doppia, e la pulsazione si riduce di un fattore $\sqrt2$. L'energia di punto zero scende a circa 18,6 kilojoule per mole, e l'energia di dissociazione sale a $458 - 18{,}6 \simeq 439$ kilojoule per mole, il valore misurato. Per $\mathrm{HD}$, con una massa ridotta intermedia, l'energia di punto zero vale circa 22,8 e l'energia di dissociazione circa 435. Lo stesso legame, con nuclei più pesanti, è un poco più difficile da spezzare.

## Isotopi e velocità delle reazioni {#velocita}

L'effetto ha conseguenze sulla velocità delle reazioni. Un legame fra carbonio e idrogeno vibra a circa 3000 per centimetro; lo stesso legame con il deuterio, con una massa ridotta maggiore, a circa 2200. La differenza fra le loro energie di punto zero vale circa 4,8 kilojoule per mole. Se in una reazione la tappa più lenta consiste nello spezzare quel legame, la molecola con il deuterio deve superare una barriera più alta di quella quantità, perché parte da un gradino più basso. A temperatura ambiente il fattore di Boltzmann corrispondente, $e^{4800/(8{,}314 \times 298)}$, vale circa 7: la reazione con il deuterio è circa sette volte più lenta. I chimici usano questo effetto isotopico per scoprire quale legame si rompe nella tappa decisiva di un meccanismo di reazione.

## Quante molecole vibrano {#popolazione}

Il primo livello eccitato della vibrazione dell'idrogeno sta circa 4160 per centimetro sopra il fondamentale, cioè circa 50 kilojoule per mole. La frazione di molecole che lo occupano è data dal fattore di Boltzmann, $e^{-\Delta E/RT}$. Alla temperatura delle cupole di {{colonia}}, una ventina di gradi, vale circa $10^{-9}$; sulla regolite esterna, a duecento kelvin, circa $10^{-13}$. Praticamente tutte le molecole di idrogeno stanno nel livello di punto zero, e la loro vibrazione non contribuisce al calore che il gas assorbe quando si scalda. Per molecole con legami più deboli e atomi più pesanti la situazione cambia: il cloro, con una vibrazione a circa 560 per centimetro, ha a temperatura ambiente circa il sette per cento delle molecole nel primo livello eccitato. Le vibrazioni di legami deboli e pesanti si accendono già a basse temperature; quelle dei legami con l'idrogeno restano spente fino a molte centinaia di gradi.

## Che cosa lascia fuori {#fuori}

La dimostrazione approssima la buca con una parabola, e quindi vale soltanto per le vibrazioni di piccola ampiezza. Salendo verso i livelli più alti la buca reale si allarga, i livelli si avvicinano e alla fine la molecola si spezza: la molecola di idrogeno ha in tutto quindici livelli vibrazionali legati, mentre una molla ideale ne avrebbe infiniti. Inoltre la funzione di Morse è anch'essa un modello, che riproduce bene la buca vicino al fondo e meno bene a grandi distanze. I calcoli moderni ottengono la curva di energia dell'idrogeno direttamente dall'equazione di Schrödinger, con un accordo con gli spettri di molte cifre.

## Domande {#esercizi}

::: esercizio Il deuterio [medio]
Verifica che la pulsazione di vibrazione di $\mathrm{D_2}$ vale circa $5{,}86\cdot10^{14}$ radianti al secondo e calcola il numero d'onda corrispondente.
>>> soluzione
$\omega_D = \omega_H/\sqrt2 \approx 8{,}29\cdot10^{14}/1{,}414 \approx 5{,}86\cdot10^{14}$; il numero d'onda vale circa $4400/1{,}414 \approx 3110$ per centimetro.
:::

::: esercizio La costante del cloruro di idrogeno [avanzato]
Il cloruro di idrogeno ha $D_e \simeq 4{,}62$ elettronvolt e $a \simeq 1{,}87\cdot10^{10}$ per metro. Calcola la costante elastica con la formula della dimostrazione e confrontala con il valore armonico ricavato dallo spettro, circa 516 newton per metro.
>>> soluzione
$k = 2 \times 4{,}62 \times 1{,}602\cdot10^{-19} \times (1{,}87\cdot10^{10})^2 \approx 518$ newton per metro, in ottimo accordo con il valore spettroscopico.
:::
