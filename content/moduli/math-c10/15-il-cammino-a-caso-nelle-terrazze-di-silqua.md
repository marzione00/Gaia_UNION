---
id: m15
titolo: Il cammino a caso nelle terrazze di Silqua
sottotitolo: Una molecola di anidride carbonica sciolta nell'acqua di una vasca di travertino si muove a passi casuali; il triangolo di Tartaglia conta i percorsi, la distribuzione binomiale dà la posizione dopo n passi, la distanza tipica cresce come la radice di n, e la diffusione spiega perché il calcare si deposita sui bordi dove l'acqua corre
tipo: ponte
livello: applica
minuti: 35
luogo: raro:travertino
concetti: distribuzione binomiale; binomio e triangolo di Tartaglia; combinazioni; varianza e deviazione standard; frequenza relativa e legge dei grandi numeri
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Ordine e ripetizione», con il sottoparagrafo «Il binomio ritrovato attraverso il conteggio», «Prove ripetute e modello binomiale» e «Probabilità teorica e frequenza osservata»; per il coefficiente di diffusione dell'anidride carbonica in acqua, le tabelle di chimica fisica, circa 1,9·10⁻⁹ m²/s a 25 °C e un po' meno a 20 °C; Karl Pearson, The problem of the random walk, Nature, 1905
---
## Le vasche e il gas {#vasche}

Le Terrazze di Silqua sono nove vasche di travertino scese una dall'altra lungo il pendio, a qualche ora di cammino da {{colonia}}. L'acqua sotterranea, ricca di anidride carbonica, scioglie il calcare; quando sgorga perde il gas, e il carbonato di calcio precipita:

$$\mathrm{Ca^{2+}}+2\,\mathrm{HCO_3^-}\to\mathrm{CaCO_3}+\mathrm{CO_2}+\mathrm{H_2O}.$$

I bordi crescono più in fretta del fondo, perché lì la corrente è rapida e il gas sfugge prima; per questo le vasche si rialzano lungo il margine e trattengono l'acqua. Ippolito Gualandi chiede perché il gas esca soprattutto dove l'acqua corre. Annunziata Varchi risponde con un modello che appartiene alla probabilità: il cammino a caso.

## Il modello più semplice {#modello}

Una molecola sciolta nell'acqua urta di continuo le molecole vicine, e ogni urto la sposta in una direzione imprevedibile. Il modello più semplice considera soltanto la direzione verticale, verso la superficie o verso il fondo, e immagina che a intervalli regolari la molecola faccia un passo di lunghezza $\ell$, in su o in giù con probabilità $\tfrac12$ ciascuna, indipendentemente dai passi precedenti. Il nome di cammino a caso viene da una domanda posta da Karl Pearson sulla rivista Nature nel 1905; nello stesso anno Albert Einstein usò idee simili per spiegare il moto irregolare dei granelli sospesi in un liquido.

Dopo $n$ passi, se $K$ di essi sono stati verso l'alto, gli altri $n-K$ sono stati verso il basso, e lo spostamento netto vale

$$S=K\ell-(n-K)\ell=(2K-n)\,\ell.$$

Tutto dipende da $K$, il numero di successi in $n$ prove indipendenti con probabilità $\tfrac12$: una variabile con distribuzione binomiale.

## Contare i percorsi {#percorsi}

Ogni successione di $n$ passi è un percorso, e i percorsi sono $2^n$, tutti equiprobabili. Quelli che contengono esattamente $k$ passi verso l'alto sono $\binom nk$, tanti quanti i modi di scegliere le posizioni dei passi in su. La probabilità di trovarsi alla quota $(2k-n)\ell$ è dunque $\binom nk/2^n$, e la riga $n$ del triangolo di Tartaglia elenca i numeri di percorsi per ciascuna quota.

Con dieci passi, la riga è 1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1, con somma 1024. La molecola torna alla quota di partenza, con cinque passi in su e cinque in giù, con probabilità $252/1024\approx0{,}246$, il caso più probabile. Si allontana di sei passi o più, con $K\le2$ o $K\ge8$, con probabilità $2\cdot(1+10+45)/1024\approx0{,}109$. Lo spostamento di dieci passi tutti nella stessa direzione ha probabilità $2/1024$, circa due su mille.

## La radice di n {#radice}

Il valore atteso di $K$ è $n/2$, e quello dello spostamento è zero: in media la molecola resta dove era. La distanza tipica dal punto di partenza si misura con la deviazione standard. Per la binomiale con probabilità $\tfrac12$ la varianza di $K$ è $n/4$; lo spostamento è $2K-n$ volte $\ell$, e la sua varianza è quattro volte quella di $K$, moltiplicata per $\ell^2$:

$$\operatorname{Var}(S)=4\cdot\frac n4\,\ell^2=n\,\ell^2,\qquad\sigma_S=\sqrt n\,\ell.$$

Dopo cento passi la distanza tipica è dieci passi; dopo diecimila, cento. Per allontanarsi il doppio servono quattro volte i passi. Con cento passi la probabilità di restare entro dieci passi dal punto di partenza, cioè con $K$ fra 45 e 55, è circa 0,73; entro venti passi, con $K$ fra 40 e 60, è circa 0,96. Sono valori vicini a quelli della curva a campana di de Moivre, che descrive la binomiale quando $n$ è grande.

## Dalla molecola alla vasca {#diffusione}

Il comportamento di moltissime molecole insieme è la diffusione. Per la legge dei grandi numeri, la frazione di molecole che dopo un certo tempo si trova a una data distanza è vicina alla probabilità calcolata per una molecola sola. La fisica riassume la crescita con la radice in una formula: in un tempo $t$ la distanza tipica percorsa lungo una direzione è $\sqrt{2Dt}$, dove $D$ è il coefficiente di diffusione. Per l'anidride carbonica nell'acqua a circa 20 °C, $D$ vale circa $1{,}7\cdot10^{-9}$ m²/s.

I tempi crescono con il quadrato della distanza, $t\approx x^2/(2D)$. Un millimetro richiede circa 300 secondi, cinque minuti. Un centimetro richiede cento volte tanto, circa otto ore. Dieci centimetri, la profondità di una vasca bassa, richiedono circa trentaquattro giorni. Per diffusione soltanto, il gas sciolto in fondo a una vasca ferma impiegherebbe settimane per arrivare alla superficie.

Sui bordi l'acqua scorre veloce e si rimescola: i vortici portano l'acqua profonda vicino alla superficie in pochi secondi, e al gas resta da percorrere per diffusione uno strato sottile, di frazioni di millimetro. Lì la perdita di anidride carbonica è rapida, il carbonato precipita, e il bordo cresce. Al centro della vasca, dove l'acqua è quasi ferma, il gas esce lentamente e il deposito resta sottile. Il modello del cammino a caso spiega così la forma delle terrazze.

## Una prova con le monete {#monete}

Prima di lasciare le terrazze la classe mette alla prova la radice di $n$. Ognuno dei venti studenti lancia una moneta sedici volte, segna un passo in su per ogni testa e uno in giù per ogni croce, e annota lo spostamento finale. Secondo il modello lo spostamento medio dovrebbe essere vicino a zero e la deviazione standard vicina a $\sqrt{16}=4$ passi. Gli spostamenti raccolti vanno da $-8$ a $+6$, con media $-0{,}4$ e deviazione standard circa 3,7. Ippolito osserva che venti cammini sono pochi, e che per la legge dei grandi numeri l'accordo migliorerebbe con molti più lanci; per ora la differenza fra 3,7 e 4 è del tutto compatibile con il caso.

## Quanto vale il modello {#limiti}

Il modello è grossolano. Una molecola si muove in tre dimensioni, i suoi passi hanno lunghezze diverse, e gli urti successivi sono un poco correlati. La crescita con la radice del numero di passi sopravvive a tutte queste correzioni, purché i passi abbiano varianza finita e la memoria sia breve: per questo il risultato si applica alle molecole, ai granelli di polvere sospesi nell'aria e agli errori casuali che si accumulano in una lunga serie di misure.

## Che cosa resta {#bilancio}

Un cammino a caso di $n$ passi conta i percorsi con i coefficienti binomiali, e la sua posizione finale segue la distribuzione binomiale. Lo spostamento medio è zero, la distanza tipica cresce come $\sqrt n$, e per raddoppiarla servono quattro volte i passi. Su moltissime molecole il cammino diventa diffusione, con tempi che crescono come il quadrato della distanza. Nelle vasche di Silqua la diffusione da sola è troppo lenta, e il calcare si deposita dove la corrente porta il gas vicino alla superficie. Ippolito decide di misurare lo spessore del deposito sul bordo e al centro di una vasca, per verificare la previsione.

## Domande di controllo {#controllo}

::: esercizio Quattro passi [medio]
Scrivi le probabilità delle possibili quote dopo quattro passi, e verifica che la loro somma è 1.
>>> soluzione
Riga 1, 4, 6, 4, 1 su 16. Quote $-4\ell$, $-2\ell$, 0, $2\ell$, $4\ell$ con probabilità $1/16$, $4/16$, $6/16$, $4/16$, $1/16$; la somma è $16/16=1$.
:::

::: esercizio La varianza dopo quattro passi [medio]
Con le probabilità dell'esercizio precedente, calcola la varianza dello spostamento e confrontala con $n\ell^2$.
>>> soluzione
Lo spostamento medio è zero. $\operatorname{Var}(S)=\tfrac{1}{16}(16+4\cdot4+0+4\cdot4+16)\ell^2=\tfrac{64}{16}\ell^2=4\ell^2=n\ell^2$.
:::

::: esercizio Una vasca più profonda [medio]
Quanto tempo impiega tipicamente una molecola di anidride carbonica a percorrere per diffusione 20 cm, con $D=1{,}7\cdot10^{-9}$ m²/s? E 0,2 mm?
>>> soluzione
$t\approx\dfrac{0{,}2^2}{2\cdot1{,}7\cdot10^{-9}}\approx1{,}2\cdot10^7$ s, circa quattro mesi e mezzo. Per 0,2 mm: $\dfrac{(2\cdot10^{-4})^2}{3{,}4\cdot10^{-9}}\approx12$ s.
:::

::: esercizio Ritorno all'origine [medio]
Qual è la probabilità di tornare alla quota di partenza dopo venti passi? È più grande o più piccola che dopo dieci?
>>> soluzione
$\binom{20}{10}/2^{20}=184\,756/1\,048\,576\approx0{,}176$, più piccola di 0,246: con più passi le quote possibili aumentano, e la probabilità di ciascuna diminuisce.
:::
