---
id: m09
titolo: La legge di sopravvivenza
sottotitolo: Dalla dose decimale alla frazione che resta
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: dose decimale; dose annua; traversata; schermatura
fonti: registro della collezione di {{colonia}}, quaderno di calcolo; Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione Sopravvivere nello spazio
c-albp: 100*albedo
---

L'arco naturale a nord del cratere ospita la sala di calcolo del programma, e vi si tiene la sessione sulla legge di sopravvivenza.

## L'enunciato {#enunciato}

Con una dose annua $d$ costante e una dose decimale $D_{10}$, dopo un tempo $t$ la frazione di cellule sopravvissute vale

$$S=10^{-d\,t/D_{10}}.$$

Il numero di riduzioni di dieci volte è il rapporto fra la dose accumulata e la dose decimale, e il tempo che riduce di dieci volte i sopravvissuti vale $D_{10}/d$.

## I passi {#passi}

Il primo passo riguarda la definizione della dose decimale. La dose decimale è per definizione la dose che riduce la popolazione a un decimo, quindi dopo una dose pari a $D_{10}$ la frazione sopravvissuta vale un decimo, dopo $2D_{10}$ vale un centesimo, e dopo $nD_{10}$ vale dieci elevato a meno $n$.

Il secondo passo esprime la dose accumulata. Con una dose annua costante, dopo un tempo $t$ la dose accumulata vale il prodotto $d\,t$, e il numero di dosi decimali contenute in essa vale $n=d\,t/D_{10}$.

Il terzo passo combina i due risultati:

$$S=10^{-n}=10^{-d\,t/D_{10}}$$

che è l'enunciato.

Il quarto passo verifica la coerenza con la forma esponenziale naturale. Poiché dieci elevato a meno $n$ uguaglia l'esponenziale di meno $n$ moltiplicato per il logaritmo naturale di dieci, la legge si scrive anche come un decadimento esponenziale con costante di tempo pari a $D_{10}/(d\ln 10)$, cioè 0,434 volte il tempo che riduce di dieci volte.

## Che cosa la legge implica {#implica}

| Grandezza | Effetto sulla sopravvivenza |
|---|---|
| dose annua | compare a esponente, in proporzione |
| durata | compare a esponente, in proporzione |
| dose decimale | compare a esponente, al denominatore |
| popolazione iniziale | nessun effetto sulla frazione |

L'ultima riga merita attenzione: la frazione sopravvissuta è indipendente dalla popolazione iniziale, mentre il numero assoluto di sopravvissuti vi è proporzionale.

| Dose annua | Dose decimale | Tempo per una riduzione di dieci volte |
|---|---|---|
| 0,67 gray all'anno | 2 kilogray | circa 3 000 anni |
| 0,67 | 10 kilogray | circa 15 000 anni |
| un milligray all'anno | 2 kilogray | 2 milioni di anni |
| un milligray | 10 kilogray | 10 milioni di anni |

Le quattro righe coprono quattro ordini di grandezza, e mostrano che la schermatura pesa più della resistenza dell'organismo: un fattore seicentosettanta sulla dose annua supera il fattore cinque sulla dose decimale.

## Dove la legge si ferma {#limiti}

| Ipotesi | Realtà |
|---|---|
| dose annua costante | varia con la posizione e con l'attività stellare |
| danni proporzionali alla dose | cade per gli organismi con riparazione attiva |
| nessuna degradazione senza radiazione | idrolisi e ossidazione procedono comunque |
| popolazione omogenea | la resistenza varia fra le cellule |

La terza riga costituisce il limite meno quantificato, perché la degradazione chimica del materiale genetico su tempi di milioni di anni resta poco nota.

La seconda riga vale per le spore, prive di metabolismo attivo, e cade per gli organismi capaci di riparare i danni mentre li subiscono: la loro curva di sopravvivenza mostra una spalla iniziale, perché la riparazione compensa i danni fino a una soglia. La legge semplice si applica perciò meglio alle spore che a qualunque altro organismo, e questa è una delle ragioni per cui i requisiti di protezione planetaria si esprimono in spore.

## La verifica locale {#verifica}

| Prova | Dose accumulata | Riduzioni previste | Sopravvivenza prevista | Sopravvivenza misurata |
|---|---|---|---|---|
| rastrello esterno, alloggiamento cieco, 3 anni | 1,9 gray | 0,00095 | 99,8 per cento | 12 per cento |
| grotta a venti metri, 4 anni | 0,004 gray | 0,000002 | praticamente 100 | 94 |

Lo scarto fra previsione e misura nella prima riga è enorme, e la sua causa costituisce il risultato più istruttivo della prova.

La causa non è la radiazione, bensì le escursioni termiche e il vuoto, che agiscono sulla struttura delle spore indipendentemente dalla dose. La prova mostra quindi che la legge descrive un solo meccanismo di danno fra più, e che per esposizioni brevi la radiazione contribuisce poco: diventa dominante soltanto su tempi di migliaia o milioni di anni, dove gli altri meccanismi raggiungono il proprio asintoto.

## Il conto per i casi notevoli {#casi}

| Caso | Dose annua | Durata | Riduzioni | Sopravvivenza |
|---|---|---|---|---|
| volo locale verso i bacini | 0,67 gray all'anno | 4 settimane | 0,000025 | praticamente completa |
| rastrello esterno | 0,67 | 3 anni | 0,001 | 99,8 per cento |
| frammento con schermatura leggera | 0,67 | 1 milione di anni | 335 000 | nulla |
| frammento con schermatura di metri | 0,001 | 1 milione di anni | 0,5 | 32 per cento |
| frammento con schermatura di metri | 0,001 | 16 milioni di anni | 8 | una parte su cento milioni |

La quarta e la quinta riga descrivono lo stesso regime di schermatura su durate diverse, e mostrano che il tempo di dimezzamento pratico cade attorno al milione di anni.

Il confronto fra la terza e la quarta riga fornisce il risultato più importante della legge applicata alla litopanspermia. La differenza fra le due righe riguarda soltanto la schermatura, e produce un fattore seicentosettantamila sul numero di riduzioni: il trasferimento su scala di milioni di anni resta possibile soltanto per gli organismi alloggiati in profondità dentro il frammento, a metri dalla superficie. Questa conclusione vincola la dimensione minima dei frammenti utili al trasferimento, perché un frammento di pochi centimetri non offre metri di schermatura a nessuna sua parte.

| Dimensione del frammento | Schermatura massima disponibile | Dose annua al centro |
|---|---|---|
| 10 centimetri | 5 centimetri | 0,4 gray all'anno |
| un metro | 50 centimetri | 0,05 |
| tre metri | 1,5 metri | 0,004 |
| dieci metri | 5 metri | 0,001 |

L'ultima riga corrisponde al caso schermato della tavola precedente, e la prima mostra che i frammenti piccoli non offrono protezione utile su tempi lunghi, perché il trasferimento su milioni di anni richiede blocchi di metri, assai più rari di quelli piccoli.

Ingrid Vollan nota che il vincolo opera in senso opposto a quello dell'espulsione. L'espulsione favorisce i frammenti piccoli, che raggiungono più facilmente la velocità di fuga, mentre la sopravvivenza su tempi lunghi favorisce i blocchi grandi: la combinazione dei due vincoli definisce una finestra stretta, e stimarne l'ampiezza costituisce uno dei problemi aperti della litopanspermia.

## Domande {#esercizi}

::: esercizio La frazione e il numero [base]
Perché la popolazione iniziale non compare nella legge?
>>> soluzione
Perché la legge fornisce la frazione sopravvissuta, uguale per qualunque popolazione iniziale: il numero assoluto di sopravvissuti vi è invece proporzionale.
:::

::: esercizio Schermatura o resistenza [medio]
Che cosa pesa di più, una schermatura migliore o un organismo più resistente?
>>> soluzione
La schermatura: passare da 0,67 gray all'anno a un milligray riduce la dose di seicentosettanta volte, mentre passare da una dose decimale di due kilogray a dieci la riduce di cinque.
:::

::: esercizio Lo scarto della prova locale [avanzato]
Perché la sopravvivenza misurata sul rastrello è assai inferiore a quella prevista?
>>> soluzione
Perché la legge descrive il danno da radiazione e trascura gli altri meccanismi. In tre anni di esposizione l'alloggiamento cieco accumula circa 1,9 gray, cioè meno di un millesimo di dose decimale: la legge prevede una sopravvivenza del 99,8 per cento, e la misura dà il dodici. La differenza viene dalle escursioni termiche, che sul rastrello superano i cento gradi fra il giorno e la notte, e dal vuoto, che disidrata ulteriormente le spore e ne danneggia le strutture. La prova mostra perciò che su tempi brevi la radiazione contribuisce poco e altri meccanismi dominano, e che il contributo della radiazione diventa decisivo soltanto su tempi di migliaia o milioni di anni, quando gli altri meccanismi hanno già prodotto il loro effetto.
:::

## Fonti {#fonti}

Registro della collezione di {{colonia}}, quaderno di calcolo. Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione Sopravvivere nello spazio.
