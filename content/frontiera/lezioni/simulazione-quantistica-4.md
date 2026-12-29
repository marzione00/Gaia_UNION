---
unit: simulazione-quantistica-4
titolo: Simulatori analogici e digitali
sottotitolo: Imitare la natura con un'altra natura, oppure ricostruirla porta per porta, e chi controlla il risultato
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Verifica di una simulazione quantistica
Una macchina quantistica annuncia la magnetizzazione di cento spin dopo un certo tempo. Il conto esatto è fuori dalla portata di qualunque calcolatore: è proprio per questo che si è usata quella macchina. Come si fa a sapere se il numero è giusto? E chi garantisce che un calcolatore ordinario con un'idea migliore fallirebbe?
:::

Queste due domande accompagnano la simulazione quantistica da quando ha cominciato a funzionare. La storia degli ultimi anni mostra che la seconda è la più insidiosa.

## L'idea in parole {#idea}

::: idea Modello fisico e modello numerico
Per studiare come un porto resiste alle onde si può costruire un modellino in una vasca e agitare l'acqua: l'acqua vera fa il calcolo da sola, subito, ma sa fare soltanto onde. Oppure si può scrivere un programma che divide il mare in tanti cubetti e aggiorna ognuno a piccoli passi: serve molta potenza, e lo stesso programma domani simulerà un incendio.
:::

La vasca è il simulatore **analogico**: atomi disposti in modo che la loro energia somigli a quella del sistema da studiare. Il programma è il simulatore **digitale**: una macchina a porte che esegue la [formula di Trotter](unit:simulazione-quantistica-2).

L'analogia ha due limiti.

- Il modellino si confronta con il porto vero. Un simulatore quantistico studia spesso sistemi in cui quella misura è impossibile, e va controllato in altri modi.
- Un programma ordinario dà ogni volta lo stesso numero. Tutte e due le macchine quantistiche danno letture casuali, e la risposta è una [media con la sua incertezza](unit:programmazione-in-qiskit-e-q-3).

## L'esperimento guidato {#esperimento}

Nel laboratorio si confrontano due costi per una catena di spin: la memoria di chi scrive tutte le ampiezze, e le porte a due qubit di chi usa la formula del secondo ordine. La linea tratteggiata segna dieci petabyte, circa quanto hanno i calcolatori più grandi.

::: previsione Crescita di memoria e porte
Da quaranta a cinquanta spin la memoria cresce di $1024$ volte. E le porte?
( ) Anche loro di $1024$ volte.
( ) Di dieci volte.
(x) Di circa $1{,}4$ volte.
( ) Restano uguali.
>>> esito
I legami aumentano di un quarto, e servono un po' più passi per tenere fermo l'errore. Le porte crescono come $n^{3/2}$: $(50/40)^{3/2}\approx1{,}4$. È questa differenza, fra un raddoppio per spin e una potenza, la ragione di tutto il campo.
:::

::: laboratorio catene
{"vista":"costi","qubit":40,"tempo":10,"errore":0.01,"guasto":0.001,"scelte":[{"nome":"una macchina di oggi","qubit":40,"tempo":10,"errore":0.01,"guasto":0.001},{"nome":"qubit corretti","qubit":60,"tempo":10,"errore":0.01,"guasto":1e-08},{"nome":"tempo breve","qubit":50,"tempo":1,"errore":0.1,"guasto":0.001}]}
---
Trova il numero di spin a cui la memoria supera la linea. Con un errore di uno su mille per porta, quante esecuzioni finiscono senza guasti? Abbassa l'errore finché diventano più della metà: a che valore sei arrivato? Quali macchine ci riescono?
:::

La memoria diventa insufficiente attorno a cinquanta spin. Lì il circuito ha circa trecentomila porte, e serve un errore di pochi milionesimi. Le macchine attuali sbagliano una volta su mille: il vuoto fra i due numeri si riempie con la [correzione degli errori](unit:correzione-degli-errori-4), oppure accontentandosi di tempi brevi e di errori più grandi.

## Il formalismo {#formalismo}

::: definizione Simulatore analogico e simulatore digitale
Un **simulatore analogico** è un sistema quantistico la cui hamiltoniana si regola fino a somigliare a quella voluta: poi lo si lascia evolvere. Un **simulatore digitale** è un calcolatore quantistico che approssima $e^{-iHt}$ con una successione di porte.
:::

::: lettura Simulazione analogica e simulazione digitale
{"w":436,"h":194,"items":[{"t":"text","p":[104,24],"s":"analogico","size":16,"c":"force","parte":"a"},{"t":"text","p":[328,24],"s":"digitale","size":16,"c":"accent","parte":"d"},{"t":"line","p":[214,34,214,186],"c":"muted","w":1.2,"dash":"4 5"},{"t":"line","p":[47,58,73,58],"c":"force","w":2,"parte":"a"},{"t":"line","p":[38,67,38,89],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[38,58,8],"c":"force","parte":"a"},{"t":"line","p":[91,58,117,58],"c":"force","w":2,"parte":"a"},{"t":"line","p":[82,67,82,89],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[82,58,8],"c":"force","parte":"a"},{"t":"line","p":[135,58,161,58],"c":"force","w":2,"parte":"a"},{"t":"line","p":[126,67,126,89],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[126,58,8],"c":"force","parte":"a"},{"t":"line","p":[170,67,170,89],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[170,58,8],"c":"force","parte":"a"},{"t":"line","p":[47,98,73,98],"c":"force","w":2,"parte":"a"},{"t":"line","p":[38,107,38,129],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[38,98,8],"c":"force","parte":"a"},{"t":"line","p":[91,98,117,98],"c":"force","w":2,"parte":"a"},{"t":"line","p":[82,107,82,129],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[82,98,8],"c":"force","parte":"a"},{"t":"line","p":[135,98,161,98],"c":"force","w":2,"parte":"a"},{"t":"line","p":[126,107,126,129],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[126,98,8],"c":"force","parte":"a"},{"t":"line","p":[170,107,170,129],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[170,98,8],"c":"force","parte":"a"},{"t":"line","p":[47,138,73,138],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[38,138,8],"c":"force","parte":"a"},{"t":"line","p":[91,138,117,138],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[82,138,8],"c":"force","parte":"a"},{"t":"line","p":[135,138,161,138],"c":"force","w":2,"parte":"a"},{"t":"circle","p":[126,138,8],"c":"force","parte":"a"},{"t":"circle","p":[170,138,8],"c":"force","parte":"a"},{"t":"line","p":[240,58,420,58],"c":"muted","w":1.8},{"t":"line","p":[240,98,420,98],"c":"muted","w":1.8},{"t":"line","p":[240,138,420,138],"c":"muted","w":1.8},{"t":"line","p":[264,58,264,109],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[264,58,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[275.0,98.0],[274.8,100.1],[274.2,102.2],[273.1,104.1],[271.8,105.8],[270.1,107.1],[268.2,108.2],[266.1,108.8],[264.0,109.0],[261.9,108.8],[259.8,108.2],[257.9,107.1],[256.2,105.8],[254.9,104.1],[253.8,102.2],[253.2,100.1],[253.0,98.0],[253.2,95.9],[253.8,93.8],[254.9,91.9],[256.2,90.2],[257.9,88.9],[259.8,87.8],[261.9,87.2],[264.0,87.0],[266.1,87.2],[268.2,87.8],[270.1,88.9],[271.8,90.2],[273.1,91.9],[274.2,93.8],[274.8,95.9],[275.0,98.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[253,98,275,98],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[298,98,298,149],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[298,98,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[309.0,138.0],[308.8,140.1],[308.2,142.2],[307.1,144.1],[305.8,145.8],[304.1,147.1],[302.2,148.2],[300.1,148.8],[298.0,149.0],[295.9,148.8],[293.8,148.2],[291.9,147.1],[290.2,145.8],[288.9,144.1],[287.8,142.2],[287.2,140.1],[287.0,138.0],[287.2,135.9],[287.8,133.8],[288.9,131.9],[290.2,130.2],[291.9,128.9],[293.8,127.8],[295.9,127.2],[298.0,127.0],[300.1,127.2],[302.2,127.8],[304.1,128.9],[305.8,130.2],[307.1,131.9],[308.2,133.8],[308.8,135.9],[309.0,138.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[287,138,309,138],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[346,58,346,109],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[346,58,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[357.0,98.0],[356.8,100.1],[356.2,102.2],[355.1,104.1],[353.8,105.8],[352.1,107.1],[350.2,108.2],[348.1,108.8],[346.0,109.0],[343.9,108.8],[341.8,108.2],[339.9,107.1],[338.2,105.8],[336.9,104.1],[335.8,102.2],[335.2,100.1],[335.0,98.0],[335.2,95.9],[335.8,93.8],[336.9,91.9],[338.2,90.2],[339.9,88.9],[341.8,87.8],[343.9,87.2],[346.0,87.0],[348.1,87.2],[350.2,87.8],[352.1,88.9],[353.8,90.2],[355.1,91.9],[356.2,93.8],[356.8,95.9],[357.0,98.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[335,98,357,98],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[380,98,380,149],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[380,98,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[391.0,138.0],[390.8,140.1],[390.2,142.2],[389.1,144.1],[387.8,145.8],[386.1,147.1],[384.2,148.2],[382.1,148.8],[380.0,149.0],[377.9,148.8],[375.8,148.2],[373.9,147.1],[372.2,145.8],[370.9,144.1],[369.8,142.2],[369.2,140.1],[369.0,138.0],[369.2,135.9],[369.8,133.8],[370.9,131.9],[372.2,130.2],[373.9,128.9],[375.8,127.8],[377.9,127.2],[380.0,127.0],[382.1,127.2],[384.2,127.8],[386.1,128.9],[387.8,130.2],[389.1,131.9],[390.2,133.8],[390.8,135.9],[391.0,138.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[369,138,391,138],"c":"accent","w":2.2,"parte":"d"},{"t":"rect","p":[315,51,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"rect","p":[315,91,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"rect","p":[315,131,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"rect","p":[399,51,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"rect","p":[399,91,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"rect","p":[399,131,14,14],"c":"accent","r":6,"vuoto":true,"parte":"d"},{"t":"text","p":[104,180],"s":"il sistema imita","size":14,"c":"muted"},{"t":"text","p":[328,180],"s":"le porte ricostruiscono","size":14,"c":"muted"}]}
---
$$\parte{a}{H_{\text{atomi}}\approx H}\qquad\qquad\parte{d}{\textstyle\prod_j e^{-iH_j\delta}\approx e^{-iH\delta}}$$

[a] $H_{\text{atomi}}\approx H$ : si regola l'energia di un sistema vero finché somiglia a $H$, e il tempo scorre da solo
[d] $\textstyle\prod_j e^{-iH_j\delta}\approx e^{-iH\delta}$ : si approssima un tratto di tempo con un prodotto di porte, e lo si ripete
:::

| | analogico | digitale |
|---|---|---|
| che cosa si regola | distanze, laser, campi | una lista di porte |
| quali sistemi | quelli che gli somigliano | qualunque |
| errore di formula | nessuno | cala con i passi |
| correzione degli errori | nessun metodo generale | possibile |
| dimensioni raggiunte | centinaia o migliaia di atomi | circa cento qubit |

**Un esempio di analogico.** Atomi neutri eccitati in stati di Rydberg si respingono con un'energia $\tfrac{C_6}{R^6}$, come nella lezione sulle [piattaforme](unit:piattaforme-fisiche-3). Disposti su un quadrato e illuminati da un laser obbediscono a una formula quasi uguale a quella di Ising: la repulsione fa da legame, il laser da campo trasversale. Nel $2021$ un gruppo di Harvard ha studiato in questo modo $256$ atomi e ne ha tracciato le fasi.

::: legge Costo di una simulazione a confronto
Per una catena di Ising con $n$ spin, $J=h=1$, tempo $t$ ed errore $\varepsilon$: scrivere lo stato chiede $16\cdot2^n$ byte. La formula di Trotter del secondo ordine chiede al più circa $2\sqrt2\,\dfrac{(nt)^{3/2}}{\sqrt\varepsilon}$ CNOT, se $n$ è grande.
:::

**L'altra metà del confronto.** Scrivere tutte le ampiezze è il modo più ingenuo. Se gli spin sono poco intrecciati bastano molti meno numeri: le **reti di tensori** tengono soltanto l'[intreccio](unit:matrici-densita-e-canali-2) che c'è. In una catena l'intreccio cresce con il tempo, e il loro costo diventa esponenziale nel **tempo** invece che nel numero degli spin. I sistemi in cui una macchina quantistica può vincere sono quindi quelli che si intrecciano in fretta, a lungo, e meglio se in due dimensioni.

**Una frontiera che si sposta.** Ogni annuncio si confronta con il miglior metodo ordinario **conosciuto quel giorno**, e a volte un'idea nuova rovescia il confronto nel giro di settimane.

| anno | macchina | che cosa ha simulato | la risposta dei calcolatori ordinari |
|---|---|---|---|
| $2023$ | IBM, $127$ qubit | una rete di Ising | rifatto in due settimane, su un portatile |
| $2025$ | Google, $103$ qubit | echi in un sistema caotico | dichiarato $13\,000$ volte più veloce del miglior metodo noto |
| $2026$ | IBM e Q-CTRL, $120$ qubit | elettroni in fila, trenta passi | rifatto e superato in un mese, con reti di tensori |

**Come ci si fida.** Si parte da casi piccoli o risolti, come la catena di Pfeuty, e si controlla che la macchina li azzecchi. Si verificano le grandezze che devono restare costanti, per esempio l'energia. Si confrontano due macchine di tipo diverso. E si può tornare indietro: eseguire $e^{-iHt}$ e poi $e^{iHt}$ deve riportare allo stato di partenza.

::: approfondimento Cofattore FeMoco e fissazione dell'azoto
Alcuni batteri trasformano l'azoto dell'aria in ammoniaca a temperatura ambiente. L'industria ci riesce soltanto a centinaia di gradi, consumando fra l'uno e il due per cento dell'energia mondiale. Il segreto sta in un gruppetto di atomi di ferro e molibdeno, il **FeMoco**, i cui elettroni sono troppo intrecciati per i metodi ordinari. È diventato il banco di prova del settore, e le stime per calcolarne l'energia sono scese in fretta: nel $2021$ quattro milioni di qubit fisici e quattro giorni; nel $2026$ un gruppo di Google parla di $89\,000$ qubit superconduttori e meno di un mese. Altre stime, con qubit di nuovo tipo che nessuno ha ancora costruito in quel numero, scendono sotto i diecimila.
:::

## Le dimostrazioni {#dimostrazione}

**Il numero delle porte.** Nel secondo ordine l'errore è al più $\tfrac{t^3}{r^2}\bigl(\tfrac{16(n-1)}{12}+\tfrac{16(n-2)+8}{24}\bigr)$ con $J=h=1$. Per $n$ grande la parentesi vale circa $\tfrac{16n}{12}+\tfrac{16n}{24}=2n$. Imponendo $\tfrac{2nt^3}{r^2}=\varepsilon$ si ha $r=\sqrt{2n}\,\tfrac{t^{3/2}}{\sqrt\varepsilon}$. I CNOT sono $2(n-1)r\approx2n\sqrt{2n}\,\tfrac{t^{3/2}}{\sqrt\varepsilon}=2\sqrt2\,\tfrac{(nt)^{3/2}}{\sqrt\varepsilon}$. $\square$

**L'energia si conserva.** Nell'evoluzione esatta $\ket{\psi(t)}=e^{-iHt}\ket{\psi(0)}$, e $H$ si scambia con $e^{-iHt}$, che è una serie di sue potenze. Quindi $\bra{\psi(t)}H\ket{\psi(t)}=\bra{\psi(0)}e^{iHt}He^{-iHt}\ket{\psi(0)}=\bra{\psi(0)}H\ket{\psi(0)}$. Se una macchina mostra un'energia media che cambia, sta sbagliando: per il rumore, o per passi troppo lunghi. $\square$

**Poco intreccio, pochi numeri.** Si tagli la catena in due metà. Per la [decomposizione di Schmidt](unit:spazi-complessi-e-prodotto-tensoriale-3) lo stato è una somma di $\chi$ prodotti. Se $\chi$ resta piccolo a ogni taglio, bastano circa $2n\chi^2$ numeri al posto di $2^n$: ogni spin porta una tabella con $\chi$ righe, $\chi$ colonne e due strati. Con $n=100$ e $\chi=100$ sono due milioni. Per uno stato molto intrecciato però $\chi$ arriva a $2^{n/2}$, e il vantaggio sparisce. $\square$

## Esempi svolti {#esempi}

::: esempio Interazione di Rydberg e distanza
Per due atomi di rubidio $C_6\approx862\,690$ MHz·µm⁶. Quanto vale il legame a $8$ e a $10$ micrometri? A quale distanza si dimezza rispetto a $8$?

**I valori.** $\tfrac{862\,690}{8^6}\approx3{,}29$ MHz e $\tfrac{862\,690}{10^6}\approx0{,}86$ MHz.

**La metà.** $R^6$ deve raddoppiare: $R=8\cdot2^{1/6}\approx8{,}98$ µm. Spostare un atomo di un micrometro cambia la fisica che si simula.
:::

::: esempio Errore per porta richiesto
Cinquanta spin, $t=10$, $\varepsilon=0{,}01$: il circuito ha circa $306\,000$ CNOT. Quale errore per porta lascia intatta metà delle esecuzioni?

**Il conto.** $(1-p)^{306\,000}=\tfrac12$ dà $p\approx\tfrac{\ln2}{306\,000}\approx2{,}3\cdot10^{-6}$.

**La lettura.** Quattrocento volte meglio di una macchina da uno su mille. Con $p=10^{-3}$ la probabilità di un'esecuzione intatta ha più di cento zeri dopo la virgola.
:::

::: esempio Cono di influenza di una misura locale
Si vuole soltanto $\langle Z_{25}\rangle$ dopo tre passi del primo ordine, in una catena di cinquanta spin. Quanti CNOT possono rovinarla?

**Il cono.** Tornando indietro dalla misura, ogni passo allarga la zona che conta di al più due spin per lato: i legami del secondo turno ne aggiungono uno, quelli del primo un altro. Dopo tre passi la zona arriva a sei spin per lato.

**Il conto.** Tredici spin, al più dodici legami per passo: $3\cdot12\cdot2=72$ CNOT, contro i $294$ dell'intero circuito. Gli errori lontani non arrivano in tempo.
:::

```python Confronto fra memoria e numero di porte
from math import ceil, exp, log1p, sqrt

def porte(n, t, eps):
    passi = ceil(sqrt(t**3 * (16 * (n - 1) / 12 + (16 * (n - 2) + 8) / 24) / eps))
    return 2 * (n - 1) * passi

def leggibile(b):
    for u in ("B", "kB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"):
        if b < 1000:
            return f"{b:5.1f} {u}"
        b /= 1000
    return f"{b:.0e} YB"

t, eps = 10, 0.01
print("spin   memoria      CNOT   senza guasti con errore per porta")
print("                              1e-3     1e-6     1e-10")
for n in (20, 30, 40, 50, 60, 100):
    g = porte(n, t, eps)
    quote = " ".join(f"{100 * exp(g * log1p(-p)):7.2f}%" for p in (1e-3, 1e-6, 1e-10))
    print(f"{n:4}  {leggibile(16 * 2**n):>9}  {g:7}  {quote}")
>>> uscita
spin   memoria      CNOT   senza guasti con errore per porta
                              1e-3     1e-6     1e-10
  20    16.8 MB    73758     0.00%   92.89%  100.00%
  30    17.2 GB   139316     0.00%   87.00%  100.00%
  40    17.6 TB   217386     0.00%   80.46%  100.00%
  50    18.0 PB   306348     0.00%   73.61%  100.00%
  60    18.4 EB   404858     0.00%   66.71%  100.00%
 100   2e+04 YB   880308     0.00%   41.47%   99.99%
```

Oltre i cinquanta spin le ampiezze escono da ogni memoria. Con un errore di un milionesimo il circuito finisce intatto due volte su tre, con uno su dieci miliardi quasi sempre.

## Gli errori tipici {#errori}

::: errore Forza bruta e metodi ordinari migliori
Che uno stato abbia $2^{127}$ ampiezze dice soltanto che scriverle tutte è impossibile. Un metodo che sfrutta la struttura del problema può arrivare allo stesso numero, e più di una volta è successo.
:::

::: errore Errori di un simulatore analogico
È privo dell'errore di formula e ne ha altri: distanze imperfette, termini in più nell'energia, atomi persi. Nessun codice li corregge.
:::

::: errore Costo della preparazione dello stato
Far evolvere uno stato semplice è facile. Preparare lo stato fondamentale di una molecola può essere difficile anche per una macchina quantistica: nel caso peggiore è un problema [più duro di NP](unit:spazio-casualita-e-bqp-4).
:::

## Esercizi {#esercizi}

::: esercizio Massimo numero di spin memorizzabili [base]
Un calcolatore ha $5$ petabyte di memoria. Qual è il massimo numero di spin di cui può scrivere lo stato, con $16$ byte per ampiezza?
>>> soluzione
**Le ampiezze.** $\tfrac{5\cdot10^{15}}{16}\approx3{,}1\cdot10^{14}$.
---
**Gli spin.** $\log_2(3{,}1\cdot10^{14})\approx48{,}2$: quarantotto. Con otto byte per ampiezza, meno precisi, se ne guadagna uno solo.
:::

::: esercizio Scelta del simulatore [base]
Quale simulatore sceglieresti per: (a) le fasi di una griglia di $200$ magneti con legami uguali; (b) l'energia di una molecola con precisione chimica; (c) un sistema con legami diversi per ogni coppia, scelti da te?
>>> soluzione
**(a)** Analogico: gli atomi di Rydberg hanno quella forma, e le centinaia sono alla loro portata.
---
**(b)** Digitale: serve una precisione che soltanto la correzione degli errori può garantire.
---
**(c)** Digitale: ogni legame è un angolo da scegliere. In un sistema analogico le distanze legano fra loro i valori.
:::

::: esercizio Legge di scala del costo [medio]
Di quanto crescono i CNOT della formula del secondo ordine se raddoppiano sia gli spin sia il tempo? E se in più si vuole un errore quattro volte più piccolo?
>>> soluzione
**Spin e tempo.** $(2\cdot2)^{3/2}=8$ volte.
---
**L'errore.** $\tfrac1{\sqrt{1/4}}=2$: in tutto sedici volte. La memoria di chi scrive lo stato, da trenta a sessanta spin, cresce di un miliardo.
:::

::: esercizio Parametri di una rete di tensori [medio]
Uno stato di $n=60$ spin ha a ogni taglio $\chi\le64$. Quanti numeri bastano, con la stima $2n\chi^2$? Quanti ne servirebbero scrivendo tutto? E se il tempo raddoppiasse $\chi$ a ogni unità, dopo dieci unità?
>>> soluzione
**Adesso.** $2\cdot60\cdot4096=491\,520$, contro $2^{60}\approx1{,}15\cdot10^{18}$.
---
**Dopo dieci unità.** $\chi=64\cdot1024=65\,536$, e i numeri diventano $2\cdot60\cdot2^{32}\approx5{,}2\cdot10^{11}$: un milione di volte di più. Il muro si è spostato dal numero degli spin alla durata.
:::

::: esercizio Limiti della prova di inversione [avanzato]
Una macchina esegue $V\approx e^{-iHt}$ e poi $V^\dagger$, e legge $\ket{0\dots0}$ con probabilità $q$. Mostra che $q=1$ non garantisce che $V$ sia l'evoluzione giusta. Quale prova aggiungeresti?
>>> soluzione
**Il difetto.** $V^\dagger V=I$ per qualunque $V$ unitaria: anche con angoli sbagliati, o con passi troppo lunghi, l'andata e ritorno riesce. La prova misura il rumore, che non torna indietro, e ignora gli errori sistematici.
---
**Il rimedio.** Confrontare con un caso risolto: gli stessi circuiti con $h=0$, o con pochi spin, o la catena di Pfeuty. Oppure controllare che l'energia media resti costante: un $V$ sbagliato di solito la cambia. $\square$
:::

## Hai capito? {#domande}

::: domanda Portata di una dichiarazione di vantaggio
Un gruppo simula $120$ qubit e dichiara di essere tremila volte più veloce del miglior calcolo ordinario. Che cosa sappiamo con certezza?
(x) Che ha superato i metodi provati fino a quel giorno. | Un metodo nuovo può cambiare il confronto.
( ) Che nessun calcolatore ordinario potrà mai farlo. | Servirebbe una dimostrazione, e nessuno l'ha.
( ) Che il risultato è corretto. | Va controllato a parte, per esempio su casi risolti.
:::

::: domanda Condizioni sfavorevoli alle reti di tensori
In quale caso una rete di tensori ha più difficoltà?
( ) Mille spin in fila, tutti separati. | Senza intreccio bastano due numeri per spin.
( ) Lo stato fondamentale di una catena con un salto grande. | L'intreccio resta piccolo: è il loro terreno migliore.
(x) Una griglia che evolve a lungo dopo un cambio improvviso. | L'intreccio cresce con il tempo, e ogni taglio attraversa molti legami.
:::

::: domanda Proprietà della simulazione digitale
Quale proprietà ha un simulatore digitale e manca a quello analogico?
( ) Lavora con più qubit. | Oggi è il contrario: gli analogici arrivano a centinaia o migliaia di atomi.
(x) Si possono correggere i suoi errori e scegliere qualunque hamiltoniana. | Porte e codici lavorano insieme; un sistema che evolve da solo non si può interrompere per controllarlo.
( ) Non ha errore di formula. | È l'analogico a non averne.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'analogico imita un sistema con un altro; il digitale lo ricostruisce con porte, e si può correggere.
- Scrivere le ampiezze costa $2^n$; la formula di Trotter costa una potenza di $n$ e di $t$.
- I metodi ordinari migliori sfruttano il poco intreccio: il confronto vero è con loro.
- Un risultato si controlla con casi risolti, quantità conservate e macchine diverse.
:::

**Prima di questa lezione**: [Circuiti per l'evoluzione temporale](unit:simulazione-quantistica-3); [Ioni intrappolati e atomi neutri](unit:piattaforme-fisiche-3); [Metriche di prestazione](unit:piattaforme-fisiche-4).

**Dopo questa lezione**: [Principio variazionale e VQE](unit:metodi-variazionali-vqe-e-qaoa-1).

**Per approfondire**: S. Ebadi e altri, «Quantum phases of matter on a 256-atom programmable quantum simulator», *Nature*, 2021; Y. Kim e altri, «Evidence for the utility of quantum computing before fault tolerance», *Nature*, 2023; T. Begušić, J. Gray, G. K.-L. Chan, «Fast and converged classical simulations of evidence for the utility of quantum computing before fault tolerance», *Science Advances*, 2024; Google Quantum AI, «Observation of constructive interference at the edge of quantum ergodicity», *Nature*, 2025; J. Lee e altri, «Even more efficient quantum computations of chemistry through tensor hypercontraction», *PRX Quantum*, 2021.
