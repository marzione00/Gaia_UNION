---
id: m01
titolo: Le due fasi e il conto dei fotoni
sottotitolo: Reazioni luminose, fissazione del carbonio e rendimento quantico
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: fotosintesi; fase luminosa; fase oscura; fotone; energia del fotone; rendimento quantico; radiazione fotosinteticamente attiva
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §26.1-26.2; D. L. Nelson, M. M. Cox, Lehninger Principles of Biochemistry, 7ª ed., capitolo 20; Libro della galassia, capitolo «Fotosintesi e luce di altre stelle», sezione Le due fasi della fotosintesi
c-gr: g/9.81
c-albp: 100*albedo
---

Il laboratorio di {{colonia}} occupa il modulo collegato alla serra principale, e il quaderno della luce si apre con la reazione complessiva.

## Le due fasi {#fasi}

$$\mathrm{CO_2}+\mathrm{H_2O}+\text{luce}\longrightarrow\mathrm{CH_2O}+\mathrm{O_2}$$

| Fase | Localizzazione | Prodotti |
|---|---|---|
| reazioni luminose | membrane dei tilacoidi | ATP, NADPH, ossigeno |
| fissazione del carbonio | stroma del cloroplasto | zuccheri |

La prima riga produce le due valute che la seconda consuma, e la separazione fra le due fasi spiega perché la fissazione possa proseguire per qualche tempo al buio, finché le riserve di ATP e NADPH durano.

| Componente delle reazioni luminose | Funzione |
|---|---|
| fotosistema II | ossida l'acqua e libera ossigeno |
| catena di trasporto fra i due fotosistemi | pompa protoni |
| fotosistema I | riduce il NADP⁺ a NADPH |
| ATP sintasi | converte il gradiente in ATP |

La prima riga porta la reazione più difficile della biologia: estrarre elettroni dall'acqua richiede un potenziale che soltanto un complesso con quattro atomi di manganese riesce a generare.

| Bilancio per molecola di anidride carbonica fissata | Valore |
|---|---|
| ATP richiesti | 3 |
| NADPH richiesti | 2 |
| fotoni richiesti, minimo teorico | 8 |
| fotoni richiesti in pratica | da 9 a 12 |

La terza riga discende dalla necessità di far passare quattro elettroni attraverso due fotosistemi, e la quarta riflette le perdite misurate negli organismi reali.

::: figura libro-schemaz
{"w":560,"h":420,"items":[{"t":"line","p":[30,40.0,30,383.8],"c":"ax","w":1.4},{"t":"line","p":[30,96.2,36,96.2],"c":"ax","w":1},{"t":"text","p":[24,100.2],"s":"−1,0","c":"muted","size":10,"a":"end"},{"t":"line","p":[30,158.8,36,158.8],"c":"ax","w":1},{"t":"text","p":[24,162.8],"s":"−0,5","c":"muted","size":10,"a":"end"},{"t":"line","p":[30,221.2,36,221.2],"c":"ax","w":1},{"t":"text","p":[24,225.2],"s":"0","c":"muted","size":10,"a":"end"},{"t":"line","p":[30,283.8,36,283.8],"c":"ax","w":1},{"t":"text","p":[24,287.8],"s":"0,5","c":"muted","size":10,"a":"end"},{"t":"line","p":[30,346.2,36,346.2],"c":"ax","w":1},{"t":"text","p":[24,350.2],"s":"1,0","c":"muted","size":10,"a":"end"},{"t":"text","p":[30,24],"s":"potenziale, V","c":"ax","size":11,"a":"start"},{"t":"line","p":[60,323.8,130,371.2],"c":"force3","w":2},{"t":"arrow","p":[130,371.2,130,127.5],"c":"force","w":2.4,"head":9},{"t":"text","p":[138,258.8],"s":"luce","c":"force","size":11,"a":"start"},{"t":"poly","pts":[[130,127.5],[190,158.8],[250,221.2],[310,258.8],[370,277.5]],"c":"force3","w":2},{"t":"arrow","p":[370,277.5,370,58.7],"c":"force","w":2.4,"head":9},{"t":"text","p":[378,183.8],"s":"luce","c":"force","size":11,"a":"start"},{"t":"poly","pts":[[370,58.7],[430,167.5],[500,181.2]],"c":"force3","w":2},{"t":"circle","p":[60,323.8,4],"c":"force3"},{"t":"text","p":[60,341.8],"s":"H₂O","c":"ax","size":11},{"t":"circle","p":[130,371.2,4],"c":"force3"},{"t":"text","p":[130,389.2],"s":"P680","c":"ax","size":11},{"t":"circle","p":[130,127.5,4],"c":"force3"},{"t":"text","p":[130,117.5],"s":"P680*","c":"ax","size":11},{"t":"circle","p":[190,158.8,4],"c":"force3"},{"t":"circle","p":[250,221.2,4],"c":"force3"},{"t":"circle","p":[310,258.8,4],"c":"force3"},{"t":"circle","p":[370,277.5,4],"c":"force3"},{"t":"text","p":[370,295.5],"s":"P700","c":"ax","size":11},{"t":"circle","p":[370,58.7,4],"c":"force3"},{"t":"text","p":[370,48.7],"s":"P700*","c":"ax","size":11},{"t":"circle","p":[430,167.5,4],"c":"force3"},{"t":"circle","p":[500,181.2,4],"c":"force3"},{"t":"text","p":[500,171.2],"s":"NADP⁺","c":"ax","size":11},{"t":"text","p":[60,357.8],"s":"→ O₂","c":"force3","size":11},{"t":"text","p":[225,298.8],"s":"catena di trasporto","c":"muted","size":10},{"t":"text","p":[225,313.8],"s":"protoni pompati","c":"muted","size":10},{"t":"text","p":[160,411.2],"s":"fotosistema II","c":"force2","size":11},{"t":"text","p":[400,317.5],"s":"fotosistema I","c":"force2","size":11}]}
---
Schema Z della fotosintesi ossigenica. L'asse verticale è il potenziale di riduzione, più negativo in alto. Due fotoni, assorbiti dal fotosistema II e dal fotosistema I, sollevano ogni elettrone dall'acqua fino al livello necessario a ridurre il NADP$^+$; fra i due salti l'elettrone scende lungo una catena di trasporto che pompa protoni.
:::

## L'energia di un fotone {#fotone}

L'energia di un fotone dipende dalla lunghezza d'onda:

$$E=\frac{hc}{\lambda}$$

| Lunghezza d'onda | Energia del fotone | Energia per mole |
|---|---|---|
| 440 nanometri, blu | 4,52×10⁻¹⁹ joule | 272 kilojoule |
| 550 nanometri, verde | 3,61×10⁻¹⁹ | 218 |
| 680 nanometri, rosso | 2,92×10⁻¹⁹ | 176 |
| 700 nanometri, rosso lontano | 2,84×10⁻¹⁹ | 171 |

La prima riga eccede la terza di oltre il cinquanta per cento, e la differenza è la ragione per cui uno spettro spostato verso il blu porta più energia per fotone a parità di numero.

| Conseguenza per la fotosintesi | Contenuto |
|---|---|
| la fotosintesi conta i fotoni invece dell'energia | un fotone blu e uno rosso eccitano allo stesso modo |
| l'energia in eccesso del fotone blu | dissipata come calore |
| conseguenza sul rendimento | uno spettro blu rende meno per unità di energia |

La prima riga è il principio da cui discende tutto il resto: il pigmento che assorbe un fotone passa allo stato eccitato, e lo stato è lo stesso qualunque energia avesse il fotone.

## Il rendimento {#rendimento}

| Grandezza | Valore per la luce solare |
|---|---|
| energia dei fotoni utili, da 400 a 700 nanometri | 1 410 kilojoule per mole di fotoni assorbiti |
| energia conservata negli zuccheri | 478 kilojoule |
| rendimento quantico energetico | 0,34 |

La terza riga è il rapporto fra le prime due, e rappresenta il limite superiore del processo: le perdite successive, respirazione e fotorespirazione comprese, lo riducono molto.

| Perdita | Entità |
|---|---|
| fotoni fuori dall'intervallo utile | circa metà dell'energia solare |
| energia in eccesso dei fotoni assorbiti | 66 per cento di quella utile |
| respirazione della pianta | da un quinto a metà del fissato |
| rendimento complessivo di una coltura | dall'1 al 3 per cento |

L'ultima riga è il valore che conta per le serre, e il quaderno della luce lo riporta accanto al rendimento teorico perché la differenza fra i due è l'oggetto del lavoro agronomico.

## Lo spettro di questa stella {#spettro}

| Grandezza | Sole | {{stella}} |
|---|---|---|
| temperatura efficace | 5 772 kelvin | {{teff|0}} kelvin |
| massimo di emissione | 502 nanometri | 442 nanometri |
| frazione dell'energia fra 400 e 700 nanometri | 39 per cento | 42 per cento |
| frazione sotto 400 nanometri | 8 per cento | 17 per cento |

L'ultima riga porta la differenza principale: la stella emette più del doppio di ultravioletto a parità di energia totale, e questo determina gran parte delle scelte tecniche delle serre.

| Grandezza al suolo di {{pianeta}} | Valore |
|---|---|
| flusso in cima all'atmosfera | {{flux|2}} volte quello terrestre |
| albedo | {{albp|1}} per cento |
| flusso che raggiunge il suolo in giornata coperta | 1,8 volte quello terrestre |
| flusso in uno squarcio nelle nubi | fino a 2,3 volte |

La terza riga è la condizione abituale, e la quarta il valore che le serre devono poter sopportare senza danneggiare le colture.

Lindblad annota nel quaderno della luce che la fortuna della colonia sta nelle nubi: senza di esse il flusso al suolo supererebbe di sette volte quello terrestre, e nessuna pianta portata sopravvivrebbe a cielo aperto.

## La radiazione utile {#utile}

| Intervallo | Nome | Uso da parte delle piante |
|---|---|---|
| sotto 400 nanometri | ultravioletto | dannoso e inutilizzabile |
| da 400 a 700 nanometri | radiazione fotosinteticamente attiva | utilizzabile |
| da 700 a 800 nanometri | rosso lontano | utilizzabile in parte |
| oltre 800 nanometri | infrarosso | riscalda senza eccitare i pigmenti |

La seconda riga definisce l'intervallo su cui si misura la luce nelle serre, e il quaderno della luce annota che misurarla in watt invece che in micromoli di fotoni è l'errore più frequente di chi arriva dalla fisica.

| Unità | Che cosa misura | Uso |
|---|---|---|
| watt per metro quadrato | energia | bilanci termici |
| micromoli di fotoni per metro quadrato al secondo | numero di fotoni | fisiologia vegetale |
| lux | luce pesata per l'occhio umano | inadatta alle piante |

La terza riga è esplicitamente sconsigliata dal quaderno: la curva di sensibilità dell'occhio ha il massimo nel verde, dove le piante assorbono meno, quindi il lux sovrastima la luce utile.

| Grandezza | Valore terrestre a mezzogiorno | Valore al suolo di {{pianeta}} |
|---|---|---|
| radiazione fotosinteticamente attiva | 2 000 micromoli al metro quadrato al secondo | 3 400 |
| frazione nel blu, sotto 500 nanometri | 28 per cento | 39 per cento |

La seconda riga è la differenza che il programma misura, e la prima mostra che le serre ricevono quasi il doppio dei fotoni utili rispetto a una giornata terrestre limpida.

## Il conto dei fotoni nelle serre {#conto}

| Grandezza | Valore |
|---|---|
| superficie coltivata complessiva | 640 metri quadrati |
| fotoni utili ricevuti al giorno locale | 4,5×10²⁸ |
| anidride carbonica fissata, con 10 fotoni per molecola | 7,5 chilomoli |
| biomassa secca corrispondente | 226 chilogrammi al giorno locale |
| biomassa effettivamente raccolta | 18,6 chilogrammi al giorno locale |

Il rapporto fra le ultime due righe vale dodici, e il quaderno della luce lo attribuisce alle perdite elencate nella sezione precedente insieme alla saturazione luminosa trattata nel capitolo sulla curva di risposta.

| Causa della differenza | Contributo stimato |
|---|---|
| saturazione luminosa | fattore 4 |
| respirazione della pianta | fattore 1,6 |
| frazione non raccolta, radici e scarti | fattore 1,9 |

Il prodotto dei tre fattori vale dodici, e il quaderno riporta la scomposizione perché indica dove un intervento sarebbe efficace: la saturazione è il fattore maggiore e quello su cui gli schermi possono agire.

## Perché servono due fotosistemi {#due}

| Compito | Potenziale richiesto |
|---|---|
| estrarre elettroni dall'acqua | +0,82 volt |
| ridurre il NADP⁺ | −0,32 volt |
| salto complessivo | 1,14 volt |

La terza riga eccede l'energia di un singolo fotone rosso espressa in volt, pari a 1,8, soltanto in apparenza: le perdite nei trasferimenti rendono insufficiente un solo passaggio, e la cellula ne usa due in serie.

| Fotosistema | Da | A |
|---|---|---|
| II | acqua, +0,82 volt | plastochinone, 0,0 volt |
| I | plastocianina, +0,37 volt | ferredossina, −0,42 volt |

Le due righe compongono lo schema a zeta: ogni fotosistema solleva gli elettroni di circa un volt, e fra l'uno e l'altro essi ricadono lungo una catena che pompa protoni.

| Conseguenza | Contenuto |
|---|---|
| otto fotoni per molecola di anidride carbonica | quattro elettroni per due fotosistemi |
| produzione di ATP nella discesa intermedia | sì |
| produzione di ossigeno al fotosistema II | sì |

La seconda riga è il motivo per cui lo schema a zeta è conveniente: la ricaduta intermedia non è uno spreco, perché la sua energia viene raccolta nel gradiente protonico.

## La fissazione del carbonio {#fissazione}

| Passaggio del ciclo di Calvin | Contenuto |
|---|---|
| carbossilazione | l'anidride carbonica si lega a uno zucchero a cinque atomi |
| riduzione | due molecole a tre atomi vengono ridotte con NADPH |
| rigenerazione | il ricevitore a cinque atomi viene ricostruito con ATP |

La terza riga assorbe la maggior parte dell'ATP: per ogni anidride carbonica fissata la rigenerazione ne richiede due delle tre consumate dal ciclo.

| Enzima | Caratteristica |
|---|---|
| rubisco | catalizza la carbossilazione, lentissimo |
| numero di turnover | 3 molecole al secondo |
| abbondanza | fino a metà delle proteine solubili della foglia |
| difetto | accetta anche ossigeno, con la fotorespirazione |

L'ultima riga è il limite che le piante compensano con l'abbondanza dell'enzima e, in alcuni gruppi, con meccanismi di concentrazione dell'anidride carbonica, che il capitolo sulla curva di risposta riprende.

## Il bilancio dei due stadi {#bilancio}

| Grandezza | Fase luminosa | Fase oscura |
|---|---|---|
| ingresso | fotoni e acqua | anidride carbonica, adenosintrifosfato, potere riducente |
| uscita | diossigeno, adenosintrifosfato, potere riducente | triosi fosfati |
| sede | membrane dei tilacoidi | stroma del cloroplasto |
| dipendenza dalla luce | diretta | indiretta |
| scala dei tempi | picosecondi e nanosecondi | millisecondi e secondi |

L'ultima riga contiene uno scarto di nove ordini di grandezza, e questa separazione temporale è il motivo per cui l'apparato può accumulare prodotti della prima fase e consumarli nella seconda.

| Molecola di scambio | Prodotta per molecola di anidride carbonica fissata |
|---|---|
| adenosintrifosfato | 3 |
| potere riducente | 2 |
| fotoni richiesti | 8 |

L'ultima riga discende dalle due precedenti attraverso lo schema a zeta, e il quaderno della luce annota che il valore misurato nelle colture di {{colonia}} vale da 9 a 10, perché una parte dell'energia alimenta processi accessori.

## Domande {#esercizi}

::: esercizio Contare i fotoni [base]
Perché un fotone blu e uno rosso eccitano un pigmento allo stesso modo?
>>> soluzione
Perché l'assorbimento porta il pigmento a uno stato eccitato definito: l'energia in eccesso del fotone blu viene dissipata come calore, e lo stato raggiunto è lo stesso.
:::

::: esercizio Energia per mole [medio]
Calcola l'energia di una mole di fotoni a 440 nanometri.
>>> soluzione
$E=hc/\lambda=4{,}52\times10^{-19}$ joule per fotone; moltiplicando per il numero di Avogadro si ottengono 272 kilojoule per mole.
:::

::: esercizio Il rendimento e lo spettro [avanzato]
Perché uno spettro spostato verso il blu riduce il rendimento energetico?
>>> soluzione
Perché la fotosintesi conta i fotoni invece dell'energia: a parità di energia totale uno spettro blu contiene meno fotoni, perché ciascuno ne porta di più, e l'eccesso viene dissipato come calore. Con fotoni a 440 nanometri invece che a 680 la stessa energia fornisce il 65 per cento dei fotoni, quindi il carbonio fissato cala nella stessa proporzione.
:::
