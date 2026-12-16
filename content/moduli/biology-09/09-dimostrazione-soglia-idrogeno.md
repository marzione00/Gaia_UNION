---
id: m09
titolo: La soglia dell'idrogeno, ricavata
sottotitolo: Dalla quarta potenza alla concentrazione minima, passo per passo
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: metanogenesi; energia di Gibbs in condizioni non standard; legge di Henry; soglia energetica minima; sintrofia
fonti: B. Schink, Microbiology and Molecular Biology Reviews 61, 262 (1997); T. M. Hoehler et al., Geochimica et Cosmochimica Acta 62, 1745 (1998); Libro della galassia, capitolo «Sorgenti idrotermali e metabolismo primordiale», sezione La metanogenesi fuori dallo standard
c-gr: g/9.81
---

Il giacimento di cristalli di gesso sulla costa a est di {{colonia}} è il luogo dove Gunnar Eliasson svolge la dimostrazione, perché quei cristalli si sono formati per evaporazione di salamoie e permettono di parlare di concentrazioni estreme.

La derivazione porta dalla reazione alla soglia, e merita di essere seguita per intero.

## Il punto di partenza {#partenza}

La reazione è

$$\mathrm{CO_2} + 4\,\mathrm{H_2} \longrightarrow \mathrm{CH_4} + 2\,\mathrm{H_2O} ,$$

con energia di Gibbs standard di meno 130,6 chilojoule per mole a venticinque gradi.

L'energia effettiva si ottiene aggiungendo il termine del quoziente:

$$\Delta G = \Delta G^\circ + RT \ln \frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}} \, p_{\mathrm{H_2}}^4} .$$

## Il passaggio ai logaritmi decimali {#logaritmi}

Conviene separare i contributi, perché la dipendenza dall'idrogeno è quella che interessa.

$$\ln \frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}} \, p_{\mathrm{H_2}}^4} = \ln\frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}}} - 4 \ln p_{\mathrm{H_2}}$$

Passando ai logaritmi decimali, con $\ln x = \ln 10 \cdot \log_{10} x$:

$$\Delta G = \Delta G^\circ + RT\ln 10 \, \log_{10}\frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}}} - 4 RT \ln 10 \, \log_{10} p_{\mathrm{H_2}}$$

A venticinque gradi il fattore $RT \ln 10$ vale

$$8{,}314\times10^{-3} \times 298{,}15 \times 2{,}3026 = 5{,}708 \ \text{kJ/mol} ,$$

e quattro volte quel valore vale 22,83 chilojoule per mole.

Ogni fattore dieci di idrogeno in meno sposta quindi l'energia di 22,83 chilojoule per mole verso valori meno negativi.

## La soglia {#soglia}

Ponendo uguali le pressioni di metano e anidride carbonica, e imponendo che l'energia raggiunga la soglia utilizzabile $\Delta G_{\min}$:

$$\Delta G_{\min} = \Delta G^\circ - 22{,}83 \, \log_{10} p_{\mathrm{H_2}}$$

$$\log_{10} p_{\mathrm{H_2}} = \frac{\Delta G^\circ - \Delta G_{\min}}{22{,}83}$$

Con la soglia di meno venti chilojoule per mole:

$$\log_{10} p_{\mathrm{H_2}} = \frac{-130{,}6 + 20}{22{,}83} = -4{,}844 ,$$

cioè $1{,}43\times10^{-5}$ bar.

La concentrazione disciolta si ricava dalla legge di Henry, con 0,78 millimoli per litro e per bar:

$$c = 0{,}78\times10^{-3} \times 1{,}43\times10^{-5} = 1{,}1\times10^{-8} \ \text{mol/L} ,$$

cioè undici nanomoli per litro.

Il valore coincide con quello misurato nei sedimenti terrestri dove prevale la metanogenesi, e questa coincidenza è il risultato che la dimostrazione serve a ottenere.

## La tabella delle soglie {#tabella}

Lo stesso conto si applica agli altri metabolismi anaerobici, con le loro energie standard.

| Metabolismo | ΔG° (kJ/mol) | Coefficiente di H₂ | Soglia di H₂ (nmol/L) |
|---|---|---|---|
| riduzione del nitrato | −600 | 4 | trascurabile, sotto 10⁻¹⁵ |
| riduzione del ferro ferrico | −228 | 2 | trascurabile, sotto 10⁻⁸ |
| riduzione del solfato | −152 | 4 | 1,3 |
| metanogenesi | −131 | 4 | 11 |
| acetogenesi | −95 | 4 | 405 |

L'ordine della colonna di destra riproduce esattamente l'ordine di successione dei metabolismi nei sedimenti, dalla superficie verso il basso: i riduttori del nitrato consumano l'idrogeno per primi, poi quelli del ferro, poi quelli del solfato, infine i metanogeni, e gli acetogeni soltanto dove gli altri mancano.

La successione dipende dalla termodinamica invece che dalla competizione per lo spazio o per i nutrienti, perché decide quale organismo riesce a lavorare con la concentrazione più bassa.

## Perché la quarta potenza conta {#quarta}

Il coefficiente stechiometrico dell'idrogeno compare come fattore davanti al termine logaritmico, quindi decide la pendenza della dipendenza.

| Coefficiente | Spostamento per fattore dieci di H₂ |
|---|---|
| 1 | 5,7 kJ/mol |
| 2 | 11,4 kJ/mol |
| 4 | 22,8 kJ/mol |
| 8 | 45,7 kJ/mol |

Un metabolismo che consuma più idrogeno per reazione è quindi più sensibile alla sua scarsità, e questo spiega perché la riduzione del ferro ferrico, che ne consuma due, abbia una soglia minore della riduzione del solfato, che ne consuma quattro, nonostante un'energia standard intermedia.

Eliasson chiude la dimostrazione con questo punto, perché è quello che distingue chi ha seguito il conto da chi ha memorizzato l'ordine dei metabolismi.

## Domande {#esercizi}

::: esercizio La soglia a dieci kilojoule [base]
Quale pressione di idrogeno corrisponde a una soglia di dieci chilojoule per mole invece di venti?
>>> soluzione
$\log_{10} p = (-130{,}6 + 10)/22{,}83 = -5{,}28$, cioè $5{,}2\times10^{-6}$ bar, corrispondenti a circa quattro nanomoli per litro.
:::

::: esercizio L'ordine nei sedimenti [medio]
Perché i riduttori del solfato escludono i metanogeni, e questi gli acetogeni?
>>> soluzione
Perché ciascun gruppo ha una soglia di idrogeno minore del successivo, quindi resta attivo dove l'altro si ferma e tiene la concentrazione sotto il livello che l'altro richiede. L'ordine dipende dalla termodinamica invece che dalla competizione per spazio o nutrienti.
:::

::: esercizio Il peso del coefficiente [avanzato]
Verificare che la riduzione del ferro ferrico abbia soglia minore di quella del solfato nonostante un'energia standard intermedia, e spiegare perché.
>>> soluzione
Per il ferro, con coefficiente due, il fattore vale 11,4 chilojoule per mole e la soglia si ottiene da $\log_{10} p = (-228 + 20)/11{,}4 = -18{,}2$, un valore così basso da essere irrilevante: la riduzione resta favorevole a qualunque concentrazione realistica.
:::
