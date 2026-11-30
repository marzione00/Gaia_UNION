---
id: m06
titolo: La sabbia che non curva
sottotitolo: Stima fatta sulle barcane di Dacor, dove il vento solleva granelli di sabbia carichi di elettricità, per confrontare con ordini di grandezza la forza magnetica con il peso e con la forza elettrica, capire perché nell'aria densa del pianeta gli elettroni non riescono a compiere un giro attorno al campo e trovare la quota a cui il campo comincia a guidare le cariche
tipo: stima
livello: applica
minuti: 35
luogo: raro:barcane
concetti: forza di Lorentz; frequenza di ciclotrone; raggio di Larmor; aurore e raggi cosmici
fonti: Libro della galassia, capitolo «Particelle cariche nei campi magnetici», paragrafi «Il campo magnetico e la forza di Lorentz», «Moto circolare: raggio e frequenza di ciclotrone» e «Aurore»; per la carica dei granelli, le misure di Schmidt, Schmidt e Dent su sabbia in movimento, pubblicate nel 1998
c-am: 6e-5*3*4.2e-5/g*1e10
c-ae: 6e-5*1.6e5/g
c-nn: pPa/(1.381e-23*T)/1e26
c-nu: nn*1e26*1e-19*1.1e5/1e12
c-hh: 1.381e-23*T/(30*1.661e-27*g)/1000
c-zz: hh*ln(nu*1e12/7.4e6)
---
## Le dune a mezzaluna {#barcane}

Le barcane di Dacor sono dune isolate a forma di mezzaluna, con le corna rivolte nella direzione del vento, che avanzano di qualche metro ogni anno su una piana di roccia a ovest di {{colonia}}. Ginevra Montaldi e Leandro Bassetti vi arrivano in un pomeriggio di vento teso. Sulla cresta della duna più vicina la sabbia corre in un velo basso, a balzi di pochi centimetri. Ginevra appoggia sulla sabbia un piccolo misuratore di campo elettrico e lo strumento segna valori di decine di migliaia di volt al metro: i granelli, sfregandosi e urtandosi, si caricano, e la nuvola di sabbia diventa una nuvola di cariche in moto. Leandro chiede se il campo magnetico del pianeta curvi quei granelli come curva gli elettroni del tubo. Ginevra gli propone di rispondere con una stima.

## Il granello carico {#granello}

Misure su dune terrestri, fatte con sabbia in movimento a pochi centimetri dal suolo, hanno trovato una carica media di circa 60 microcoulomb per ogni chilogrammo di sabbia. Leandro prende questo valore per i granelli di Dacor e una velocità di 3 metri al secondo, perpendicolare al campo di 42 microtesla. L'accelerazione magnetica vale

$$a_B = \frac{q}{m}vB \approx 6\times10^{-5}\times3\times4{,}2\times10^{-5} \approx 7{,}6\times10^{-9}\ \text{m/s}^2.$$

Confrontata con la gravità di {{g|2}} metri al secondo quadrato, è circa {{am|1}} decimiliardesimi di essa. Un granello in volo per mezzo secondo devierebbe per effetto del campo di circa un miliardesimo di metro, la dimensione di qualche atomo. La risposta alla domanda di Leandro è netta: il campo magnetico del pianeta non ha alcun effetto apprezzabile sulla sabbia.

## La forza elettrica {#elettrica}

Il campo elettrico che i granelli stessi producono vicino alla superficie è un'altra cosa. Nelle misure terrestri ha superato i 160 mila volt al metro a meno di due centimetri dal suolo. Con questi valori l'accelerazione elettrica vale

$$a_E = \frac{q}{m}E \approx 6\times10^{-5}\times1{,}6\times10^{5} \approx 9{,}6\ \text{m/s}^2,$$

circa {{ae|1}} volte la gravità del pianeta. Leandro non si aspettava un numero così grande. Ginevra conferma che è un risultato noto: nei venti forti la forza elettrica sulla sabbia in volo è confrontabile con il peso, e cambia l'altezza e la lunghezza dei salti. Il rapporto fra forza magnetica e forza elettrica su una stessa carica vale $vB/E$, e con una velocità di pochi metri al secondo la forza magnetica resta indietro di circa nove ordini di grandezza. Perché il campo magnetico conti quanto il campo elettrico, la carica deve muoversi alla velocità $E/B$, quella del selettore di Thomson.

## L'elettrone nell'aria densa {#elettrone}

Ginevra cambia particella. Un elettrone libero nell'aria del pianeta ha una frequenza di ciclotrone altissima, circa 7,4 milioni di radianti al secondo nel campo di 42 microtesla, e potrebbe sembrare un buon candidato per essere guidato dal campo. Bisogna però chiedersi quanto spesso urta le molecole. Con la pressione di quattro bar e la temperatura di {{Tc|0}} gradi, l'aria contiene circa {{nn|2}} × 10²⁶ molecole per metro cubo. Con una sezione d'urto di circa $10^{-19}$ metri quadrati e una velocità di agitazione termica di circa $1{,}1\times10^{5}$ metri al secondo, l'elettrone urta una molecola circa {{nu|1}} × 10¹² volte al secondo. Fra un urto e il successivo, il suo moto attorno al campo copre un angolo di pochi milionesimi di radiante. Leandro conclude che, al suolo, il campo magnetico è irrilevante anche per gli elettroni: l'urto successivo arriva molto prima che la traiettoria possa piegarsi.

## Dove l'aria si dirada {#quota}

Salendo, la densità dell'aria cala, e con essa la frequenza degli urti. Il campo comincia a guidare gli elettroni quando la frequenza degli urti scende alla frequenza di ciclotrone, cioè quando la densità è circa centocinquantamila volte minore che al suolo. In un'atmosfera a temperatura costante la densità cala di un fattore $e$ ogni altezza di scala, $H = kT/(\bar m g)$. Con una massa media di 30 unità di massa atomica, una stima ragionevole per un'aria di azoto con un poco di anidride carbonica, l'altezza di scala vale circa {{hh|1}} chilometri, e la quota cercata circa {{zz|0}} chilometri. La stima è grossolana, perché la temperatura dell'aria cambia con la quota e la composizione anche. Il risultato però indica proprio la regione in cui si accendono le aurore: sopra il centinaio di chilometri gli elettroni girano attorno al campo e lo seguono, sotto sono trascinati dagli urti.

## Il raggio cosmico {#cosmico}

Per chiudere, Ginevra propone l'estremo opposto. Un protone dei raggi cosmici con un'energia cinetica di 10 gigaelettronvolt ha una quantità di moto di circa 10,9 gigaelettronvolt diviso la velocità della luce. Nel campo di 42 microtesla il suo raggio di Larmor vale

$$r = \frac{pc}{ecB} \approx \frac{1{,}09\times10^{10}}{3{,}0\times10^{8}\times4{,}2\times10^{-5}}\ \text{m} \approx 870\ \text{km},$$

circa un sesto del raggio del pianeta. Il campo curva sensibilmente la traiettoria, senza riuscire a trattenere il protone. Fra il granello di sabbia, che il campo ignora, e il raggio cosmico, che il campo devia a fatica, stanno le particelle che il campo domina: gli elettroni e i protoni lenti dello spazio, dove nessun urto li disturba.

## Che cosa insegnano le stime {#bilancio}

Leandro raccoglie le stime in una riga sul quaderno. La forza magnetica conta quando la carica specifica $q/m$ è grande, la velocità alta e gli urti rari. La sabbia ha una carica specifica milioni di miliardi di volte più piccola di quella dell'elettrone e si muove lenta: per lei conta la forza elettrica. L'elettrone nell'aria densa urta troppo spesso. Nell'alta atmosfera e nello spazio, dove gli urti sono rari, il campo magnetico guida le cariche. Ginevra aggiunge che una stima non sostituisce una misura, e che i numeri della sabbia vengono dalle dune terrestri: sulle barcane di Dacor andrebbero misurati.

## Domande di controllo {#controllo}

::: esercizio Il granello in volo [base]
Un granello con carica specifica di 60 µC/kg vola a 3,0 m/s perpendicolarmente al campo di 42 µT. Quanto vale la sua accelerazione magnetica?
>>> soluzione
$a_B = 6{,}0\times10^{-5}\times3{,}0\times4{,}2\times10^{-5} \approx 7{,}6\times10^{-9}$ m/s².
:::

::: esercizio La velocità di parità [medio]
A quale velocità la forza magnetica su un granello carico uguaglierebbe la forza elettrica di un campo di 160 kV/m, con il campo magnetico di 42 µT?
>>> soluzione
Serve $v = E/B = 1{,}6\times10^{5}/4{,}2\times10^{-5} \approx 3{,}8\times10^{9}$ m/s, più della velocità della luce: per la sabbia la forza magnetica resta sempre molto minore di quella elettrica.
:::

::: esercizio L'angolo fra due urti [avanzato]
Con una frequenza di ciclotrone di $7{,}4\times10^{6}$ rad/s e $1{,}1\times10^{12}$ urti al secondo, quale angolo percorre in media un elettrone attorno al campo fra due urti? A quale quota, con un'altezza di scala di 9 km, questo angolo arriva a un radiante?
>>> soluzione
L'angolo vale $7{,}4\times10^{6}/1{,}1\times10^{12} \approx 6{,}7\times10^{-6}$ rad. Arriva a un radiante quando gli urti diminuiscono di circa $1{,}5\times10^{5}$ volte, cioè dopo $\ln(1{,}5\times10^{5}) \approx 11{,}9$ altezze di scala, circa 107 km.
:::
