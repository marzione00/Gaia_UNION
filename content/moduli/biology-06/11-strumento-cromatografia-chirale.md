---
id: m11
titolo: La colonna che separa le due mani
sottotitolo: Cromatografia su fase stazionaria chirale e spettrometria di massa
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: eccesso enantiomerico; isovalina; proprietà degli enantiomeri; racemizzazione
fonti: D. C. Harris, Quantitative Chemical Analysis, 10ª ed., cap. 24; D. P. Glavin, J. P. Dworkin, PNAS 106, 5487 (2009); Libro della galassia, capitolo «Chiralità e omochiralità», sezione L'eccesso enantiomerico
c-gr: g/9.81
---

L'avamposto a est di {{colonia}} ospita il laboratorio analitico, costruito lontano dall'abitato perché le analisi di tracce richiedono aria filtrata e nessun traffico.

Lo strumento centrale è una colonna cromatografica lunga trenta metri, avvolta in una spirale di venti centimetri di diametro, che separa due molecole identiche in tutto salvo la mano.

## Il principio {#principio}

Due enantiomeri hanno le stesse proprietà fisiche, quindi nessuna colonna ordinaria li separa.

La separazione richiede che la fase stazionaria sia a sua volta chirale: allora i due enantiomeri formano con essa due complessi diastereoisomerici, che hanno energie diverse e quindi tempi di permanenza diversi.

La differenza di energia è piccola, dell'ordine di qualche decimo di chilojoule per mole, e si traduce in una differenza di tempo di ritenzione di qualche per cento.

Il fattore di separazione vale

$$\alpha_s = \frac{t_2 - t_m}{t_1 - t_m} = \exp\left(\frac{\Delta\Delta G}{RT}\right) ,$$

dove $t_m$ è il tempo morto della colonna.

Con $\Delta\Delta G = 0{,}50$ kilojoule per mole a 400 kelvin:

$$\alpha_s = \exp\left(\frac{500}{8{,}314 \times 400}\right) = \exp(0{,}150) = 1{,}162 .$$

Un fattore di 1,16 è sufficiente, purché la colonna sia abbastanza efficiente.

## La fase stazionaria {#fase}

Le fasi chirali usate per gli amminoacidi appartengono a tre famiglie.

| Famiglia | Meccanismo | Adatta a |
|---|---|---|
| derivati di amminoacidi legati a polisilossano | legami idrogeno multipli | amminoacidi derivatizzati |
| ciclodestrine modificate | inclusione nella cavità | molecole piccole e rigide |
| eteri corona chirali | coordinazione del gruppo amminico | amminoacidi liberi |

Il laboratorio usa la prima famiglia, perché è la più robusta e tollera le alte temperature necessarie per i composti derivatizzati.

La fase è un polimero con residui di un amminoacido di una sola forma, e questa è la fonte dell'asimmetria.

## Perché serve la derivatizzazione {#derivati}

Gli amminoacidi hanno un gruppo acido e uno basico, quindi in condizioni ordinarie esistono come ioni doppi, poco volatili.

Un gascromatografo richiede che le molecole passino in fase gassosa senza decomporsi, quindi serve una trasformazione preliminare.

La derivatizzazione standard copre entrambi i gruppi: il carbossilico diventa un estere, l'amminico un'ammide.

| Passaggio | Reagente | Gruppo modificato |
|---|---|---|
| esterificazione | isopropanolo con acido | carbossilico |
| acilazione | anidride trifluoroacetica | amminico |

Il punto delicato è che i reagenti devono essere achirali: un reagente chirale trasformerebbe i due enantiomeri in due diastereoisomeri con rese diverse, falsando il rapporto misurato.

Il laboratorio verifica ogni lotto di reagenti su un racemo certificato prima di usarlo sui campioni.

## Il rivelatore {#rivelatore}

All'uscita della colonna lo spettrometro di massa identifica e quantifica.

La molecola viene frammentata, e i frammenti si separano per rapporto fra massa e carica. Per l'isovalina derivatizzata il frammento diagnostico ha massa 168.

La quantificazione usa il monitoraggio di ioni selezionati, cioè la registrazione del solo frammento di interesse invece dello spettro completo, che migliora il rapporto fra segnale e rumore di un fattore cento.

| Modalità | Limite di rivelazione per l'isovalina |
|---|---|
| spettro completo | 50 picogrammi |
| ioni selezionati | 0,5 picogrammi |

Mezzo picogrammo corrisponde a circa $2{,}5\times10^{9}$ molecole, e questa sensibilità è ciò che rende possibile lavorare sui microgrammi di estratto che un campione di ghiaccio fornisce.

## Come si legge il risultato {#lettura}

Il cromatogramma mostra due picchi, e l'eccesso si calcola dalle aree.

Per un campione di ghiaccio di piana esposta, le aree misurate sono state 48 720 e 46 180 unità arbitrarie.

$$ee = \frac{48\,720 - 46\,180}{48\,720 + 46\,180} = \frac{2\,540}{94\,900} = 0{,}0268 = 2{,}68 \ \% .$$

L'incertezza viene dall'integrazione dei picchi, ed è dell'ordine dello 0,3 per cento assoluto quando i due picchi sono ben risolti.

La risoluzione fra i picchi si misura con

$$R = \frac{2(t_2 - t_1)}{w_1 + w_2} ,$$

dove $w$ sono le larghezze alla base. Con tempi di 18,42 e 18,91 minuti e larghezze di 0,22 e 0,24 minuti:

$$R = \frac{2 \times 0{,}49}{0{,}46} = 2{,}13 .$$

Una risoluzione superiore a 1,5 garantisce picchi separati alla base, quindi 2,13 è comoda.

## Le cause di errore {#errori}

Il laboratorio tiene un elenco, ricavato da sette anni di lavoro.

**La colonna invecchia.** La fase stazionaria si degrada, i picchi si allargano e la risoluzione cala. Sotto 1,5 la colonna va sostituita.

**I reagenti variano.** Un lotto contaminato da tracce chirali introduce un eccesso apparente.

**La coeluizione.** Un composto diverso che esce allo stesso tempo di uno dei due picchi ne gonfia l'area. Si riconosce confrontando lo spettro di massa del picco con quello dello standard.

**L'integrazione.** Picchi asimmetrici danno aree dipendenti dai criteri di integrazione, e questo è l'errore più insidioso perché resta invisibile.

**La racemizzazione nella derivatizzazione.** L'esterificazione avviene a caldo in ambiente acido, condizioni che possono racemizzare gli amminoacidi ordinari. Per l'isovalina il problema non si pone, e questa è una ragione in più per preferirla.

## Domande {#esercizi}

::: esercizio Il fattore di separazione [base]
Calcolare il fattore di separazione per una differenza di energia di 0,30 kilojoule per mole a 400 kelvin.
>>> soluzione
$\alpha_s = \exp(300/(8{,}314 \times 400)) = \exp(0{,}0902) = 1{,}094$.
:::

::: esercizio La risoluzione al limite [medio]
Una colonna invecchiata dà tempi di 18,40 e 18,88 minuti con larghezze di 0,34 e 0,38 minuti. La colonna è ancora utilizzabile?
>>> soluzione
$R = 2 \times 0{,}48/(0{,}34+0{,}38) = 0{,}96/0{,}72 = 1{,}33$. Il valore è sotto 1,5, quindi i picchi non sono separati alla base e le aree dipendono dall'integrazione. La colonna va sostituita.
:::

::: esercizio Il reagente chirale [avanzato]
Spiegare perché un reagente di derivatizzazione contaminato con tracce di una sostanza chirale produce un eccesso apparente, e stimare quanto una contaminazione dell'uno per cento possa falsare il risultato.
>>> soluzione
Un reagente chirale reagisce con i due enantiomeri a velocità diverse, perché gli stati di transizione sono diastereoisomerici invece che speculari. Se la resa differisce fra le due forme, il rapporto delle aree dopo la derivatizzazione non è più il rapporto nel campione.
:::
