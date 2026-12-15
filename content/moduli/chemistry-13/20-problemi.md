---
id: m20
titolo: Problemi
sottotitolo: Diciassette problemi su tre livelli, dalle espressioni del prodotto di solubilità alle solubilità molari, dal criterio di precipitazione allo ione comune, dalla separazione di bromuro e cloruro alla titolazione di Mohr, dai complessi dell'ammoniaca all'acidità che scioglie i fluoruri, con i numeri di {{pianeta}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: prodotto di solubilità; solubilità molare; confronto delle solubilità; effetto dello ione comune; quoziente di reazione e precipitazione; precipitazione frazionata; solubilità e acidità; ioni complessi; ordini di grandezza
fonti: problemi originali scritti per questo pianeta; prodotti di solubilità da D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004, sezione 8; Libro della galassia, capitolo «Solubilità ed equilibrio eterogeneo», esercizi
---
## I dati {#dati}

Prodotti di solubilità a 25 gradi: cloruro d'argento $1{,}77\cdot10^{-10}$; bromuro d'argento $5{,}35\cdot10^{-13}$; cromato d'argento $1{,}12\cdot10^{-12}$; solfato di bario $1{,}08\cdot10^{-10}$; fluoruro di calcio $3{,}45\cdot10^{-11}$; ioduro di piombo $9{,}8\cdot10^{-9}$; idrossido di magnesio $5{,}61\cdot10^{-12}$; idrossido di zinco $3\cdot10^{-17}$. Costante di formazione di $\mathrm{[Ag(NH_3)_2]^+}$: $1{,}6\cdot10^{7}$. Costante di acidità dell'acido fluoridrico: $6{,}8\cdot10^{-4}$. Conducibilità molare limite del solfato di bario: 287 siemens per centimetro quadrato per mole. Masse molari in grammi per mole: solfato di bario 233,4; ioduro di piombo 461,0; cloruro 35,45; idrossido di calcio 74,09.

## Come affrontarli {#metodo}

Nei problemi di solubilità conviene cominciare sempre dall'equazione di dissoluzione, con i coefficienti. I coefficienti dicono quante volte ciascuna concentrazione compare nel prodotto di solubilità e quanti ioni di ciascun tipo libera ogni unità di sale sciolta. Solo dopo si scrive l'espressione e si sostituiscono i numeri. Per un sale uno a uno in acqua pura la solubilità è la radice quadrata del prodotto di solubilità; per uno a due, la radice cubica di un quarto.

Nei problemi di precipitazione bisogna calcolare le concentrazioni dopo il mescolamento, poi il quoziente, e confrontarlo con il prodotto di solubilità. Nei problemi con uno ione comune conviene trascurare il contributo del sale allo ione comune soltanto dopo aver controllato che sia piccolo. Nei problemi di separazione si calcola, per ciascun sale, la concentrazione di reagente a cui comincia a precipitare, e si confrontano.

Un'ultima avvertenza riguarda gli ordini di grandezza. I prodotti di solubilità sono numeri piccolissimi, e un errore nell'esponente cambia il risultato di dieci volte. Conviene controllare ogni risultato con un confronto: una solubilità calcolata in presenza di uno ione comune deve essere minore di quella in acqua pura, una in acido maggiore, se l'anione reagisce con l'idrogeno.

Nei problemi con gli idrossidi, infine, conviene passare dal pH alla concentrazione dell'idrossido con $[\mathrm{OH^-}] = 10^{-(14 - \mathrm{pH})}$, a 25 gradi, e controllare sempre che il risultato non sia più piccolo dell'idrossido già presente nell'acqua neutra.

## Livello base {#base}

::: esercizio Le espressioni [base]
Scrivi il prodotto di solubilità del fosfato di calcio, $\mathrm{Ca_3(PO_4)_2}$, e del cloruro di piombo, $\mathrm{PbCl_2}$.
>>> soluzione
$[\mathrm{Ca^{2+}}]^3[\mathrm{PO_4^{3-}}]^2$; $[\mathrm{Pb^{2+}}][\mathrm{Cl^-}]^2$.
:::

::: esercizio Il solfato di bario [base]
Calcola la solubilità del solfato di bario in moli e in milligrammi per litro.
>>> soluzione
$s = \sqrt{1{,}08\cdot10^{-10}} \approx 1{,}04\cdot10^{-5}$ moli per litro, cioè circa 2,4 milligrammi per litro.
:::

::: esercizio Lo ioduro di piombo [base]
Calcola la solubilità molare dello ioduro di piombo e la sua solubilità in milligrammi per litro.
>>> soluzione
$s = \sqrt[3]{9{,}8\cdot10^{-9}/4} \approx 1{,}35\cdot10^{-3}$ moli per litro, circa 620 milligrammi per litro.
:::

::: esercizio Dalla solubilità alla costante [base]
Un sale di tipo uno a due ha una solubilità di $2{,}0\cdot10^{-4}$ moli per litro. Quanto vale il suo prodotto di solubilità?
>>> soluzione
$K_{\mathrm{sp}} = 4s^3 = 4 \times (2{,}0\cdot10^{-4})^3 = 3{,}2\cdot10^{-11}$.
:::

::: esercizio Precipita? [base]
Si mescolano 50 millilitri di cloruro di bario $2{,}0\cdot10^{-4}$ M e 50 millilitri di solfato di sodio $2{,}0\cdot10^{-4}$ M. Si forma un precipitato?
>>> soluzione
Dopo il mescolamento le concentrazioni sono $1{,}0\cdot10^{-4}$ M: $Q = 1{,}0\cdot10^{-8}$, maggiore di $1{,}08\cdot10^{-10}$. Il solfato di bario precipita.
:::

## Livello medio {#medio}

::: esercizio Lo ione comune doppio [medio]
Calcola la solubilità del cloruro d'argento in una soluzione 0,050 M di cloruro di calcio.
>>> soluzione
Il cloruro è 0,100 M: $s = 1{,}77\cdot10^{-10}/0{,}100 = 1{,}77\cdot10^{-9}$ moli per litro.
:::

::: esercizio Il fluoruro in eccesso [medio]
Calcola la solubilità del fluoruro di calcio in una soluzione 0,020 M di fluoruro di sodio.
>>> soluzione
$s = 3{,}45\cdot10^{-11}/(0{,}020)^2 \approx 8{,}6\cdot10^{-8}$ moli per litro.
:::

::: esercizio Il magnesio e l'idrossido [medio]
Un'acqua contiene 0,010 moli per litro di magnesio. A quale pH comincia a precipitare l'idrossido di magnesio?
>>> soluzione
$[\mathrm{OH^-}] = \sqrt{5{,}61\cdot10^{-12}/0{,}010} \approx 2{,}4\cdot10^{-5}$, cioè pH circa 9,4.
:::

::: esercizio Bromuro e cloruro [medio]
Una soluzione contiene 0,010 M di bromuro e 0,010 M di cloruro. Si aggiunge nitrato d'argento goccia a goccia. Quale sale precipita prima? Quale frazione del bromuro resta in soluzione quando comincia il cloruro d'argento?
>>> soluzione
Il bromuro d'argento comincia a $[\mathrm{Ag^+}] \approx 5{,}4\cdot10^{-11}$, il cloruro a $1{,}8\cdot10^{-8}$: precipita prima il bromuro. In quell'istante il bromuro vale $5{,}35\cdot10^{-13}/1{,}77\cdot10^{-8} \approx 3{,}0\cdot10^{-5}$ M, lo 0,3 per cento dell'iniziale.
:::

::: esercizio Il metodo di Mohr [medio]
Un campione di 25,0 millilitri richiede 9,8 millilitri di nitrato d'argento 0,0200 M, con un bianco di 0,2 millilitri. Quanti milligrammi di cloruro per litro contiene?
>>> soluzione
$9{,}6 \times 0{,}0200 = 0{,}192$ millimoli in 25,0 millilitri: $7{,}68\cdot10^{-3}$ moli per litro, circa 272 milligrammi per litro.
:::

::: esercizio La conducibilità [medio]
Una soluzione satura di solfato di bario conduce 3,05 microsiemens per centimetro, l'acqua ultrapura 0,06. Calcola la solubilità.
>>> soluzione
$s = 2{,}99\cdot10^{-6}/287 \times 1000 \approx 1{,}04\cdot10^{-5}$ moli per litro.
:::

::: esercizio Due sali d'argento [medio]
Quale fra il cloruro d'argento e il cromato d'argento libera più argento in acqua pura? Di quanto?
>>> soluzione
Il cloruro: $[\mathrm{Ag^+}] = 1{,}33\cdot10^{-5}$. Il cromato: $s = 6{,}5\cdot10^{-5}$ e $[\mathrm{Ag^+}] = 2s = 1{,}3\cdot10^{-4}$, circa dieci volte di più, pur con un prodotto di solubilità cento volte minore.
:::

## Livello avanzato {#avanzato}

::: esercizio L'ammoniaca concentrata [avanzato]
Calcola la solubilità del cloruro d'argento in ammoniaca 2,0 M, sapendo che la costante complessiva vale $K = K_{\mathrm{sp}}K_f \approx 2{,}8\cdot10^{-3}$.
>>> soluzione
Con $s^2/(2{,}0 - 2s)^2 = K$ si ha $s/(2{,}0 - 2s) \approx 0{,}053$, da cui $s \approx 0{,}096$ moli per litro.
:::

::: esercizio Lo zinco [avanzato]
Un'acqua contiene $1{,}0\cdot10^{-3}$ moli per litro di zinco. A quale pH comincia a precipitare l'idrossido? A quale pH resta un millesimo dello zinco iniziale?
>>> soluzione
Inizio: $[\mathrm{OH^-}] = \sqrt{3\cdot10^{-17}/10^{-3}} \approx 1{,}7\cdot10^{-7}$, pH circa 7,2. Per lasciare $10^{-6}$ M: $[\mathrm{OH^-}] \approx 5{,}5\cdot10^{-6}$, pH circa 8,7.
:::

::: esercizio Il fluoruro in acido [avanzato]
Calcola la solubilità del fluoruro di calcio a pH 2, con la formula $s = \sqrt[3]{(K_{\mathrm{sp}}/4)(1 + [\mathrm{H^+}]/K_a)^2}$.
>>> soluzione
Il fattore vale $1 + 0{,}010/6{,}8\cdot10^{-4} \approx 15{,}7$: $s = \sqrt[3]{8{,}6\cdot10^{-12} \times 247} \approx 1{,}3\cdot10^{-3}$ moli per litro, più di sei volte la solubilità in acqua pura.
:::

::: esercizio La calce per un metro cubo [avanzato]
Un metro cubo d'acqua di miniera contiene $1{,}0\cdot10^{-3}$ moli per litro di ferro con tre cariche e $1{,}0\cdot10^{-3}$ moli per litro di acido libero. Quanti grammi di idrossido di calcio servono, in teoria, per neutralizzare l'acido e far precipitare tutto il ferro?
>>> soluzione
Servono $3 \times 10^{-3} + 10^{-3} = 4{,}0\cdot10^{-3}$ moli d'idrossido per litro, cioè 4,0 moli per metro cubo, fornite da 2,0 moli di idrossido di calcio: circa 148 grammi.
:::

::: esercizio Il gesso che evapora [avanzato]
Un'acqua contiene 0,020 M di calcio e 0,010 M di solfato. Il gesso precipita quando il prodotto delle concentrazioni supera circa $2{,}4\cdot10^{-4}$. Precipita subito? E dopo che è evaporato il venti per cento dell'acqua?
>>> soluzione
Il prodotto vale $2{,}0\cdot10^{-4}$: non ancora. Evaporato il venti per cento, le concentrazioni crescono di $1/0{,}8 = 1{,}25$ volte e il prodotto di $1{,}25^2$: circa $3{,}1\cdot10^{-4}$, e il gesso precipita.
:::
