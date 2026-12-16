---
id: m10
titolo: Fondere o sublimare?
sottotitolo: Il caso dell'impianto che rifornisce d'acqua {{colonia}}: scavare il suolo ghiacciato e fonderlo, oppure scaldarlo sul posto sotto una cupola e raccogliere il vapore che sublima, con il bilancio dei calori latenti e la decisione di Yerlan Abenov
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: calore latente; sublimazione e brinamento; curve di riscaldamento e di raffreddamento; evaporazione e tensione di vapore; ordini di grandezza
fonti: R. Feistel, W. Wagner, A new equation of state for H2O ice Ih, Journal of Physical and Chemical Reference Data 35 (2006) 1021-1047; NASA, Mars Water In-Situ Resource Utilization (ISRU) Planning Study, rapporto del gruppo di lavoro, 2016; U.S. Army Cold Regions Research and Engineering Laboratory, rapporti tecnici sul pozzo Rodriguez della stazione Amundsen-Scott; Libro della galassia, capitolo «Stati della materia e transizioni», sezioni «Calore latente e curve di riscaldamento» e «Sublimazione»
---
## Il problema {#problema}

La miniera di ghiaccio di {{colonia}} si trova in una pianura dove il suolo, sotto mezzo metro di polvere asciutta, contiene circa il trenta per cento di ghiaccio in massa. L'impianto attuale estrae ogni giorno circa 500 chilogrammi d'acqua, quanto serve a rimpiazzare le perdite del riciclo. La colonia sta crescendo, e Yerlan Abenov deve decidere come raddoppiare la produzione. Gli ingegneri propongono due metodi, e il consiglio vuole un confronto basato sui numeri.

## Il primo metodo: scavare e fondere {#scavare}

Il metodo attuale scava il suolo ghiacciato con una piccola escavatrice, lo trasporta all'impianto e lo scalda in un forno chiuso, alla pressione della colonia. Il ghiaccio fonde, l'acqua scola attraverso un filtro e la terra asciutta viene riportata fuori. Per 500 chilogrammi d'acqua bisogna scavare circa 1670 chilogrammi di suolo, di cui 1170 di roccia e polvere.

Il bilancio termico, a partire da {{Tc|0}} gradi, si scompone in quattro voci:

| Voce | Calcolo | Energia (MJ) |
|---|---|---|
| scaldare il ghiaccio fino a zero gradi | $500 \times 2{,}05 \times 48$ kJ | 49 |
| scaldare la roccia fino a cinque gradi | $1170 \times 0{,}80 \times 53$ kJ | 50 |
| fondere il ghiaccio | $500 \times 334$ kJ | 167 |
| scaldare l'acqua fino a cinque gradi | $500 \times 4{,}18 \times 5$ kJ | 10 |
| totale | | 276 |

Il calore latente di fusione è la voce più grande, ma scaldare la roccia, che non serve a nulla, costa quasi un quinto del totale. A questo si aggiungono lo scavo e il trasporto, che consumano circa venti megajoule al giorno di energia elettrica.

## Il secondo metodo: sublimare sul posto {#sublimare}

Il secondo metodo evita lo scavo. Si appoggia sul suolo una cupola a tenuta, si scalda il terreno sotto la cupola con lampade a infrarossi, e il ghiaccio, a temperature ancora sotto zero, sublima. Il vapore riempie la cupola e viene aspirato verso una piastra fredda, dove brina; la brina viene poi raschiata e fusa. Il metodo funziona perché la tensione di vapore del ghiaccio cresce rapidamente con la temperatura: a $-10$ gradi vale circa 260 pascal, a $-40$ circa 13. Una piastra a $-40$ gradi, in una cupola dove il vapore viene da ghiaccio a $-10$, raccoglie il vapore con una spinta di venti volte.

Il bilancio termico, però, è molto diverso. Per ogni chilogrammo di ghiaccio sublimato servono circa 2840 kilojoule, l'entalpia di sublimazione, contro i 334 della fusione. Per 500 chilogrammi d'acqua servono circa 1420 megajoule, oltre al calore per scaldare il terreno: cinque volte il primo metodo. In potenza media, 16 kilowatt contro poco più di 3.

## Il calore che torna {#recupero}

Gli ingegneri del secondo metodo fanno notare che il calore latente in parte si recupera. Quando il vapore brina sulla piastra fredda, restituisce esattamente l'entalpia di sublimazione. Se si potesse trasferire quel calore di nuovo al terreno sotto la cupola, il bilancio cambierebbe. Il problema è la temperatura: il calore restituito si trova sulla piastra a $-40$ gradi, e per riportarlo al terreno, a $-10$, bisogna pomparlo da una temperatura più bassa a una più alta, con una pompa di calore che consuma lavoro. Yerlan stima che una pompa di calore ben progettata recupererebbe circa metà del calore di brinamento, riducendo il consumo del secondo metodo a circa due volte e mezzo quello del primo. Resta comunque più costoso.

## Che cosa dice l'esperienza terrestre {#terra}

Nella stazione Amundsen-Scott, al Polo Sud, l'acqua si produce in un altro modo ancora. Dagli anni Novanta si usa un pozzo Rodriguez: si fonde il ghiaccio in profondità con acqua calda, e si pompa in superficie l'acqua di fusione, lasciando sotto la calotta una cavità piena d'acqua che si allarga con gli anni. Il metodo evita lo scavo, e fonde il ghiaccio invece di sublimarlo, quindi paga soltanto il calore di fusione. Funziona perché la calotta antartica è fatta di neve compatta e ghiaccio quasi puri, che in profondità trattengono l'acqua di fusione. Su {{pianeta}}, dove il ghiaccio è mescolato a polvere e sassi e l'aria è rarefatta, l'acqua di fusione filtrerebbe nel suolo o evaporerebbe nelle fessure, e il pozzo perderebbe gran parte della sua acqua.

## La decisione {#decisione}

Yerlan presenta al consiglio una proposta mista. Per raddoppiare la produzione si costruirà un secondo forno, con lo stesso metodo del primo, e si recupererà il calore della terra calda scaricata, facendola passare attorno al suolo appena scavato: così il costo di scaldare la roccia si dimezza. La cupola a sublimazione verrà provata su piccola scala soltanto nelle aree dove il ghiaccio è troppo profondo per scavarlo. Il caso mostra che fra due passaggi di stato che portano allo stesso risultato, l'acqua raccolta, può esserci un fattore cinque nel costo, e che scegliere il passaggio significa scegliere quale calore latente pagare.

## L'acqua sporca {#purezza}

Un terzo elemento entra nel confronto: la purezza. Il ghiaccio del suolo contiene polvere e sali disciolti, che nel primo metodo finiscono nell'acqua di fusione. L'acqua deve quindi essere filtrata e, se contiene troppi sali, distillata o trattata con membrane, con un ulteriore costo d'energia. Nel secondo metodo, invece, la sublimazione lascia indietro sali e polvere, perché soltanto le molecole d'acqua passano a vapore: il ghiaccio che brina sulla piastra fredda è praticamente acqua distillata. È lo stesso principio della liofilizzazione, con cui si conservano alimenti e farmaci: il prodotto congelato viene posto sotto vuoto, il ghiaccio sublima, e le altre sostanze restano. Yerlan tiene conto anche di questo vantaggio, ma il calcolo mostra che distillare l'acqua di fusione costa comunque meno che sublimare tutto il ghiaccio.

## Domande {#esercizi}

::: esercizio L'entalpia di sublimazione [medio]
L'entalpia di sublimazione di un chilogrammo di ghiaccio vale circa 2840 kilojoule, quella di fusione 334. Quanto vale, alla stessa temperatura, l'entalpia di vaporizzazione di un chilogrammo d'acqua? Confrontala con quella tabulata a zero gradi, 2501.
>>> soluzione
Per la legge di Hess $\Delta H_{\mathrm{vap}} = 2840 - 334 = 2506$ kilojoule per chilogrammo, in accordo con il valore tabulato entro lo 0,2 per cento.
:::

::: esercizio Raddoppiare la produzione [medio]
Con il primo metodo, quanta energia al giorno serve per 1000 chilogrammi d'acqua, se il recupero dimezza il costo di scaldare la roccia? Considera soltanto il bilancio termico della tabella.
>>> soluzione
Ogni voce raddoppia: 98 megajoule per il ghiaccio, 334 per la fusione, 21 per l'acqua, e 50 invece di 100 per la roccia. In tutto circa 500 megajoule al giorno, circa 5,8 kilowatt in media.
:::
