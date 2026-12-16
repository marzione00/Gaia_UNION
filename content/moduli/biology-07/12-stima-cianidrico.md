---
id: m12
titolo: Quanto acido cianidrico produce un pianeta
sottotitolo: Stima del bilancio fra fulmini, radiazione e idrolisi
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: acido cianidrico; atmosfera neutra; valore stazionario; decomposizione del primo ordine
fonti: A. M. Shaw, Astrochemistry, §8.2; R. Stribling, S. L. Miller, Origins of Life and Evolution of Biospheres 17, 261 (1987); Libro della galassia, capitolo «Miller-Urey e la sintesi prebiotica», sezioni Quale atmosfera e Produrre è metà del lavoro: accumulo e decomposizione
c-gr: g/9.81
c-co2p: 100*co2
---

Il frammento di meteorite ferroso posato accanto alla pista nord di {{colonia}} serve a Vittorio Salas come punto di partenza per una stima che occupa un'ora di lezione.

La domanda è quanto acido cianidrico un pianeta produca, e quanto se ne accumuli.

## Perché proprio l'acido cianidrico {#perche}

L'acido cianidrico è il reagente centrale della chimica prebiotica.

| Prodotto | Ruolo dell'acido cianidrico |
|---|---|
| amminoacidi | reagente della sintesi di Strecker |
| adenina e guanina | oligomerizzazione diretta |
| citosina e uracile | via il cianoacetilene |
| nucleotidi | reagente della rete cianosolfidica |
| lipidi | precursori nella stessa rete |

Tutte le righe dipendono dalla stessa molecola, quindi stimare la sua disponibilità è stimare il budget dell'intera chimica.

## La produzione dai fulmini {#fulmini}

Un fulmine scalda il canale a temperature di decine di migliaia di kelvin, e il raffreddamento rapido congela una composizione di equilibrio ad alta temperatura, ricca di specie reattive.

La resa dipende dalla composizione dell'atmosfera.

| Atmosfera | Molecole di HCN per joule |
|---|---|
| metano e azoto | 10¹⁶ |
| monossido di carbonio e azoto | 10¹⁵ |
| diossido di carbonio e azoto | 10¹³ |

L'energia dissipata dai fulmini su {{pianeta}} si stima dalla frequenza misurata, quattro scariche per chilometro quadrato all'anno, e dall'energia media per scarica, un gigajoule.

$$E = 4 \times 10^{9} \times 4\pi R^2 = 4\times10^{9} \times 4\pi (6{,}00\times10^{6})^2 = 1{,}81\times10^{24} \ \text{J/anno} ,$$

usando il raggio del pianeta, {{R|0}} chilometri.

Con l'atmosfera locale, al {{co2p|1}} per cento di anidride carbonica, la resa è quella dell'ultima riga, quindi

$$N = 1{,}81\times10^{24} \times 10^{13} = 1{,}81\times10^{37} \ \text{molecole/anno} ,$$

cioè

$$n = \frac{1{,}81\times10^{37}}{6{,}022\times10^{23}} = 3{,}0\times10^{13} \ \text{mol/anno} .$$

## La produzione dalla radiazione {#radiazione}

Una stella bianca emette nell'ultravioletto molto più del Sole, e la fotochimica dell'alta atmosfera produce acido cianidrico a partire da azoto e composti del carbonio.

Il flusso ultravioletto sotto i duecento nanometri, misurato dall'osservatorio, vale 0,34 watt per metro quadrato, contro gli 0,0045 che la Terra riceve dal Sole.

L'efficienza di conversione in acido cianidrico, stimata dai modelli fotochimici per un'atmosfera di questo tipo, vale circa $2\times10^{-4}$ molecole per fotone assorbito.

Con un'energia media per fotone di $1{,}2\times10^{-18}$ joule, il flusso di fotoni vale

$$\Phi = \frac{0{,}34}{1{,}2\times10^{-18}} = 2{,}8\times10^{17} \ \text{fotoni/(m}^2 \cdot \text{s)} ,$$

e su tutta la superficie illuminata, cioè metà del pianeta,

$$N = 2{,}8\times10^{17} \times 2\pi R^2 \times 2\times10^{-4} \times 3{,}16\times10^{7} = 4{,}0\times10^{35} \ \text{molecole/anno} .$$

Il risultato, $6{,}6\times10^{11}$ moli all'anno, è circa quarantacinque volte minore del contributo dei fulmini.

La conclusione è che su questo pianeta i fulmini dominano, e il modulo sottolinea che la conclusione dipende dalla resa assunta per la fotochimica, che è il numero meno sicuro della stima.

## Quanto se ne accumula {#accumulo}

La produzione totale vale circa $3{,}0\times10^{13}$ moli all'anno.

L'acido cianidrico si idrolizza in acqua con tempo di dimezzamento di circa due anni a dieci gradi, quindi

$$k = \frac{\ln 2}{2} = 0{,}347 \ \text{anni}^{-1} .$$

Il volume d'acqua disponibile su {{pianeta}} è il punto critico della stima, perché il pianeta ha ghiaccio abbondante e acqua liquida soltanto stagionale.

| Serbatoio | Volume (km³) | Volume (L) |
|---|---|---|
| ghiaccio permanente | 2,1×10⁷ | 2,1×10¹⁹ |
| acqua liquida, massimo stagionale | 3,4×10⁴ | 3,4×10¹⁶ |
| pozze della piana dei solfuri | 12 | 1,2×10¹³ |

Usando il massimo stagionale:

$$c_\infty = \frac{P}{k} = \frac{3{,}0\times10^{13}/3{,}4\times10^{16}}{0{,}347} = 2{,}5\times10^{-3} \ \text{mol/L} ,$$

cioè due millimoli e mezzo per litro.

Il valore è sorprendentemente alto, e il modulo ne discute il motivo nella sezione seguente.

## Perché il numero è alto {#alto}

Il confronto con la Terra primitiva chiarisce il risultato.

| Grandezza | Terra primitiva | {{pianeta}} |
|---|---|---|
| produzione di HCN (mol/anno) | 10¹¹ circa | 3,0×10¹³ |
| volume d'acqua liquida (L) | 1,4×10²¹ | 3,4×10¹⁶ |
| concentrazione stazionaria (mol/L) | 2×10⁻¹⁰ | 2,5×10⁻³ |

La differenza di tredici ordini di grandezza viene quasi tutta dal denominatore: questo pianeta produce trecento volte più acido cianidrico e ha quarantamila volte meno acqua liquida.

La morale della stima, che Salas ripete ogni anno, è che per la chimica prebiotica avere poca acqua è un vantaggio.

Un pianeta con oceani globali diluisce tutto; un pianeta con pozze stagionali concentra.

Questa è anche la ragione per cui la chimica prebiotica terrestre ha abbandonato l'oceano a favore delle pozze, e per cui {{colonia}} studia la questione dove le pozze sono l'unica acqua liquida disponibile.

## Domande {#esercizi}

::: esercizio La resa secondo l'atmosfera [base]
Quante volte più acido cianidrico produce un fulmine in atmosfera di metano rispetto a una di diossido di carbonio?
>>> soluzione
Mille volte, dal rapporto fra 10¹⁶ e 10¹³ molecole per joule.
:::

::: esercizio Il peso dei due contributi [medio]
Se la resa fotochimica fosse cento volte maggiore di quella assunta, quale dei due contributi dominerebbe?
>>> soluzione
Il contributo fotochimico passerebbe a $6{,}6\times10^{13}$ moli all'anno, cioè più del doppio dei $3{,}0\times10^{13}$ dei fulmini, che perderebbero il primato.
:::

::: esercizio Il ruolo del volume [avanzato]
La stima dipende criticamente dal volume d'acqua liquida. Discutere come cambierebbe il risultato considerando le sole pozze, e quali cautele richiede quel calcolo.
>>> soluzione
Usando il volume delle pozze, $1{,}2\times10^{13}$ litri, e attribuendo loro tutta la produzione si otterrebbe una concentrazione stazionaria di sette moli per litro, cioè un valore privo di senso fisico perché oltre la solubilità.
:::
