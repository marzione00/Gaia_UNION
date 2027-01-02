---
unit: teoremi-limite-2
titolo: Legge dei grandi numeri e limite centrale
sottotitolo: Che cosa affermano, sotto quali ipotesi, e quando tacciono
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Convergenza alla legge normale
Un dado ha sei valori ugualmente probabili: il suo grafico è piatto. La somma di due dadi ha un grafico a triangolo, quella di dieci una campana. Se si parte da una legge tutta sbilanciata, come un'attesa esponenziale, la campana arriva lo stesso, più lentamente. Perché tutte le strade portano alla stessa curva?
:::

La lezione precedente ha enunciato i due teoremi a parole. Qui diventano affermazioni precise, con ipotesi da controllare. Le ipotesi contano: la prima richiede un valore atteso, la seconda una varianza finita, entrambe osservazioni che si influenzino poco. Quando mancano, le conclusioni cadono, e fenomeni come terremoti, patrimoni e dimensioni dei file lo mostrano ogni giorno.

## L'idea in parole {#idea}

::: idea Dimenticare i dettagli
Sommando molte variabili indipendenti si perdono quasi tutte le informazioni sulla loro forma. Asimmetrie, buchi, gradini si mescolano e svaniscono. Della legge di partenza sopravvivono due numeri: dove sta il centro e quanto è larga. La normale è la forma che resta quando tutto il resto è stato dimenticato.
:::

Un fiume che raccoglie cento torrenti perde i loro colori. Alla foce conta soltanto quanta acqua hanno portato in tutto.

L'analogia ha due limiti.

- Se un torrente è più grande di tutti gli altri insieme, il fiume prende il suo colore. Nessun addendo deve dominare la somma.
- Il colore svanisce al centro prima che ai bordi. Le code della somma ricordano a lungo la legge di partenza, e le previsioni sugli eventi rarissimi richiedono prudenza.

## L'esperimento guidato {#esperimento}

::: previsione Forma della media di dieci attese
Si fa la media di dieci attese esponenziali di media $1$, e si ripete quattromila volte. Che forma ha l'istogramma delle medie?
( ) Quella di un'esponenziale, più stretta.
( ) Una campana perfetta.
(x) Quasi una campana, ancora un po' sbilanciata a destra.
( ) Piatta.
>>> esito
Con dieci addendi il centro è già a campana, e la coda destra è un po' più lunga della sinistra. L'asimmetria di una media diminuisce come $\tfrac1{\sqrt n}$: con cento addendi è un terzo di quella con dieci.
:::

::: laboratorio campioni
{"vista":"forma","sorgente":"attesa","n":1}
---
Parti da una sola estrazione per media: vedi la legge di partenza. Aumenta $n$ un passo alla volta e guarda la campana disegnata sopra. Ripeti con l'evento raro, che vale uno in cinque casi su cento: quale $n$ serve per una forma simile? Infine prova la coda pesante.
:::

Per l'attesa con $n=30$ la differenza è appena visibile. Per l'evento raro con $n=30$ le medie possibili sono poche, $0,\tfrac1{30},\tfrac2{30},\dots$, e la colonna dello zero raccoglie $0{,}95^{30}\approx 21\%$ dei casi; serve un $n$ di qualche centinaio. Con la coda pesante l'istogramma resta identico per ogni $n$: la media di duecento estrazioni è dispersa quanto una sola. «Trenta osservazioni bastano», che si legge in molti manuali, è una regola per leggi già abbastanza simmetriche.

## Il formalismo {#formalismo}

::: legge Disuguaglianza di Chebyshev
Se $X$ ha media $\mu$ e deviazione $\sigma$, per ogni $k>0$ vale $P(|X-\mu|\ge k\sigma)\le\dfrac1{k^2}$.
:::

Vale per qualunque legge, e paga questa generalità con stime larghe: a due deviazioni garantisce al massimo $25\%$, dove la normale dà $4{,}6\%$.

::: legge Legge debole dei grandi numeri
Se $X_1,X_2,\dots$ sono indipendenti con la stessa legge e media $\mu$ finita, per ogni $\varepsilon>0$ si ha $P(|\bar X_n-\mu|>\varepsilon)\to 0$ per $n\to\infty$.
:::

::: legge Teorema del limite centrale
Se inoltre la varianza $\sigma^2$ è finita e positiva, per ogni $z$ si ha $P\!\left(\dfrac{\bar X_n-\mu}{\sigma/\sqrt n}\le z\right)\to\Phi(z)$.
:::

::: lettura Ingrandire mentre si stringe
{"w":400,"h":290,"items":[{"t":"line","p":[14,150,130,150],"c":"muted","w":1.4},{"t":"poly","pts":[[14.0,149.7],[16.5,149.5],[18.9,149.3],[21.3,149.0],[23.7,148.7],[26.1,148.2],[28.5,147.6],[30.9,146.9],[33.4,145.9],[35.8,144.8],[38.2,143.5],[40.6,142.0],[43.0,140.3],[45.4,138.3],[47.9,136.3],[50.3,134.1],[52.7,131.8],[55.1,129.5],[57.5,127.4],[59.9,125.3],[62.3,123.5],[64.8,122.0],[67.2,120.9],[69.6,120.2],[72.0,120.0],[74.4,120.2],[76.8,120.9],[79.2,122.0],[81.7,123.5],[84.1,125.3],[86.5,127.4],[88.9,129.5],[91.3,131.8],[93.7,134.1],[96.2,136.3],[98.6,138.3],[101.0,140.3],[103.4,142.0],[105.8,143.5],[108.2,144.8],[110.6,145.9],[113.1,146.9],[115.5,147.6],[117.9,148.2],[120.3,148.7],[122.7,149.0],[125.1,149.3],[127.5,149.5],[130.0,149.7]],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[72,170],"s":"n = 10","size":14,"c":"muted"},{"t":"line","p":[14,258,130,258],"c":"muted","w":1.4},{"t":"poly","pts":[[18.0,257.4],[20.2,257.2],[22.5,256.8],[24.8,256.3],[27.0,255.7],[29.2,254.9],[31.5,253.9],[33.8,252.6],[36.0,251.0],[38.2,249.0],[40.5,246.8],[42.8,244.1],[45.0,241.1],[47.2,237.8],[49.5,234.2],[51.8,230.4],[54.0,226.5],[56.2,222.5],[58.5,218.7],[60.8,215.2],[63.0,212.1],[65.2,209.5],[67.5,207.6],[69.8,206.4],[72.0,206.0],[74.2,206.4],[76.5,207.6],[78.8,209.5],[81.0,212.1],[83.2,215.2],[85.5,218.7],[87.8,222.5],[90.0,226.5],[92.2,230.4],[94.5,234.2],[96.8,237.8],[99.0,241.1],[101.2,244.1],[103.5,246.8],[105.8,249.0],[108.0,251.0],[110.2,252.6],[112.5,253.9],[114.8,254.9],[117.0,255.7],[119.2,256.3],[121.5,256.8],[123.8,257.2],[126.0,257.4]],"c":"accent","w":2.4,"parte":"z"},{"t":"arrow","p":[72,176,72,198],"c":"force3","w":2.6,"parte":"s"},{"t":"line","p":[142,150,258,150],"c":"muted","w":1.4},{"t":"poly","pts":[[171.0,149.3],[172.2,149.0],[173.4,148.6],[174.6,148.1],[175.8,147.4],[177.1,146.4],[178.3,145.2],[179.5,143.7],[180.7,141.9],[181.9,139.7],[183.1,137.0],[184.3,134.0],[185.5,130.5],[186.7,126.7],[187.9,122.5],[189.1,118.1],[190.3,113.6],[191.5,109.1],[192.8,104.7],[194.0,100.6],[195.2,97.1],[196.4,94.1],[197.6,91.8],[198.8,90.5],[200.0,90.0],[201.2,90.5],[202.4,91.8],[203.6,94.1],[204.8,97.1],[206.0,100.6],[207.2,104.7],[208.5,109.1],[209.7,113.6],[210.9,118.1],[212.1,122.5],[213.3,126.7],[214.5,130.5],[215.7,134.0],[216.9,137.0],[218.1,139.7],[219.3,141.9],[220.5,143.7],[221.7,145.2],[222.9,146.4],[224.2,147.4],[225.4,148.1],[226.6,148.6],[227.8,149.0],[229.0,149.3]],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[200,170],"s":"n = 40","size":14,"c":"muted"},{"t":"line","p":[142,258,258,258],"c":"muted","w":1.4},{"t":"poly","pts":[[146.0,257.4],[148.2,257.2],[150.5,256.8],[152.8,256.3],[155.0,255.7],[157.2,254.9],[159.5,253.9],[161.8,252.6],[164.0,251.0],[166.2,249.0],[168.5,246.8],[170.8,244.1],[173.0,241.1],[175.2,237.8],[177.5,234.2],[179.8,230.4],[182.0,226.5],[184.2,222.5],[186.5,218.7],[188.8,215.2],[191.0,212.1],[193.2,209.5],[195.5,207.6],[197.8,206.4],[200.0,206.0],[202.2,206.4],[204.5,207.6],[206.8,209.5],[209.0,212.1],[211.2,215.2],[213.5,218.7],[215.8,222.5],[218.0,226.5],[220.2,230.4],[222.5,234.2],[224.8,237.8],[227.0,241.1],[229.2,244.1],[231.5,246.8],[233.8,249.0],[236.0,251.0],[238.2,252.6],[240.5,253.9],[242.8,254.9],[245.0,255.7],[247.2,256.3],[249.5,256.8],[251.8,257.2],[254.0,257.4]],"c":"accent","w":2.4,"parte":"z"},{"t":"arrow","p":[200,176,200,198],"c":"force3","w":2.6,"parte":"s"},{"t":"line","p":[270,150,386,150],"c":"muted","w":1.4},{"t":"poly","pts":[[313.5,148.7],[314.1,148.1],[314.7,147.3],[315.3,146.2],[315.9,144.7],[316.5,142.8],[317.1,140.5],[317.7,137.5],[318.3,133.8],[318.9,129.3],[319.5,124.0],[320.2,118.0],[320.8,111.0],[321.4,103.4],[322.0,95.1],[322.6,86.3],[323.2,77.2],[323.8,68.2],[324.4,59.4],[325.0,51.3],[325.6,44.1],[326.2,38.1],[326.8,33.7],[327.4,30.9],[328.0,30.0],[328.6,30.9],[329.2,33.7],[329.8,38.1],[330.4,44.1],[331.0,51.3],[331.6,59.4],[332.2,68.2],[332.8,77.2],[333.4,86.3],[334.0,95.1],[334.6,103.4],[335.2,111.0],[335.8,118.0],[336.5,124.0],[337.1,129.3],[337.7,133.8],[338.3,137.5],[338.9,140.5],[339.5,142.8],[340.1,144.7],[340.7,146.2],[341.3,147.3],[341.9,148.1],[342.5,148.7]],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[328,170],"s":"n = 160","size":14,"c":"muted"},{"t":"line","p":[270,258,386,258],"c":"muted","w":1.4},{"t":"poly","pts":[[274.0,257.4],[276.2,257.2],[278.5,256.8],[280.8,256.3],[283.0,255.7],[285.2,254.9],[287.5,253.9],[289.8,252.6],[292.0,251.0],[294.2,249.0],[296.5,246.8],[298.8,244.1],[301.0,241.1],[303.2,237.8],[305.5,234.2],[307.8,230.4],[310.0,226.5],[312.2,222.5],[314.5,218.7],[316.8,215.2],[319.0,212.1],[321.2,209.5],[323.5,207.6],[325.8,206.4],[328.0,206.0],[330.2,206.4],[332.5,207.6],[334.8,209.5],[337.0,212.1],[339.2,215.2],[341.5,218.7],[343.8,222.5],[346.0,226.5],[348.2,230.4],[350.5,234.2],[352.8,237.8],[355.0,241.1],[357.2,244.1],[359.5,246.8],[361.8,249.0],[364.0,251.0],[366.2,252.6],[368.5,253.9],[370.8,254.9],[373.0,255.7],[375.2,256.3],[377.5,256.8],[379.8,257.2],[382.0,257.4]],"c":"accent","w":2.4,"parte":"z"},{"t":"arrow","p":[328,176,328,198],"c":"force3","w":2.6,"parte":"s"},{"t":"text","p":[14,18],"s":"l’errore della media","size":14,"c":"force","a":"start","parte":"d"},{"t":"text","p":[14,280],"s":"lo stesso errore, ingrandito di √n","size":14,"c":"accent","a":"start","parte":"z"}]}
---
$$\parte{z}{Z_n}=\frac{\parte{d}{\bar X_n-\mu}}{\parte{s}{\sigma/\sqrt n}}$$

[d] $\bar X_n-\mu$ : l'errore della media, che tende a zero
[s] $\tfrac{\sigma}{\sqrt n}$ : la lente: diventa piccola alla stessa velocità
[z] $Z_n$ : l'errore ingrandito, che ha sempre media $0$ e deviazione $1$
:::

I due teoremi guardano lo stesso oggetto a distanze diverse. Il primo dice che l'errore svanisce. Il secondo lo ingrandisce di $\sqrt n$, quanto basta a mantenerlo visibile, e ne descrive la forma.

| Ipotesi | Se manca |
|---|---|
| media finita | la media del campione salta senza fermarsi |
| varianza finita | si ferma, più lentamente di $\tfrac1{\sqrt n}$, e la forma limite è diversa |
| indipendenza | la parte comune degli errori resta |
| nessun addendo dominante | la somma somiglia al più grande |

Il teorema centrale tace sulla velocità. Un risultato di Berry ed Esseen la precisa: l'errore dell'approssimazione è al massimo proporzionale a $\tfrac1{\sqrt n}$, con una costante che cresce con l'asimmetria della legge di partenza. Per questo l'evento raro richiede campioni molto più grandi del dado.

::: approfondimento Tipi di convergenza
«La media tende a $\mu$» può voler dire cose diverse. Nella legge debole si fissa un $n$ grande e si afferma che uno scarto notevole è improbabile. La legge forte dice di più: con probabilità uno l'intera successione delle medie, seguita all'infinito, converge a $\mu$, come le linee del laboratorio lasciate correre per sempre. Il teorema centrale riguarda soltanto le distribuzioni: le curve di ripartizione si avvicinano a $\Phi$, mentre i valori di $Z_n$ continuano a oscillare senza fermarsi mai. Distinguere i tre modi evita un errore comune, quello di credere che $Z_n$ «tenda» a un numero.
:::

## Le dimostrazioni {#dimostrazione}

**Chebyshev.** Sia $D=(X-\mu)^2$, che è positiva e ha media $\sigma^2$. Contando soltanto i casi in cui $D\ge k^2\sigma^2$ si ha $\sigma^2=E(D)\ge k^2\sigma^2\,P(D\ge k^2\sigma^2)$. Dividendo, $P(|X-\mu|\ge k\sigma)\le\tfrac1{k^2}$. $\square$

**La legge debole, con varianza finita.** $\bar X_n$ ha deviazione $\tfrac{\sigma}{\sqrt n}$. Chebyshev con $k=\tfrac{\varepsilon\sqrt n}{\sigma}$ dà $P(|\bar X_n-\mu|\ge\varepsilon)\le\tfrac{\sigma^2}{n\varepsilon^2}\to 0$. $\square$

**Il teorema centrale, l'idea del conto.** Siano gli addendi di media $0$ e varianza $1$, e $M(t)=E(e^{tX})$, che supponiamo finita vicino a zero. Lo sviluppo è $M(t)=1+\tfrac{t^2}2+\dots$, con termini successivi di ordine $t^3$. Per $Z_n=\tfrac{X_1+\dots+X_n}{\sqrt n}$ l'indipendenza trasforma la somma in prodotto: $E(e^{tZ_n})=M\!\left(\tfrac t{\sqrt n}\right)^n=\left(1+\tfrac{t^2}{2n}+\dots\right)^n\to e^{t^2/2}$, che è la stessa funzione della normale standard. I termini di ordine $t^3$, che contengono i dettagli della forma, diventano $\tfrac{t^3}{n^{3/2}}$ e si perdono. Un teorema di Lévy garantisce che la convergenza di queste funzioni porta con sé quella delle distribuzioni. $\square$

## Esempi svolti {#esempi}

::: esempio Chebyshev e approssimazione normale
Una grandezza ha media $100$ e deviazione $10$. Quanto è probabile che la media di $25$ osservazioni disti da $100$ più di $5$?

**La deviazione della media.** $\tfrac{10}5=2$; la soglia sta a $2{,}5$ deviazioni.

**Con Chebyshev.** Al massimo $\tfrac1{6{,}25}=16\%$, per qualunque legge.

**Con la campana.** $2\,(1-\Phi(2{,}5))\approx 1{,}2\%$, se la legge è ragionevole.

**La scelta.** La prima è una garanzia, la seconda una buona stima. Per un ponte si usa la prima, o si studiano le code.
:::

::: esempio Carico di un ascensore
Un ascensore porta $900$ kg e dodici persone. Le persone hanno peso medio $70$ kg con deviazione $12$. Quanto è probabile superare il carico con dodici persone a caso?

**La somma.** Media $840$, deviazione $12\sqrt{12}\approx 41{,}6$.

**La campana.** $z=\tfrac{60}{41{,}6}\approx 1{,}44$, e $1-\Phi(1{,}44)\approx 7{,}5\%$.

**L'ipotesi.** «A caso» esclude la squadra di rugby. Passeggeri che viaggiano insieme si somigliano, e la varianza vera è più grande.
:::

::: esempio Legge lognormale
Un capitale cresce o cala ogni anno di un fattore casuale, indipendente. Quale forma ha dopo molti anni?

**Il logaritmo.** Il logaritmo del capitale è la somma dei logaritmi dei fattori: per il teorema centrale è circa normale.

**La legge.** Il capitale segue una legge **lognormale**, asimmetrica, con una lunga coda a destra.

**La conseguenza.** La media è trascinata da pochi casi fortunatissimi, e il capitale tipico sta sotto la media. Per questo redditi e città hanno distribuzioni di questo tipo.
:::

## Gli errori tipici {#errori}

::: errore Normalità attribuita ai dati
Raccogliendo più redditi l'istogramma dei redditi resta asimmetrico. A diventare normale è la media di molti campioni.
:::

::: errore Approssimazione normale nelle code
L'approssimazione è buona al centro. A cinque o sei deviazioni l'errore relativo può essere enorme, anche con $n$ grande.
:::

::: errore Ipotesi dei teoremi non verificate
Una media calcolata esiste sempre, perché basta sommare e dividere. Che si avvicini a qualcosa dipende dalla legge.
:::

## Esercizi {#esercizi}

::: esercizio Applicazione della disuguaglianza di Chebyshev [base]
Una grandezza ha media $50$ e deviazione $4$. Quale quota di valori sta sicuramente fra $38$ e $62$, qualunque sia la legge?
>>> soluzione
**Le deviazioni.** $12=3\cdot 4$, quindi $k=3$.
---
**La quota.** Fuori al massimo $\tfrac19$; dentro almeno $\tfrac89\approx 89\%$.
:::

::: esercizio Tempo medio di sessantaquattro risposte [base]
Il tempo di risposta di un servizio ha media $200$ ms e deviazione $80$ ms. Quanto è probabile che la media di $64$ richieste superi $220$ ms?
>>> soluzione
**La deviazione.** $\tfrac{80}8=10$ ms.
---
**La campana.** $z=2$: circa $2{,}3\%$.
:::

::: esercizio Uguaglianza nella disuguaglianza di Chebyshev [medio]
$X$ vale $-2$ e $2$ con probabilità $\tfrac18$ ciascuno, e $0$ altrimenti. Calcola $\sigma$ e $P(|X|\ge 2\sigma)$, e confronta con la disuguaglianza.
>>> soluzione
**La varianza.** $\tfrac14\cdot 4=1$, $\sigma=1$.
---
**La probabilità.** $P(|X|\ge 2)=\tfrac14=\tfrac1{2^2}$: uguaglianza esatta.
---
**La lettura.** Senza altre ipotesi la stima è la migliore possibile.
:::

::: esercizio Somma di arrotondamenti bancari [medio]
Ogni operazione viene arrotondata al centesimo, con errore uniforme fra $-0{,}5$ e $0{,}5$ centesimi. Dopo $120\,000$ operazioni quanto è probabile uno scarto totale superiore a due euro?
>>> soluzione
**La varianza.** $\tfrac{120\,000}{12}=10\,000$; deviazione $100$ centesimi, un euro.
---
**La campana.** Due euro sono due deviazioni: circa $4{,}6\%$, contando i due segni.
---
**Il confronto.** Se si arrotondasse sempre per difetto lo scarto sarebbe di $600$ euro, senza alcuna incertezza degna di nota.
:::

::: esercizio Legge di Cauchy [avanzato]
Una lampada ruota davanti a un muro distante $1$, e lampeggia a un angolo $\Theta$ uniforme fra $-\tfrac\pi2$ e $\tfrac\pi2$. Il punto illuminato è $X=\tan\Theta$. Trova la densità di $X$ e mostra che il valore atteso manca.
>>> soluzione
**La ripartizione.** $P(X\le x)=\tfrac12+\tfrac1\pi\arctan x$.
---
**La densità.** $f(x)=\dfrac1{\pi(1+x^2)}$, la legge di Cauchy: è la sorgente «coda pesante» del laboratorio.
---
**Il valore atteso.** $\int_0^A\tfrac{x}{\pi(1+x^2)}dx=\tfrac1{2\pi}\ln(1+A^2)$ cresce senza limite: $E(|X|)$ è infinito.
---
**Il centro.** Il punto di fronte alla lampada si trova con la mediana, che esiste e si stabilizza benissimo.
:::

## Hai capito? {#domande}

::: domanda Oggetto del teorema del limite centrale
Si misurano i patrimoni di diecimila famiglie. Che cosa prevede il teorema del limite centrale?
( ) L'istogramma dei patrimoni è una campana. | L'istogramma riproduce la legge dei patrimoni, molto asimmetrica.
(x) Il patrimonio medio, da un campione all'altro, oscilla secondo una campana. | Il teorema riguarda la media, se la varianza è finita.
( ) Il patrimonio medio è uguale a quello vero. | Ci va vicino, con un errore di cui il teorema descrive la forma.
:::

::: domanda Scelta del fattore di scala
Perché $\bar X_n-\mu$ viene diviso per $\tfrac{\sigma}{\sqrt n}$?
(x) Per ingrandire l'errore quanto basta a vederne la forma. | Senza la divisione la distribuzione si schiaccia su un punto.
( ) Per renderlo più piccolo. | Dividere per un numero piccolo ingrandisce.
( ) Per eliminare l'asimmetria. | L'asimmetria sparisce sommando molti termini, qualunque sia la scala.
:::

::: domanda Garanzia generale e stima approssimata
Per una legge sconosciuta si vuole una garanzia sulla probabilità di allontanarsi oltre tre deviazioni. Quale numero si può affermare?
( ) $0{,}3\%$. | È il valore della normale, e la legge è sconosciuta.
( ) Nessuno, senza conoscere la legge. | Media e varianza finite bastano a Chebyshev.
(x) Al massimo $11\%$. | $\tfrac1{3^2}\approx 0{,}111$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Chebyshev: fuori da $k$ deviazioni al massimo $\tfrac1{k^2}$, per ogni legge.
- Grandi numeri: con media finita, la media del campione si avvicina a $\mu$.
- Limite centrale: con varianza finita, l'errore ingrandito di $\sqrt n$ ha forma normale.
- La velocità dipende dall'asimmetria di partenza, e le code sono le ultime ad adeguarsi.
:::

**Prima di questa lezione**: [Stabilità della media campionaria](unit:teoremi-limite-1).

**Dopo questa lezione**: [Numerosità del campione](unit:teoremi-limite-3).

**Per approfondire**: G. Grimmett e D. Stirzaker, *Probability and Random Processes*, il capitolo 5; W. Feller, *An Introduction to Probability Theory and Its Applications*, volume 1, i capitoli VII e X.
