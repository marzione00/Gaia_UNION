---
id: m20
titolo: Quattordici problemi sulla sintesi prebiotica
sottotitolo: Dalle rese atmosferiche al bilancio di accumulo, su tre livelli
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: esperimento di Miller; atmosfera neutra; sintesi di Strecker; acido cianidrico; adenina da acido cianidrico; reazione del formosio; ribosio; valore stazionario; decomposizione del primo ordine; tempo di dimezzamento; legge di Arrhenius; ambienti che concentrano
fonti: A. M. Shaw, Astrochemistry, §8.2, 8.4; P. Atkins, J. de Paula, Physical Chemistry, 11ª ed., cap. 17; Libro della galassia, capitolo «Miller-Urey e la sintesi prebiotica», sezione Esercizi
c-gr: g/9.81
c-co2p: 100*co2
---

Il relitto del modulo di atterraggio, a sud di {{colonia}}, serve da aula perché la sua stiva è l'unico ambiente pressurizzato vicino alla piana dei solfuri.

I quattordici problemi che seguono coprono l'intero percorso e sono ordinati per livello crescente.

## Come affrontarli {#come}

I problemi di livello base richiedono una formula applicata direttamente.

Quelli di livello medio richiedono due passaggi, oppure un calcolo seguito da un'interpretazione.

Quelli avanzati richiedono di scegliere il modello, e in due casi di accorgersi che il modello scelto è incompleto.

## I dati di riferimento {#dati}

| Grandezza | Valore |
|---|---|
| gravità del pianeta | {{g|2}} m/s² |
| temperatura media | {{Tc|1}} °C |
| anidride carbonica nell'atmosfera | {{co2p|1}} % |
| durata dell'anno | {{year|0}} giorni terrestri |
| t₁⸝₂ del ribosio a 0 °C | 44 anni |
| t₁⸝₂ del ribosio a 100 °C | 73 minuti |
| t₁⸝₂ dell'acido cianidrico a 10 °C | 2 anni |
| energia di attivazione del ribosio | 107 kJ/mol |
| costante dei gas | 8,314 J/(mol·K) |
| numero di Avogadro | 6,022×10²³ mol⁻¹ |

## Problemi {#esercizi}

::: esercizio La costante di decomposizione [base]
Quale costante del primo ordine corrisponde a un tempo di dimezzamento di 44 anni?
>>> soluzione
$k = \ln 2/44 = 0{,}0158$ anni⁻¹.
:::

::: esercizio Il valore stazionario [base]
Produzione 3 µmol/(L·anno), tempo di dimezzamento 30 anni. Quale concentrazione stazionaria?
>>> soluzione
$c_\infty = 1{,}443 \times 3 \times 30 = 130$ micromoli per litro.
:::

::: esercizio Il bilancio dell'adenina [base]
Quante molecole di acido cianidrico servono per una molecola di adenina, e perché?
>>> soluzione
Cinque, perché l'adenina ha formula $\mathrm{C_5H_5N_5}$, cioè esattamente la composizione di cinque molecole di HCN.
:::

::: esercizio L'aldeide giusta [base]
Quale aldeide dà la valina per sintesi di Strecker?
>>> soluzione
Il 2-metilpropanale, perché la sua catena corrisponde al gruppo isopropilico della valina.
:::

::: esercizio Il fattore di concentrazione [base]
Una pozza passa da 240 a 15 metri cubi. Quale fattore di concentrazione, in assenza di perdite?
>>> soluzione
$240/15 = 16$.
:::

::: esercizio Il tempo per il novanta per cento [medio]
Quanto tempo serve perché una molecola con tempo di dimezzamento di 12 anni raggiunga il novanta per cento del valore stazionario?
>>> soluzione
Servono 3,32 tempi di dimezzamento, cioè $3{,}32 \times 12 = 40$ anni.
:::

::: esercizio Arrhenius al contrario [medio]
Con energia di attivazione di 107 kJ/mol, di quante volte cambia la velocità passando da 0 a 20 gradi?
>>> soluzione
$\ln(k_2/k_1) = -(107\,000/8{,}314)(1/293 - 1/273) = 3{,}22$, quindi $k_2/k_1 = 25$ volte.
:::

::: esercizio Produzione e volume [medio]
Un pianeta produce 10¹² mol/anno di una molecola con tempo di dimezzamento di 5 anni, e ha 10¹⁸ litri d'acqua. Quale concentrazione stazionaria?
>>> soluzione
$k = \ln 2/5 = 0{,}139$ anni⁻¹, e $P = 10^{12}/10^{18} = 10^{-6}$ mol/(L·anno), quindi $c_\infty = 10^{-6}/0{,}139 = 7{,}2\times10^{-6}$ mol/L.
:::

::: esercizio Il ricambio che domina [medio]
Una pozza ha volume 300 m³ e portata uscente 3 m³/giorno. Per quali tempi di dimezzamento il ricambio domina sulla decomposizione?
>>> soluzione
$q = 3/300 = 0{,}01$ giorni⁻¹. Il ricambio domina quando $k < q$, cioè quando $t_{1/2} > \ln 2/0{,}01 = 69$ giorni.
:::

::: esercizio Primo contro secondo ordine [medio]
Una molecola del secondo ordine ha $c_\infty = 1$ mmol/L. Quanto diventa se la produzione per unità di volume cresce di 25 volte?
>>> soluzione
$c_\infty = \sqrt{P/k_2}$, quindi cresce come la radice: $\sqrt{25} = 5$, cioè 5 millimoli per litro.
:::

::: esercizio Il bilancio dell'asciugatura [avanzato]
In una pozza con $e = 0{,}005$ giorni⁻¹, $k_1 = 0{,}0012$ giorni⁻¹ e $k_2 = 9{,}0$ L/(mol·giorno), quale concentrazione massima raggiunge la molecola, e che cosa succede se l'evaporazione rallenta a 0,0010 giorni⁻¹?
>>> soluzione
$c_{\max} = (0{,}005 - 0{,}0012)/9{,}0 = 4{,}2\times10^{-4}$ mol/L, cioè 420 micromoli per litro. Con $e = 0{,}0010$ l'evaporazione è più lenta della sola idrolisi, quindi il numeratore diventa negativo: non esiste un massimo e la concentrazione cala monotonamente verso zero.
:::

::: esercizio Il ribosio in due ambienti [avanzato]
Confrontare la concentrazione stazionaria del ribosio a 25 gradi senza borato (t₁⸝₂ dieci mesi) e a 5 gradi con borato che la decuplica, con produzione 4 µmol/(L·anno) in entrambi i casi.
>>> soluzione
A 25 gradi $t_{1/2} = 0{,}83$ anni, quindi $c_\infty = 1{,}443 \times 4 \times 0{,}83 = 4{,}8$ micromoli per litro. A 5 gradi il tempo di dimezzamento, estrapolato con l'energia di attivazione, vale circa 19 anni, e il borato lo porta a 190, quindi $c_\infty = 1{,}443 \times 4 \times 190 = 1\,100$ micromoli per litro.
:::

::: esercizio Il budget del cianuro [avanzato]
Su un pianeta con raggio 6 000 km, 3 fulmini per km² all'anno, 1 GJ per fulmine e resa di 10¹⁴ molecole per joule, quanto acido cianidrico si produce in un anno? Confrontarlo con il contenuto di 10¹⁶ litri d'acqua a 1 mmol/L.
>>> soluzione
L'area vale $4\pi(6{,}0\times10^{6})^2 = 4{,}52\times10^{14}$ m², cioè $4{,}52\times10^{8}$ km², quindi l'energia annua è $3 \times 10^{9} \times 4{,}52\times10^{8} = 1{,}36\times10^{18}$ J. Le molecole prodotte sono $1{,}36\times10^{32}$, cioè $2{,}3\times10^{8}$ moli. Il contenuto dell'acqua a una millimole per litro vale $10^{13}$ moli, quindi la produzione annua copre soltanto $2{,}3\times10^{-5}$ di quella quantità: servirebbero quarantaquattromila anni di produzione, e durante quel tempo l'idrolisi distruggerebbe quasi tutto.
:::

::: esercizio Progettare la verifica della terza via [avanzato]
La relazione propone di verificare se le sintesi funzionino a concentrazioni cento volte minori e tempi cento volte maggiori. Progettare l'esperimento e indicare quale esito falsificherebbe l'ipotesi.
>>> soluzione
L'esperimento richiede due serie parallele: una alle concentrazioni di letteratura per il tempo di letteratura, come controllo, e una a un centesimo della concentrazione per cento volte il tempo. Entrambe vanno condotte alla stessa temperatura e pH, con la stessa luce, e analizzate con lo stesso metodo.
:::
