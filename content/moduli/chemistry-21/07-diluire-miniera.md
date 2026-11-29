---
id: m07
titolo: Basta aggiungere acqua
sottotitolo: Il piano di diluire l'acqua acida della miniera, e i tre errori che contiene
tipo: errore
livello: base
minuti: 25
luogo: sito:miniera
concetti: diluizione e pH; acidi e basi forti; acidi deboli e costante di acidità; autoionizzazione e prodotto ionico dell'acqua; neutralità; neutralizzazione e stechiometria
fonti: Libro della galassia, capitoli «Soluzioni e concentrazione» e «Acidi, basi e pH»; A. V. Bandura, S. N. Lvov, Journal of Physical and Chemical Reference Data 35 (2006) 15-30, per il prodotto ionico dell'acqua ad alta temperatura
c-pkw: 12.598+(Tc-80)*(12.417-12.598)/10
c-kw: 10^(-pkw)
c-pn: pkw/2
c-c0: 10^(-2.5)
c-c3: c0/1000
c-h3: c3/2+sqrt(c3^2/4+kw)
c-ph3: -log10(h3)
c-c4: c0/10000
c-h4: c4/2+sqrt(c4^2/4+kw)
c-ph4: -log10(h4)
c-c6: c0/1000000
c-h6: c6/2+sqrt(c6^2/4+kw)
c-ph6: -log10(h6)
c-qm: 1.5
c-qd: qm*10000/1000
c-mol: c0*qm*3600
c-mold: mol*dayH
---
## Il piano {#piano}

Dalla galleria più bassa della miniera in attività di {{colonia}} esce un rivolo d'acqua arancione, circa {{qm|1}} litri al secondo, con un pH di 2,5. È acqua che ha attraversato rocce ricche di solfuri di ferro: a contatto con l'aria e con l'acqua i solfuri si ossidano, producono acido solforico e sciolgono il ferro, che poi precipita come idrossido e colora il rivolo. Il regolamento della colonia vieta di scaricare nel torrente vicino un'acqua così acida.

Ilya Varga, il capoturno, propone una soluzione semplice. «Ogni volta che diluisco dieci volte, il pH sale di un'unità. Se mescolo l'acqua della galleria con mille volte il suo volume d'acqua del torrente arrivo a pH 5,5; con diecimila volte arrivo a 6,5, e l'acqua diventa addirittura basica. Niente calce da comprare, basta aggiungere acqua.»

## Perché sembra giusto {#plausibile}

Il ragionamento parte da un fatto vero. Per un acido forte molto concentrato, la concentrazione dello ione ossonio è uguale a quella dell'acido; diluire dieci volte divide per dieci la concentrazione, e il pH, che è il logaritmo negativo, aumenta di un'unità. Gli esercizi sulle diluizioni dei libri di testo usano spesso proprio questo caso, e la regola «dieci volte, un'unità» diventa un'abitudine. Il piano di Ilya contiene però tre errori, ciascuno legato a un'idea diversa.

## Primo errore: oltrepassare la neutralità {#neutralita}

La regola vale finché lo ione ossonio dell'acido è molto più abbondante di quello prodotto dall'acqua stessa. Quando la diluizione è spinta, l'autoionizzazione dell'acqua comincia a contare e la regola smette di valere. Il calcolo esatto, per un acido forte di concentrazione $C$, parte dal bilancio delle cariche e dal prodotto ionico:

$$[\mathrm{H_3O^+}] = C + [\mathrm{OH^-}] = C + \frac{K_\mathrm{w}}{[\mathrm{H_3O^+}]} \qquad \Rightarrow \qquad [\mathrm{H_3O^+}] = \frac{C}{2} + \sqrt{\frac{C^2}{4} + K_\mathrm{w}} .$$

Quando $C$ è grande la radice vale circa $C/2$ e si ritrova $[\mathrm{H_3O^+}] = C$. Quando $C$ diventa piccolo, la soluzione tende a $\sqrt{K_\mathrm{w}}$, cioè alla neutralità. Con il prodotto ionico a {{Tc|0}} gradi i valori sono questi.

| Diluizione | pH secondo Ilya | pH calcolato |
|---|---|---|
| 1000 volte | 5,5 | {{ph3|2}} |
| 10 000 volte | 6,5 | {{ph4|2}} |
| un milione di volte | 8,5 | {{ph6|2}} |

Diluendo un acido si può soltanto avvicinarsi alla neutralità, che a {{Tc|0}} gradi corrisponde a pH {{pn|2}}, senza mai superarla: per rendere basica una soluzione serve una base. Il primo errore di Ilya è quindi doppio. Ha applicato la regola fuori dal suo campo di validità, e ha usato il numero 7 come soglia della neutralità, mentre a quella temperatura la soglia è più bassa.

## Secondo errore: l'acido non è tutto forte {#deboli}

L'acqua della galleria non contiene soltanto acido solforico. Il ferro sciolto, in forma di ione ferro trivalente, si comporta come un acido debole: gli ioni metallici piccoli e carichi attirano gli elettroni delle molecole d'acqua che li circondano e ne liberano protoni. Lo stesso fa l'alluminio sciolto dalle argille. Una parte dell'acidità dell'acqua di miniera è quindi acidità debole, che non si comporta come quella forte.

Per un acido debole poco dissociato vale l'approssimazione discussa nel paragrafo [Acidi deboli e costante di acidità](unit:chemistry-21#deboli) del libro:

$$[\mathrm{H_3O^+}] \approx \sqrt{K_\mathrm{a}\,C} \qquad \Rightarrow \qquad \mathrm{pH} \approx \tfrac{1}{2}\left(\mathrm{p}K_\mathrm{a} - \log C\right) .$$

Diluire dieci volte diminuisce $\log C$ di un'unità e aumenta il pH soltanto di mezza unità. Quando la soluzione si diluisce, l'acido debole si dissocia di più e rimpiazza in parte gli ioni ossonio perduti. Nella pratica degli impianti questo significa che un'acqua di miniera ricca di metalli resiste alla diluizione molto più di quanto preveda la regola di Ilya. Per di più, mescolata con l'acqua del torrente, che è meno acida, l'acqua della galleria fa precipitare idrossidi di ferro e di alluminio che coprono il letto del torrente di un fango arancione, dannoso per gli organismi che vi vivono.

## Terzo errore: l'acido resta {#quantita}

L'errore più importante è il terzo. La diluizione cambia la concentrazione, ma lascia invariata la quantità di acido. Ogni ora la galleria scarica circa {{mol|0}} moli di ione ossonio dovute all'acido forte, e dopo la diluizione le stesse moli sono ancora nel torrente, distribuite in un volume più grande. Qualunque base incontrino più a valle, carbonati delle rocce, ioni idrogenocarbonato delle sorgenti o gusci di organismi, l'acido la consumerà nella stessa quantità.

C'è anche un problema di numeri. Diluire diecimila volte {{qm|1}} litri al secondo richiede {{qd|0}} metri cubi d'acqua al secondo: la portata di un fiume, molto più di quanto porti un torrente di montagna. Il piano è impossibile prima ancora di essere sbagliato.

## La correzione {#correzione}

Hana Rautio riassume la correzione in tre frasi, che Ilya appende nella baracca della miniera.

1. Diluire un acido lo avvicina alla neutralità senza superarla; per rendere neutra o basica un'acqua acida serve una base, in quantità proporzionale all'acido presente.
2. La regola «dieci volte, un'unità» vale soltanto per gli acidi forti e lontano dalla neutralità; per gli acidi deboli e per le acque ricche di metalli il pH sale meno.
3. La neutralità dipende dalla temperatura: a {{Tc|0}} gradi corrisponde a pH {{pn|2}}.

Il modo giusto di trattare l'acqua della miniera è neutralizzarla, ed è l'oggetto del caso della miniera abbandonata, dove la colonia ha dovuto affrontare lo stesso problema in scala più grande.

## Domande di controllo {#controllo}

::: esercizio Mezza unità per volta [base]
Un acido debole con $\mathrm{p}K_\mathrm{a} = 4{,}8$ ha concentrazione 0,10 mol/L. Calcola il pH approssimato prima e dopo una diluizione di cento volte.
>>> soluzione
Prima: $\mathrm{pH} \approx \frac{1}{2}(4{,}8 + 1{,}0) = 2{,}9$. Dopo: $C = 0{,}0010$ mol/L e $\mathrm{pH} \approx \frac{1}{2}(4{,}8 + 3{,}0) = 3{,}9$. Cento volte di diluizione alzano il pH di una sola unità invece di due.
:::

::: esercizio Il limite della diluizione [base]
Perché una soluzione di acido cloridrico $1{,}0 \times 10^{-9}$ mol/L non ha pH 9, né a 25 °C né a {{Tc|0}} °C?
>>> soluzione
A quella concentrazione gli ioni ossonio prodotti dall'acqua sono molto più numerosi di quelli dell'acido: la soluzione è praticamente acqua pura, con pH appena sotto quello neutro, cioè circa 7,0 a 25 °C e circa {{pn|2}} a {{Tc|0}} °C. Un acido, per quanto diluito, lascia la soluzione dalla parte acida della neutralità.
:::

::: esercizio Le moli nel torrente [medio]
Quante moli di ione ossonio dovute all'acido forte arrivano al torrente in un giorno del pianeta, che dura circa {{dayH|1}} ore, se si diluisce l'acqua della galleria? E se non la si diluisce?
>>> soluzione
In entrambi i casi la stessa quantità: circa {{mol|0}} moli all'ora per {{dayH|1}} ore, cioè circa {{mold|0}} moli. La diluizione cambia la concentrazione, lasciando invariato il numero di moli che il torrente dovrà neutralizzare.
:::
