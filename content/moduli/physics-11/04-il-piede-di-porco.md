---
id: m04
titolo: Il piede di porco
sottotitolo: Esempio svolto passo per passo sul sollevamento di una cassa pesante con una leva d'acciaio trovata fra l'attrezzatura, dalla figura delle forze al controllo con il lavoro e al confronto con la Terra
tipo: esempio
livello: base
minuti: 30
luogo: minore:attrezzatura
concetti: leve e vantaggio meccanico; generi di leva; momento di una forza; braccio e retta d'azione; condizioni di equilibrio del corpo rigido; baricentro
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafo «Le leve»; il problema è originale
c-mc: 150
c-wc: mc*g
c-fe: wc/2
c-va: 0.95/0.05
c-fm: fe/va
c-fz: mc*9.81/2/va
c-ds: 0.02*va*100
c-wl: fe*0.02
c-wm: fm*0.02*va
c-f9: fe/9
c-f3: wc*2/3
---
## Il problema {#problema}

In una cassa di attrezzatura arrivata con l'ultima nave, Diego Salvatierra trova un piede di porco d'acciaio lungo un metro, con l'estremità piegata e appiattita. Gli serve subito: una cassa di {{mc}} kg di pezzi di ricambio, appoggiata sul pavimento del magazzino, va sollevata da un lato di due centimetri per infilarle sotto i rulli che permetteranno di spostarla. La cassa è un parallelepipedo omogeneo, con il baricentro al centro. Kofi Asante si chiede quanta forza servirà.

Le domande sono tre. Quale forza bisogna applicare sotto lo spigolo della cassa per sollevarlo? Quale forza deve esercitare Diego sul manico del piede di porco? Di quanto deve spostare il manico?

## Primo passo: le forze sulla cassa {#cassa}

Si isola la cassa nel momento in cui lo spigolo comincia a sollevarsi. Le forze sono tre: il peso, circa {{wc|0}} N, applicato al baricentro, a metà della lunghezza della cassa; la reazione del pavimento sotto lo spigolo opposto, che resta appoggiato; la forza della punta del piede di porco sotto lo spigolo da sollevare. Tutte e tre sono verticali.

La scelta del polo è suggerita dalla domanda: mettendolo sullo spigolo che resta appoggiato, la reazione del pavimento sparisce dall'equazione dei momenti. Il peso ha un braccio pari a metà della lunghezza $\ell$ della cassa, la forza della punta un braccio pari all'intera lunghezza:

$$ F_\text{punta} \cdot \ell = P \cdot \frac{\ell}{2} \quad\Longrightarrow\quad F_\text{punta} = \frac{P}{2} . $$

Per sollevare un lato basta metà del peso, circa {{fe|0}} N, qualunque sia la lunghezza della cassa. L'altra metà la porta il pavimento sotto lo spigolo opposto.

## Secondo passo: la leva {#leva}

Il piede di porco è una leva di primo genere. Diego infila la punta sotto lo spigolo e appoggia la curva del ferro su un blocchetto di legno, il fulcro, a 5 cm dalla punta. Il manico, dall'altra parte del fulcro, è lungo 95 cm. Si isola il piede di porco: le forze sono la reazione dello spigolo sulla punta, uguale e opposta alla forza della punta sulla cassa; la reazione del blocchetto nel fulcro; la forza della mano di Diego sull'estremità del manico. Il peso del piede di porco, di pochi chilogrammi, è trascurabile rispetto alle altre forze.

Con il polo nel fulcro, la reazione del blocchetto sparisce, e l'equilibrio dei momenti lega le due forze rimaste:

$$ F_\text{mano} \cdot 0{,}95 = F_\text{punta} \cdot 0{,}05 . $$

Il rapporto fra i bracci, il vantaggio meccanico, vale {{va|0}}. Diego deve spingere sul manico con circa {{fm|1}} N, il peso di una borsa da tre chilogrammi sulla Terra. Il blocchetto, intanto, sopporta la somma delle due forze, circa seicento newton: è il motivo per cui va scelto robusto.

## Terzo passo: lo spostamento {#spostamento}

La leva moltiplica la forza, e lo paga con lo spostamento. Quando il piede di porco ruota di un piccolo angolo attorno al fulcro, la punta e il manico descrivono archi proporzionali ai loro bracci. Per sollevare lo spigolo di 2 cm, la mano deve abbassare il manico di circa {{ds|0}} cm. È un movimento ampio ma comodo, e Diego lo fa in un solo gesto.

## Quarto passo: il controllo con il lavoro {#lavoro}

Il risultato si controlla con l'energia. In assenza di attriti, il lavoro della mano deve essere uguale al lavoro fatto sulla cassa. Il lavoro sulla cassa è la forza della punta per lo spostamento dello spigolo: circa {{fe|0}} N per 0,02 m, cioè circa {{wl|1}} J. Il lavoro della mano è la sua forza per lo spostamento del manico: circa {{fm|1}} N per 0,38 m, circa {{wm|1}} J. I due valori coincidono, come devono. La leva trasforma una forza piccola su un percorso lungo in una forza grande su un percorso breve, senza creare energia.

## Quinto passo: il confronto con la Terra {#terra}

Sulla Terra la stessa cassa peserebbe di più, e Diego dovrebbe spingere sul manico con circa {{fz|1}} N. Il vantaggio meccanico, invece, resterebbe lo stesso, perché dipende soltanto dalla geometria della leva. La gravità più bassa di {{pianeta}} rende tutti i sollevamenti più leggeri nella stessa proporzione, senza cambiare il modo in cui la leva funziona.

## Sesto passo: la stessa leva di un altro genere {#genere}

Kofi chiede se il piede di porco si possa usare in un altro modo. Diego gli mostra il secondo modo, quello dei carpentieri. Si appoggia la punta piegata a terra, sotto la cassa, e la si usa come fulcro: la cassa poggia sulla curva del ferro, a qualche centimetro dalla punta, e la mano solleva il manico verso l'alto. Ora la resistenza sta fra il fulcro e la forza motrice, come nella carriola: è una leva di secondo genere. Se la cassa poggia a 5 cm dalla punta e la mano è a un metro dalla punta, il vantaggio meccanico vale venti, poco più di prima, perché il braccio della forza motrice comprende anche il tratto fra fulcro e carico.

Le due leve danno risultati simili, e la scelta dipende dallo spazio. La leva di primo genere richiede un blocchetto e spazio sopra il manico per spingere verso il basso, sfruttando il peso del corpo; quella di secondo genere funziona senza blocchetto, ma la mano deve tirare verso l'alto, un movimento meno comodo per una forza grande. Diego preferisce la prima per le casse pesanti, la seconda per sollevare di poco una tavola o un pannello del pavimento.

## Che cosa può andare storto {#storto}

Diego aggiunge alla lavagna due avvertenze. La prima riguarda il fulcro: se il blocchetto scivola o si schiaccia, il fulcro si sposta verso il manico, il braccio corto si allunga e la forza richiesta cresce. Con il fulcro a 10 cm dalla punta, il vantaggio scende a circa nove, e la forza sul manico raddoppia. La seconda riguarda la cassa: se il baricentro non sta al centro, perché i pezzi di ricambio sono ammucchiati da un lato, la forza sotto lo spigolo cambia. Sollevando il lato più pesante servirebbe più della metà del peso, sollevando quello più leggero meno.

## Domande di controllo {#controllo}

::: esercizio Il fulcro spostato [base]
Con il fulcro a 10 cm dalla punta e il manico lungo 90 cm, quale forza serve sul manico per sollevare lo stesso spigolo?
>>> soluzione
Il vantaggio meccanico vale $90/10 = 9$, e la forza vale circa {{f9|0}} N.
:::

::: esercizio La cassa sbilanciata [medio]
Se il baricentro della cassa si trovasse a un terzo della sua lunghezza dallo spigolo da sollevare, quale forza servirebbe sotto quello spigolo?
>>> soluzione
Con il polo sullo spigolo opposto, il braccio del peso è due terzi della lunghezza: $F_\text{punta} = \tfrac23 P$, circa {{f3|0}} N.
:::
