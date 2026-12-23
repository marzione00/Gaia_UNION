---
id: m05
titolo: Dove l'acqua potrebbe essere liquida
sottotitolo: I dati della sonda e la mappa della finestra liquida
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: diagramma di fase; pressione di vapore; punto triplo; acqua liquida in profondità; ambiente abitabile
fonti: D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016, sezione 6, tavole della pressione di vapore dell'acqua; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 4 e 5; Libro della galassia, capitolo «Che cos'è la vita», sezioni «Quando l'acqua è liquida: il diagramma di fase» e «Acqua liquida in profondità»
c-pTorr: pBar*750.062
c-Teb: 1730.63/(8.07131-log10(pBar*750.062))-233.426
---

## La serie {#serie}

La sonda meteorologica piantata a undici chilometri dalla colonia registra pressione e temperatura ogni dieci minuti, e lo fa da quattro anni.

La tabella riporta le medie mensili di un anno locale, che dura {{year|0}} giorni terrestri, insieme alla temperatura massima registrata nel mese.

| Mese locale | Pressione (bar) | Temperatura media (°C) | Massima (°C) |
|---|---|---|---|
| 1 | 0,271 | −44,2 | −18,1 |
| 2 | 0,274 | −41,6 | −14,7 |
| 3 | 0,273 | −37,8 | −9,2 |
| 4 | 0,270 | −33,1 | −3,8 |
| 5 | 0,266 | −31,4 | −1,2 |
| 6 | 0,264 | −32,9 | −4,6 |
| 7 | 0,266 | −38,0 | −11,3 |
| 8 | 0,270 | −43,7 | −17,9 |

La pressione varia poco, fra 0,264 e 0,274 bar, cioè del quattro per cento. La temperatura varia molto, di tredici gradi fra il mese più freddo e il più caldo, e le massime arrivano a poco più di un grado sotto zero.

## La prima lettura {#prima}

Il dato che salta all'occhio è la massima del quinto mese, −1,2 gradi.

Una temperatura così vicina allo zero suggerisce che in qualche punto e in qualche ora dell'anno la superficie possa superare il punto di fusione, e la domanda diventa se in quelle condizioni l'acqua resti liquida.

La risposta richiede due verifiche.

**La prima è la pressione.** A 0,266 bar il punto triplo è ampiamente superato, quindi il ghiaccio che arriva a zero gradi fonde invece di sublimare. La condizione è soddisfatta.

**La seconda è l'evaporazione.** L'acqua liquida esposta a un'aria quasi priva di vapore evapora, e la domanda è quanto in fretta.

## Il conto dell'evaporazione {#evaporazione}

A zero gradi la pressione di vapore dell'acqua vale 611 pascal. La pressione parziale del vapore nell'aria del pianeta, misurata dalla sonda, vale in media 0,38 pascal.

Lo squilibrio è di tre ordini di grandezza, quindi l'evaporazione procede alla massima velocità che il trasporto consente.

La stima si fa con la formula di Langmuir per l'evaporazione nel vuoto, che dà il flusso massimo:

$$J = p_v \sqrt{\frac{M}{2\pi R T}} ,$$

con $p_v$ la pressione di vapore, $M$ la massa molare, $R$ la costante dei gas e $T$ la temperatura.

Con $p_v = 611$ pascal, $M = 0{,}018$ chilogrammi per mole e $T = 273$ kelvin si ottiene $J = 0{,}69$ chilogrammi per metro quadrato al secondo, cioè uno strato di 0,69 millimetri al secondo.

Il valore è il limite superiore, perché l'aria sopra la pozza rallenta la diffusione. Con il trasporto dovuto al vento misurato dalla sonda il flusso scende di circa cinquantamila volte, e una pellicola d'acqua spessa un millimetro impiegherebbe quasi un giorno terrestre a evaporare. A chiuderla prima è il gelo: la superficie supera lo zero per qualche decina di minuti attorno a mezzogiorno, poi la pellicola ricongela.

## La conclusione sulla superficie {#superficie}

Il risultato dice che alla superficie l'acqua liquida è possibile come fenomeno transitorio, per qualche minuto, in condizioni rare.

Un ambiente del genere non è abitabile nel senso del capitolo, perché il primo requisito chiede un solvente liquido presente con continuità per tempi lunghi.

Hanna Virtanen riassume il punto con una distinzione che il quaderno riporta: una pozza che dura dieci minuti è un evento meteorologico, e un ambiente abitabile è una condizione che dura.

## La finestra in profondità {#profondita}

La seconda parte dei dati viene dai pozzi, e cambia il quadro.

La pressione cresce con la profondità secondo il peso della colonna di roccia:

$$p(z) = p_0 + \rho g z ,$$

con $\rho$ la densità della roccia, circa 2 700 chilogrammi per metro cubo, e $g = ${{g|2}} metri al secondo quadrato.

La temperatura cresce secondo il gradiente geotermico, misurato nei pozzi della miniera a 14 gradi per chilometro.

| Profondità (m) | Pressione (bar) | Temperatura (°C) |
|---|---|---|
| 0 | 0,27 | −39,8 |
| 500 | 103 | −32,8 |
| 1 000 | 207 | −25,8 |
| 2 000 | 413 | −11,8 |
| 2 850 | 588 | 0,0 |
| 4 000 | 825 | +16,2 |

La riga che conta è quella dei 2 850 metri, dove la temperatura raggiunge lo zero. Al di sotto di quella profondità l'acqua, se c'è, è liquida, e la pressione la tiene liquida con un margine enorme.

## Che cosa la mappa dice {#mappa}

Il quadro complessivo che la sonda e i pozzi disegnano è quello di un pianeta con due ambienti diversi.

Alla superficie, una finestra chiusa: il ghiaccio sublima, l'acqua liquida compare per minuti in condizioni rare, e nessun organismo noto vi manterrebbe un metabolismo.

Sotto i tre chilometri, una finestra aperta: acqua liquida possibile, temperature crescenti, pressione abbondante. La domanda che resta è se laggiù ci sia acqua, e il modulo sulla stima prova a rispondere.

## Domande {#esercizi}

::: esercizio La massima vicina a zero [base]
Perché la massima di −1,2 gradi del quinto mese merita attenzione?
>>> soluzione
Perché avvicina la superficie al punto di fusione del ghiaccio, quindi apre la possibilità che in qualche punto e in qualche ora si formi acqua liquida.
:::

::: esercizio Il flusso di Langmuir [avanzato]
Calcola il flusso massimo di evaporazione a zero gradi, con pressione di vapore 611 Pa e massa molare 0,018 kg/mol.
>>> soluzione
$J = 611 \sqrt{0{,}018/(2\pi \times 8{,}314 \times 273)} = 611 \times \sqrt{1{,}262\times10^{-6}} = 611 \times 1{,}123\times10^{-3} = 0{,}69$ chilogrammi per metro quadrato al secondo.
:::

::: esercizio La profondità critica [medio]
A quale profondità la temperatura raggiunge lo zero, con gradiente di 14 gradi per chilometro e superficie a −39,8 gradi?
>>> soluzione
$z = 39{,}8/14 = 2{,}84$ chilometri, cioè poco meno di 2 850 metri.
:::

::: esercizio Evento o ambiente [medio]
Perché una pozza che dura dieci minuti non rende abitabile la superficie?
>>> soluzione
Perché il requisito chiede un solvente liquido presente con continuità per tempi lunghi, mentre un fenomeno di minuti non consente a un metabolismo di funzionare né a una popolazione di mantenersi.
:::
