---
unit: osservabili-e-autovalori-4
titolo: Evoluzione temporale e oscillazioni di Rabi
sottotitolo: Come evolve un qubit, e come si comanda con un'onda
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Controllo di un qubit con un campo debole
In un processore quantistico cento qubit stanno sullo stesso pezzo di silicio, a pochi centimetri da un cavo. Dal cavo parte un'onda radio debolissima, per venti miliardesimi di secondo. Il qubit numero $17$ passa da $\ket0$ a $\ket1$. Gli altri novantanove restano dove sono. Che cosa ha di speciale, per loro, quell'onda?
:::

Una porta quantistica, sulla carta, è una matrice. In laboratorio è energia che agisce per un certo tempo. La stessa fisica fa funzionare la risonanza magnetica negli ospedali e gli orologi atomici, e si riassume in una curva sola.

## L'idea in parole {#idea}

::: idea Un'altalena e chi la spinge
Un bambino sull'altalena oscilla con il suo ritmo. Chi spinge piano, ma ogni volta al momento giusto, lo porta sempre più in alto. Chi spinge con la stessa forza a un ritmo sbagliato a volte aiuta e a volte frena, e l'altalena fa movimenti piccoli e confusi. Conta il ritmo molto più della forza.
:::

Il ritmo di un qubit è la differenza di energia fra i suoi due livelli, divisa per la costante di Planck. Un'onda con quella frequenza lo sposta; un'onda diversa lo fa tremare appena.

L'analogia ha due limiti.

- L'altalena può salire quanto si vuole. Il qubit arriva a $\ket1$, e se la spinta continua torna indietro.
- L'altezza dell'altalena si vede in ogni istante. Per il qubit cresce la **probabilità** di trovarlo in $\ket1$, che si legge solo misurando.

## L'esperimento guidato {#esperimento}

L'onda ha forza $1$ megahertz: vuol dire che, con la frequenza giusta, il qubit fa un'andata e ritorno in un microsecondo.

::: previsione Spinta fuori risonanza
La frequenza del qubit è $5000$ megahertz, quella dell'onda $5001{,}5$. Qual è, più o meno, la probabilità più alta che si riesce a raggiungere?
( ) $100\%$, basta aspettare un po' di più.
( ) Quasi il $100\%$: l'errore è di tre parti su diecimila.
(x) $31\%$
( ) $0\%$
>>> esito
L'errore va confrontato con la forza dell'onda, e qui è una volta e mezza più grande: $\tfrac{1^2}{1^2+1{,}5^2}\approx0{,}31$. La frequenza del qubit, cinquemila volte maggiore, resta fuori dal conto.
:::

::: laboratorio grandezze
{"vista":"spinta","spinta":1,"scarto":1.5,"tempo":0.28}
---
Porta l'errore di frequenza a zero e trova la durata che dà il $100\%$. Raddoppia la forza: come cambia quella durata? Poi osserva la curva in basso: con una spinta più lunga la gobba centrale si allarga o si stringe?
:::

Una spinta lunga e debole è più selettiva: la gobba centrale si stringe, e i qubit con frequenza un poco diversa vengono ignorati. Una spinta breve e forte è più rapida e meno precisa.

## Il formalismo {#formalismo}

**Senza spinte.** L'energia è una grandezza come le altre, con la sua matrice, che per tradizione si chiama $H$, da Hamilton. Attenzione: è la stessa lettera della porta di Hadamard, e il contesto le distingue. I suoi autovettori sono i **livelli**, i suoi autovalori le energie $E_0$ ed $E_1$.

::: legge Evoluzione degli stati di energia certa
Uno stato di energia certa $E$ acquista soltanto una fase: dopo un tempo $t$ è moltiplicato per $e^{-iEt/\hbar}$. Per linearità

$$\alpha\ket0+\beta\ket1\ \longrightarrow\ \alpha\,e^{-iE_0t/\hbar}\ket0+\beta\,e^{-iE_1t/\hbar}\ket1.$$

In forma compatta $\ket{\psi(t)}=U(t)\ket{\psi(0)}$, con $U(t)=e^{-iHt/\hbar}$ unitaria.
:::

Tre conseguenze si leggono subito.

- I livelli sono **stazionari**: una fase comune è invisibile.
- In una sovrapposizione conta la differenza: lo stato gira attorno all'asse $z$ della sfera con frequenza $f=\tfrac{E_1-E_0}h$. È la lancetta degli orologi di [Interferometria di fase](unit:qubit-4).
- Le probabilità di $E_0$ ed $E_1$ restano ferme, e con loro l'energia media.

**Con una spinta.** Per passare da un livello all'altro serve un'onda. Chiamiamo $\Omega$ la sua forza, misurata in andate e ritorni al secondo, e $\Delta$ l'errore di frequenza.

::: lettura Le oscillazioni di Rabi
{"w":440,"h":194,"items":[{"t":"line","p":[46,150,418.1,150],"c":"muted","w":1.4},{"t":"line","p":[46,150,46,24.6],"c":"muted","w":1.4},{"t":"line","p":[168,146,168,154],"c":"muted","w":1.4},{"t":"text","p":[168,170],"s":"1","size":13.5,"c":"muted"},{"t":"line","p":[290,146,290,154],"c":"muted","w":1.4},{"t":"text","p":[290,170],"s":"2","size":13.5,"c":"muted"},{"t":"line","p":[412,146,412,154],"c":"muted","w":1.4},{"t":"text","p":[412,170],"s":"3","size":13.5,"c":"muted"},{"t":"line","p":[46,38,418.1,38],"c":"muted","w":1.2,"dash":true},{"t":"poly","pts":[[46.0,150.0],[49.0,149.3],[52.1,147.3],[55.1,143.9],[58.2,139.3],[61.2,133.6],[64.3,126.9],[67.3,119.4],[70.4,111.3],[73.5,102.8],[76.5,94.0],[79.6,85.2],[82.6,76.7],[85.7,68.6],[88.7,61.1],[91.8,54.4],[94.8,48.7],[97.8,44.1],[100.9,40.7],[103.9,38.7],[107.0,38.0],[110.0,38.7],[113.1,40.7],[116.1,44.1],[119.2,48.7],[122.2,54.4],[125.3,61.1],[128.4,68.6],[131.4,76.7],[134.4,85.2],[137.5,94.0],[140.6,102.8],[143.6,111.3],[146.6,119.4],[149.7,126.9],[152.8,133.6],[155.8,139.3],[158.9,143.9],[161.9,147.3],[164.9,149.3],[168.0,150.0],[171.0,149.3],[174.1,147.3],[177.2,143.9],[180.2,139.3],[183.2,133.6],[186.3,126.9],[189.3,119.4],[192.4,111.3],[195.5,102.8],[198.5,94.0],[201.5,85.2],[204.6,76.7],[207.7,68.6],[210.7,61.1],[213.8,54.4],[216.8,48.7],[219.8,44.1],[222.9,40.7],[226.0,38.7],[229.0,38.0],[232.0,38.7],[235.1,40.7],[238.2,44.1],[241.2,48.7],[244.2,54.4],[247.3,61.1],[250.3,68.6],[253.4,76.7],[256.5,85.2],[259.5,94.0],[262.5,102.8],[265.6,111.3],[268.6,119.4],[271.7,126.9],[274.8,133.6],[277.8,139.3],[280.9,143.9],[283.9,147.3],[287.0,149.3],[290.0,150.0],[293.0,149.3],[296.1,147.3],[299.2,143.9],[302.2,139.3],[305.2,133.6],[308.3,126.9],[311.3,119.4],[314.4,111.3],[317.4,102.8],[320.5,94.0],[323.6,85.2],[326.6,76.7],[329.7,68.6],[332.7,61.1],[335.8,54.4],[338.8,48.7],[341.8,44.1],[344.9,40.7],[347.9,38.7],[351.0,38.0],[354.1,38.7],[357.1,40.7],[360.2,44.1],[363.2,48.7],[366.2,54.4],[369.3,61.1],[372.3,68.6],[375.4,76.7],[378.4,85.2],[381.5,94.0],[384.6,102.8],[387.6,111.3],[390.7,119.4],[393.7,126.9],[396.8,133.6],[399.8,139.3],[402.8,143.9],[405.9,147.3],[408.9,149.3],[412.0,150.0]],"c":"force","w":3,"parte":"g"},{"t":"poly","pts":[[46.0,150.0],[48.3,149.6],[50.6,148.5],[52.9,146.6],[55.1,144.1],[57.4,141.2],[59.7,137.8],[62.0,134.2],[64.3,130.6],[66.6,127.0],[68.9,123.7],[71.2,120.8],[73.5,118.5],[75.7,116.8],[78.0,115.8],[80.3,115.6],[82.6,116.1],[84.9,117.4],[87.2,119.4],[89.5,122.0],[91.8,125.0],[94.0,128.5],[96.3,132.1],[98.6,135.7],[100.9,139.2],[103.2,142.5],[105.5,145.2],[107.8,147.5],[110.0,149.0],[112.3,149.9],[114.6,149.9],[116.9,149.2],[119.2,147.8],[121.5,145.7],[123.8,143.0],[126.1,139.8],[128.4,136.3],[130.6,132.7],[132.9,129.1],[135.2,125.6],[137.5,122.5],[139.8,119.8],[142.1,117.7],[144.4,116.3],[146.6,115.6],[148.9,115.7],[151.2,116.6],[153.5,118.1],[155.8,120.4],[158.1,123.2],[160.4,126.4],[162.7,130.0],[164.9,133.6],[167.2,137.2],[169.5,140.6],[171.8,143.7],[174.1,146.2],[176.4,148.2],[178.7,149.5],[181.0,150.0],[183.2,149.7],[185.5,148.7],[187.8,147.0],[190.1,144.6],[192.4,141.7],[194.7,138.4],[197.0,134.8],[199.3,131.2],[201.5,127.6],[203.8,124.2],[206.1,121.3],[208.4,118.8],[210.7,117.0],[213.0,115.9],[215.3,115.5],[217.6,116.0],[219.8,117.1],[222.1,119.0],[224.4,121.5],[226.7,124.5],[229.0,127.9],[231.3,131.5],[233.6,135.1],[235.9,138.7],[238.2,141.9],[240.4,144.8],[242.7,147.1],[245.0,148.8],[247.3,149.8],[249.6,150.0],[251.9,149.4],[254.2,148.1],[256.5,146.1],[258.7,143.5],[261.0,140.4],[263.3,136.9],[265.6,133.3],[267.9,129.7],[270.2,126.2],[272.5,123.0],[274.8,120.2],[277.0,118.0],[279.3,116.5],[281.6,115.7],[283.9,115.6],[286.2,116.4],[288.5,117.8],[290.8,120.0],[293.0,122.7],[295.3,125.9],[297.6,129.4],[299.9,133.0],[302.2,136.6],[304.5,140.1],[306.8,143.2],[309.1,145.9],[311.3,147.9],[313.6,149.3],[315.9,150.0],[318.2,149.8],[320.5,148.9],[322.8,147.3],[325.1,145.0],[327.4,142.2],[329.7,139.0],[331.9,135.4],[334.2,131.8],[336.5,128.2],[338.8,124.8],[341.1,121.7],[343.4,119.2],[345.7,117.3],[347.9,116.0],[350.2,115.5],[352.5,115.8],[354.8,116.9],[357.1,118.6],[359.4,121.0],[361.7,124.0],[364.0,127.3],[366.2,130.9],[368.5,134.5],[370.8,138.1],[373.1,141.4],[375.4,144.4],[377.7,146.8],[380.0,148.6],[382.3,149.7],[384.6,150.0],[386.8,149.5],[389.1,148.3],[391.4,146.4],[393.7,143.9],[396.0,140.9],[398.3,137.5],[400.6,133.9],[402.8,130.3],[405.1,126.7],[407.4,123.5],[409.7,120.6],[412.0,118.3]],"c":"accent","w":2.6,"parte":"s"},{"t":"text","p":[34,43],"s":"1","size":14,"c":"muted"},{"t":"circle","p":[107.0,38,6],"c":"force3","parte":"x"},{"t":"text","p":[107.0,24],"s":"X","size":17,"c":"force3","parte":"x"},{"t":"text","p":[245.0,26],"s":"frequenza giusta","size":14.5,"c":"force","a":"start","parte":"g"},{"t":"text","p":[290,80.6],"s":"sbagliata","size":14.5,"c":"accent","parte":"s"},{"t":"text","p":[418.1,186],"s":"tempo","size":14,"c":"muted","a":"end"}]}
---
$$P_1(t)=\frac{\Omega^2}{\Omega^2+\Delta^2}\ \sin^2\!\Bigl(\pi\sqrt{\Omega^2+\Delta^2}\;t\Bigr)$$

[g] $\Delta=0$ : frequenza giusta: arriva fino a $1$ e torna indietro
[s] $\Delta\ne0$ : frequenza sbagliata: più veloce e più bassa
[x] $t=\tfrac1{2\Omega}$ : la spinta che realizza la porta $X$
:::

::: metodo Realizzazione di una porta
1. Misura la frequenza del qubit e accorda l'onda, in modo che $\Delta=0$.
2. Scegli la forza $\Omega$. Una spinta di durata $t$ ruota lo stato di un angolo $360°\cdot\Omega t$ sulla sfera.
3. Per una $X$ servono $180°$: $t=\tfrac1{2\Omega}$. Per una sovrapposizione alla pari $90°$: $t=\tfrac1{4\Omega}$.
4. Sposta la fase iniziale dell'onda per cambiare l'asse di rotazione, fra $x$ e $y$.
:::

Rotazioni attorno a $x$ e a $y$, più le rotazioni attorno a $z$ che si ottengono aspettando, bastano per qualunque porta su un qubit. La stazione sulle porte a un qubit partirà da qui.

::: approfondimento Risonanza magnetica nucleare
Nel $1938$ Isidor Rabi capovolse i nuclei di un fascio di molecole con un'onda radio, e vide la probabilità salire e scendere al variare del campo. Otto anni dopo la stessa risonanza fu trovata nell'acqua e nella paraffina. In una macchina per risonanza magnetica il campo cambia un poco da punto a punto, e quindi cambia la frequenza dei nuclei di idrogeno: ogni frequenza racconta un posto diverso del corpo. L'onda usata ha fotoni più di cento miliardi di volte meno energetici dei raggi X.
:::

## Le dimostrazioni {#dimostrazione}

**L'evoluzione è unitaria.** Nella base dei livelli $U(t)$ è diagonale, con elementi di modulo $1$: conserva i prodotti interni. Con una matrice lineare qualunque le probabilità smetterebbero di sommare a uno. Derivando rispetto al tempo si trova $i\hbar\tfrac{\mathrm d}{\mathrm dt}\ket\psi=H\ket\psi$, l'**equazione di Schrödinger**. $\square$

**La formula di Rabi, con una rotazione.** Guardiamo il qubit da una giostra che gira con la frequenza dell'onda. Lì l'onda è ferma, e spinge attorno all'asse $x$ con frequenza $\Omega$. Il qubit, che gira quasi alla stessa velocità, conserva una rotazione residua $\Delta$ attorno a $z$. Le due insieme sono una rotazione sola, di frequenza $\Omega'=\sqrt{\Omega^2+\Delta^2}$, attorno a un asse inclinato di un angolo $\alpha$ da $z$, con $\sin\alpha=\tfrac\Omega{\Omega'}$.

Il punto parte dal polo nord e percorre un cerchio attorno a quell'asse. Dopo un angolo $\beta=2\pi\Omega't$ la sua altezza è $z=\cos^2\alpha+\sin^2\alpha\cos\beta$. Quindi

$$P_1=\frac{1-z}2=\sin^2\alpha\;\frac{1-\cos\beta}2=\frac{\Omega^2}{\Omega'^2}\sin^2(\pi\Omega't).\qquad\square$$

Con l'asse inclinato il cerchio manca il polo sud, e per questo con la frequenza sbagliata $\ket1$ resta fuori portata.

## Esempi svolti {#esempi}

::: esempio Forza necessaria per una porta $X$
Si vuole una porta $X$ lunga $20$ nanosecondi. Quale forza serve? Un qubit vicino ha frequenza diversa di $200$ megahertz: quanto lo disturba, al massimo, la stessa onda?

**La forza.** $\Omega=\tfrac1{2t}=\tfrac1{4\cdot10^{-8}}=25$ megahertz.

**Il vicino.** $\tfrac{25^2}{25^2+200^2}=\tfrac{625}{40\,625}\approx 1{,}5\%$.

**La lettura.** Troppo, per un calcolo lungo. I rimedi sono spinte che salgono e scendono dolcemente, frequenze più distanti, porte più lente. Ognuno costa qualcosa.
:::

::: esempio Temperatura e popolazione termica
Un circuito superconduttore ha $f=5$ gigahertz. A quale temperatura il calore ha l'energia $hf$ di un salto? Quanto spesso il qubit sarebbe in $\ket1$ da solo, a $20$ millikelvin e a temperatura ambiente? La costante di Boltzmann è $1{,}38\cdot10^{-23}\ \text{J/K}$.

**La temperatura.** $\tfrac{6{,}63\cdot10^{-34}\cdot5\cdot10^9}{1{,}38\cdot10^{-23}}\approx 0{,}24$ kelvin.

**A $20$ millikelvin.** Il rapporto è $12$, e la probabilità circa $e^{-12}\approx 6\cdot10^{-6}$. **A $300$ kelvin** è praticamente $50\%$.

**La lettura.** I frigoriferi dei processori quantistici servono a cominciare ogni calcolo da $\ket0$.
:::

::: esempio Frequenza di risonanza dell'idrogeno
Un nucleo di idrogeno in un campo di $1$ tesla ha frequenza $42{,}6$ megahertz. In una macchina da $1{,}5$ tesla, quale onda serve? Se il campo cresce di $10$ millitesla per metro, quanto differiscono le frequenze di due punti distanti un millimetro?

**L'onda.** $42{,}6\cdot1{,}5\approx 63{,}9$ megahertz, poco sotto le radio in modulazione di frequenza.

**La differenza.** Il campo cambia di $10^{-5}$ tesla: $42{,}6\cdot10^6\cdot10^{-5}=426$ hertz.

**La lettura.** Per separarli serve una spinta debole e lunga, con $\Omega$ minore di $426$ hertz: qualche millisecondo. La nitidezza dell'immagine si paga in tempo.
:::

```python Tanti passi piccoli
from math import hypot, pi, sin

def simula(forza, scarto, t, passi=20000):
    # equazione di Schrödinger vista dalla giostra, un passo alla volta
    a, b, dt = 1 + 0j, 0j, t / passi
    for _ in range(passi):
        meta_a = a - 0.5j * dt * pi * (scarto * a + forza * b)
        meta_b = b - 0.5j * dt * pi * (forza * a - scarto * b)
        a -= 1j * dt * pi * (scarto * meta_a + forza * meta_b)
        b -= 1j * dt * pi * (forza * meta_a - scarto * meta_b)
    return abs(b) ** 2

print("forza  scarto  tempo  simulata  formula")
for f, d, t in ((1, 0, 0.5), (1, 0, 0.25), (1, 1.5, 0.28), (1, 1.5, 0.5), (3, 1.5, 0.15)):
    w = hypot(f, d)
    print(f"{f:5} {d:7} {t:6} {simula(f, d, t):9.4f} {(f / w * sin(pi * w * t)) ** 2:8.4f}")
>>> uscita
forza  scarto  tempo  simulata  formula
    1       0    0.5    1.0000   1.0000
    1       0   0.25    0.5000   0.5000
    1     1.5   0.28    0.3076   0.3076
    1     1.5    0.5    0.0286   0.0286
    3     1.5   0.15    0.7999   0.7999
```

Il programma conosce soltanto l'equazione: a ogni passo aggiorna le due ampiezze di pochissimo. La formula di Rabi salta tutti i passi con un'idea, la giostra.

## Gli errori tipici {#errori}

::: errore Stato libero creduto immobile
Resta fermo in $\ket0$ o in $\ket1$. In una sovrapposizione gira attorno all'asse $z$ miliardi di volte al secondo. Chi programma non lo nota, perché l'elettronica conta i giri e regola la fase di ogni onda seguente.
:::

::: errore Forza maggiore al posto della frequenza giusta
Con $\Omega$ molto maggiore di $\Delta$ l'errore pesa meno, ed è vero. Ma la gobba si allarga, e l'onda comincia a muovere anche i qubit vicini. Accordare la frequenza costa meno.
:::

::: errore Durata eccessiva della spinta
Una spinta doppia di quella giusta riporta il qubit in $\ket0$. La probabilità oscilla, e il tempo va dosato: un errore del $5\%$ sulla durata lascia lo $0{,}6\%$ di probabilità nel posto sbagliato.
:::

## Esercizi {#esercizi}

::: esercizio Porta di mezza rotazione [base]
Con $\Omega=2$ megahertz e frequenza giusta, quanto dura una porta $X$? Dopo un terzo di quel tempo, quanto vale $P_1$?
>>> soluzione
**La durata.** $\tfrac1{2\cdot2}=0{,}25$ microsecondi.
---
**A un terzo.** La rotazione è di $60°$ sulla sfera, e $P_1=\sin^230°=0{,}25$.
:::

::: esercizio Scarto di frequenza uguale alla forza [base]
Se $\Delta=\Omega=1$ megahertz, qual è la massima $P_1$? Dopo quanto tempo la si raggiunge la prima volta?
>>> soluzione
**Il massimo.** $\tfrac1{1+1}=0{,}5$.
---
**Il tempo.** $\Omega'=\sqrt2$, e il seno vale $1$ per $t=\tfrac1{2\sqrt2}\approx 0{,}354$ microsecondi, prima che con la frequenza giusta.
:::

::: esercizio Spettroscopia di un qubit [medio]
Un qubit appena costruito ha frequenza ignota. Si mandano spinte di forza $0{,}1$ megahertz e durata $5$ microsecondi, cambiando la frequenza a ogni serie. Che cosa si osserva? Quanto è larga la gobba, a metà altezza, più o meno? E con spinte dieci volte più deboli e più lunghe?
>>> soluzione
**Il segnale.** $P_1$ resta vicina a zero tranne vicino alla frequenza del qubit, dove sale fino a $1$, perché $\Omega t=\tfrac12$.
---
**La larghezza.** Per $\Delta=\Omega$ il massimo possibile è già $\tfrac12$, e con questa durata $P_1=\tfrac12\sin^2(\pi\sqrt2\cdot0{,}5)\approx 0{,}32$. La metà altezza cade a $\Delta\approx0{,}8\,\Omega$: la gobba è larga circa $0{,}16$ megahertz.
---
**Dieci volte più lunghe** la stringono di dieci volte. Conviene cominciare con spinte forti, per trovare la zona, e poi indebolirle.
:::

::: esercizio Precessione libera [medio]
Un qubit con $f=5$ gigahertz è in $\ket+$. In quale stato si trova dopo $50$ picosecondi? E dopo $100$? Quanto deve essere preciso un orologio per sapere la fase entro un grado?
>>> soluzione
**Il giro.** Un giro completo dura $\tfrac1{5\cdot10^9}=200$ picosecondi.
---
**Gli stati.** Dopo $50$ picosecondi ha girato di $90°$ attorno a $z$: $\tfrac{\ket0-i\ket1}{\sqrt2}$, con i segni della nostra convenzione. Dopo $100$ è in $\ket-$.
---
**L'orologio.** $\tfrac{200}{360}\approx0{,}56$ picosecondi per grado.
:::

::: esercizio Sensibilità all'errore di durata [avanzato]
Con frequenza giusta una spinta dura $(1+\varepsilon)$ volte il tempo della porta $X$. Mostra che la probabilità di restare in $\ket0$ è circa $\tfrac{\pi^2\varepsilon^2}4$. Quanto vale per $\varepsilon=1\%$? Quante porte così si possono mettere in fila prima che l'errore, sommandosi in ampiezza sempre nello stesso verso, arrivi al $10\%$?
>>> soluzione
**La probabilità.** $P_0=\cos^2\bigl(\tfrac\pi2(1+\varepsilon)\bigr)=\sin^2\tfrac{\pi\varepsilon}2\approx\tfrac{\pi^2\varepsilon^2}4$.
---
**Con l'uno per cento.** $2{,}5\cdot10^{-4}$: sembra trascurabile.
---
**In fila** gli angoli si sommano: dopo $k$ porte l'errore è $\tfrac{\pi^2k^2\varepsilon^2}4$. Arriva a $0{,}1$ per $k=\tfrac{2\sqrt{0{,}1}}{\pi\varepsilon}\approx 20$. Gli errori sistematici crescono con il quadrato del numero di porte, quelli casuali solo in proporzione.
:::

## Hai capito? {#domande}

::: domanda Traslazione comune dei livelli
Si aumentano di $1$ joule entrambi i livelli di un qubit. Che cosa cambia nei suoi esperimenti?
(x) Nulla: conta soltanto la differenza fra i livelli. | Si aggiunge una fase comune, invisibile.
( ) Passa in $\ket1$ da solo. | Un livello stazionario resta dov'è.
( ) Gira più in fretta. | La frequenza è la differenza delle energie, che resta uguale.
:::

::: domanda Spinta di durata doppia
Una spinta lunga $t$ porta $\ket0$ in $\ket1$. Che cosa fa una spinta lunga $2t$?
( ) Porta in $\ket1$ con più sicurezza. | A $t$ la sicurezza era già completa.
(x) Riporta in $\ket0$. | È un giro completo sulla sfera.
( ) Distrugge il qubit. | L'energia in gioco è quella di un fotone di microonde.
:::

::: domanda Rapporto fra scarto e forza
Un'onda sbaglia frequenza di $2$ megahertz. Con quale forza disturba di più un qubit?
(x) Con $10$ megahertz. | $\tfrac{100}{100+4}$, cioè il $96\%$.
( ) La forza è indifferente: conta solo la frequenza. | Conta il rapporto fra le due.
( ) Con $0{,}1$ megahertz, perché agisce più a lungo. | Il massimo raggiungibile sarebbe $0{,}25\%$, per qualunque durata.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Uno stato di energia certa acquista solo una fase; una sovrapposizione gira con frequenza $\tfrac{E_1-E_0}h$.
- L'evoluzione di un sistema isolato è unitaria: $U(t)=e^{-iHt/\hbar}$.
- Un'onda accordata porta da $\ket0$ a $\ket1$ e ritorno, con frequenza $\Omega$.
- Con un errore $\Delta$ la probabilità si ferma a $\tfrac{\Omega^2}{\Omega^2+\Delta^2}$.
- Spinte lunghe e deboli distinguono frequenze vicine; spinte brevi e forti sono rapide e meno selettive.
:::

**Prima di questa lezione**: [Commutatori e indeterminazione](unit:osservabili-e-autovalori-3); [Interferometria di fase](unit:qubit-4).

**Dopo questa lezione**: [Stati di due qubit](unit:sistemi-composti-ed-entanglement-1); [Impulsi composti](unit:porte-a-un-qubit-4), per le spinte sbagliate; [Temperatura e preparazione dello stato](unit:piattaforme-fisiche-1), per le macchine vere; [Hamiltoniana e livelli di energia](unit:simulazione-quantistica-1).

**Per approfondire**: R. Feynman, *La fisica di Feynman*, volume III, capitoli 8 e 9; J. J. Sakurai, *Meccanica quantistica moderna*, sezioni 2.1 e 5.5; P. Krantz e altri, «A quantum engineer's guide to superconducting qubits», 2019.
