---
id: m09
titolo: Ricavare l'equazione di Michaelis-Menten
sottotitolo: Dallo schema a tre costanti alla curva, passo per passo
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: equazione di Michaelis-Menten; numero di turnover; efficienza catalitica; enzima
fonti: L. Michaelis, M. L. Menten, Biochemische Zeitschrift 49, 333 (1913); G. E. Briggs, J. B. S. Haldane, Biochemical Journal 19, 338 (1925); Libro della galassia, capitolo «Energia, enzimi e catalisi», sezione La cinetica di Michaelis e Menten
c-gr: g/9.81
---

Il giacimento di cristalli a ovest di {{colonia}} è il luogo dove Nadiya Kovalenko tiene la dimostrazione, perché le classi arrivano stanche dal cammino e stanno ferme ad ascoltare.

La derivazione occupa una pagina e merita di essere seguita per intero, perché le sue ipotesi tornano in ogni applicazione.

## Lo schema {#schema}

L'enzima lega il substrato formando un complesso, che può staccarsi oppure trasformarsi nel prodotto.

$$\mathrm{E} + \mathrm{S} \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} \mathrm{ES} \overset{k_2}{\longrightarrow} \mathrm{E} + \mathrm{P}$$

Tre costanti governano il sistema: l'associazione, la dissociazione e la catalisi.

La grandezza da calcolare è la velocità iniziale, cioè la velocità di formazione del prodotto quando il prodotto è ancora assente e il substrato è ancora alla concentrazione iniziale.

$$v = k_2 [\mathrm{ES}]$$

Il problema è che la concentrazione del complesso non è nota.

## L'ipotesi dello stato stazionario {#stazionario}

Michaelis e Menten assunsero un equilibrio rapido fra enzima e substrato; nel 1925 George Briggs e John Haldane mostrarono che basta un'ipotesi più debole, lo stato stazionario.

La concentrazione del complesso resta costante durante la misura, perché la sua formazione e la sua scomparsa si bilanciano.

$$\frac{d[\mathrm{ES}]}{dt} = k_1 [\mathrm{E}][\mathrm{S}] - k_{-1}[\mathrm{ES}] - k_2[\mathrm{ES}] = 0$$

L'ipotesi vale quando la concentrazione di enzima è molto minore di quella di substrato, cosa che negli esperimenti si realizza sempre.

## Il conto {#conto}

Dalla condizione stazionaria:

$$k_1 [\mathrm{E}][\mathrm{S}] = (k_{-1} + k_2)[\mathrm{ES}]$$

$$[\mathrm{ES}] = \frac{k_1 [\mathrm{E}][\mathrm{S}]}{k_{-1} + k_2} = \frac{[\mathrm{E}][\mathrm{S}]}{K_m} ,$$

dove si è definita la **costante di Michaelis**

$$K_m = \frac{k_{-1} + k_2}{k_1} .$$

La concentrazione di enzima libero si ricava dal bilancio di massa, perché l'enzima totale si ripartisce fra libero e legato.

$$[\mathrm{E}]_{\text{tot}} = [\mathrm{E}] + [\mathrm{ES}] \quad \Longrightarrow \quad [\mathrm{E}] = [\mathrm{E}]_{\text{tot}} - [\mathrm{ES}]$$

Sostituendo:

$$[\mathrm{ES}] = \frac{([\mathrm{E}]_{\text{tot}} - [\mathrm{ES}])[\mathrm{S}]}{K_m}$$

$$K_m [\mathrm{ES}] + [\mathrm{ES}][\mathrm{S}] = [\mathrm{E}]_{\text{tot}}[\mathrm{S}]$$

$$[\mathrm{ES}] = \frac{[\mathrm{E}]_{\text{tot}}[\mathrm{S}]}{K_m + [\mathrm{S}]}$$

Moltiplicando per la costante catalitica si ottiene la velocità:

$$v = \frac{k_2 [\mathrm{E}]_{\text{tot}}[\mathrm{S}]}{K_m + [\mathrm{S}]} = \frac{V_{\max}[\mathrm{S}]}{K_m + [\mathrm{S}]} ,$$

con $V_{\max} = k_2 [\mathrm{E}]_{\text{tot}}$.

La derivazione è finita, e vale la pena di rileggerne le ipotesi.

## Che cosa le ipotesi escludono {#ipotesi}

| Ipotesi | Quando cade | Conseguenza |
|---|---|---|
| enzima molto meno concentrato del substrato | enzimi abbondanti, come la rubisco in vivo | lo stato stazionario non vale |
| prodotto assente | misura prolungata | il prodotto inibisce o la reazione inversa conta |
| un solo substrato | quasi tutti gli enzimi reali | servono equazioni a due substrati |
| un solo sito attivo per molecola | enzimi allosterici | la curva diventa sigmoide |
| nessuna cooperatività | emoglobina, enzimi regolati | serve l'equazione di Hill |

La quarta e la quinta riga descrivono il caso più importante in biologia: un enzima con più siti che si influenzano a vicenda dà una curva a S invece di un'iperbole, e la pendenza di quella curva è ciò che rende possibile la regolazione fine.

## I due significati della costante {#significati}

La costante di Michaelis ha due interpretazioni, e confonderle è un errore comune.

**Primo significato, sempre valido.** È la concentrazione di substrato alla quale la velocità vale metà del massimo.

**Secondo significato, valido solo in un caso particolare.** È la costante di dissociazione del complesso, cioè una misura dell'affinità.

Il secondo significato vale soltanto quando la catalisi è lenta rispetto alla dissociazione, cioè quando $k_2 \ll k_{-1}$, perché allora la costante si riduce al rapporto fra dissociazione e associazione.

| Regime | Km vale | Interpretazione |
|---|---|---|
| k₂ molto minore di k₋₁ | k₋₁/k₁ | affinità vera |
| k₂ confrontabile con k₋₁ | (k₋₁+k₂)/k₁ | nessuna interpretazione semplice |
| k₂ molto maggiore di k₋₁ | k₂/k₁ | dipende dalla catalisi invece che dall'affinità |

L'ultima riga descrive gli enzimi quasi perfetti, dove quasi ogni complesso formato procede alla catalisi: per loro la costante di Michaelis misura la velocità di associazione invece dell'affinità.

Kovalenko chiude la dimostrazione con questo punto, perché è quello che distingue chi ha capito la derivazione da chi ha imparato la formula.

## La curva vista nei reciproci {#reciproci}

La forma iperbolica rende difficile stimare a occhio i due parametri, e per un secolo la pratica è stata linearizzare.

Prendendo i reciproci di entrambi i membri:

$$\frac{1}{v} = \frac{K_m}{V_{\max}} \cdot \frac{1}{[\mathrm{S}]} + \frac{1}{V_{\max}}$$

La relazione è una retta nelle variabili reciproche, con intercetta pari al reciproco del massimo e pendenza pari al rapporto fra costante e massimo.

| Grandezza | Come si legge |
|---|---|
| Vmax | reciproco dell'intercetta sull'asse verticale |
| Km | reciproco dell'intercetta sull'asse orizzontale, cambiata di segno |
| Km/Vmax | pendenza |

La seconda riga merita attenzione: l'intercetta sull'asse orizzontale vale meno uno diviso la costante, quindi la retta taglia l'asse a sinistra dell'origine.

L'utilità principale della rappresentazione riguarda gli inibitori, perché i due tipi producono fasci di rette distinguibili a vista.

| Tipo di inibizione | Comportamento delle rette |
|---|---|
| competitiva | stessa intercetta verticale, pendenze diverse |
| non competitiva | stessa intercetta orizzontale, pendenze e intercette verticali diverse |
| incompetitiva | rette parallele |

La terza riga introduce un caso che il capitolo lascia da parte. Un inibitore incompetitivo si lega soltanto al complesso enzima-substrato, quindi abbassa insieme massimo e costante lasciandone invariato il rapporto.

Il difetto statistico della linearizzazione è noto e grave: il reciproco di una velocità piccola è grande, e lo è anche il suo errore, quindi i punti a bassa concentrazione, già i meno precisi, dominano l'adattamento della retta.

| Punto | v misurata | Errore su v | 1/v | Errore su 1/v |
|---|---|---|---|---|
| bassa concentrazione | 1,0 ± 0,1 | 10 % | 1,00 | 0,10 |
| alta concentrazione | 9,0 ± 0,1 | 1,1 % | 0,111 | 0,0012 |

L'errore sul reciproco del primo punto è ottanta volte quello del secondo, quindi una retta adattata senza pesi è determinata quasi solo da quel punto.

La pratica corrente adatta la curva direttamente ai dati con un metodo numerico, e usa i reciproci soltanto per la diagnosi visiva del tipo di inibizione.

## Domande {#esercizi}

::: esercizio La definizione della costante [base]
Scrivere la costante di Michaelis in funzione delle tre costanti di velocità.
>>> soluzione
$K_m = (k_{-1} + k_2)/k_1$, cioè la somma delle due costanti di scomparsa del complesso divisa per quella di formazione.
:::

::: esercizio Quando la costante misura l'affinità [medio]
In quale regime la costante di Michaelis coincide con la costante di dissociazione del complesso?
>>> soluzione
Quando la costante catalitica è molto minore di quella di dissociazione, perché allora la somma al numeratore si riduce alla sola dissociazione e la costante diventa il rapporto fra dissociazione e associazione, cioè la costante di dissociazione del complesso.
:::

::: esercizio Il limite dello stato stazionario [avanzato]
Che cosa succede alla derivazione quando la concentrazione di enzima è confrontabile con quella di substrato, e come si corregge?
>>> soluzione
L'ipotesi stazionaria cade, perché una frazione apprezzabile del substrato si trova legata all'enzima invece che libera, quindi la concentrazione di substrato libero differisce da quella totale e il bilancio di massa va scritto anche per il substrato.
:::
