---
unit: modelli-generativi-4
titolo: Generazione guidata e impronte nei testi
sottotitolo: Seguire una richiesta, riconoscere un'invenzione, sapere da dove viene
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Immagine generata da una frase
Scrivi «una volpe che legge il giornale, acquerello», e dopo qualche secondo l'acquerello c'è. Nessuno lo aveva dipinto. Come fa una frase a guidare un generatore che sa soltanto togliere rumore? E quando domani vedrai una foto del sindaco che stringe la mano a un ladro, come farai a sapere se è accaduto?
:::

La prima domanda ha una risposta tecnica elegante. La seconda ha risposte parziali, e riguarda tutti: chi genera, chi pubblica, chi guarda.

## L'idea in parole {#idea}

::: idea La guida che indica con il braccio
Cammini nella nebbia verso un villaggio qualunque, seguendo la discesa. Una guida ti accompagna: a ogni passo tu dici dove andresti da solo, lei dice dove andresti sapendo che vuoi il villaggio **con il campanile**. La differenza fra le due direzioni è l'informazione della richiesta. Se segui la sua direzione ci arrivi quasi sempre. Se esageri la differenza ci arrivi di sicuro, e sempre dalla stessa strada.
:::

L'analogia ha due limiti.

- La guida conosce il territorio. Qui sono le due risposte della **stessa** rete, interrogata una volta con la richiesta e una volta senza.
- Un villaggio con il campanile esiste. Una richiesta può descrivere una cosa impossibile, e il generatore produce comunque qualcosa.

## L'esperimento guidato {#esperimento}

::: previsione Forza della guida e varietà
Si chiedono punti della seconda classe, e con insistenza $1$ il $96{,}9\%$ rispetta la richiesta. Alzando l'insistenza a $6$, che cosa succede ai $160$ punti inventati?
( ) Diventano perfetti: tutti giusti e vari come gli esempi veri.
(x) Tutti rispettano la richiesta, e si ammassano in una zona ristretta.
( ) Si spargono ovunque.
( ) Restano uguali.
>>> esito
La richiesta è rispettata nel $100\%$ dei casi, e la dispersione scende da $0{,}75$ a $0{,}34$. Quasi un punto su dieci cade lontano da ogni esempio, dal lato opposto alle altre classi: l'insistenza premia ciò che è **tipicamente** della seconda classe, fino alla caricatura.
:::

::: laboratorio genera
{"vista":"guida","classe":1,"guida":1}
---
Porta l'insistenza a zero, poi falla salire piano. Cerca il valore più basso che basta a rispettare la richiesta, e guarda quanta varietà resta.
:::

Con insistenza $0$ il generatore ignora la richiesta e un punto su tre finisce nella classe chiesta, come ci si aspetta con tre classi alla pari.

## Il formalismo {#formalismo}

**Dal testo ai numeri.** La frase passa per un transformer senza maschera, che la trasforma in una riga di numeri per pezzo. Durante la pulizia, a ogni passo, i posti dell'immagine fanno le domande e i pezzi della frase danno chiavi e valori: è l'attenzione fra due testi diversi, usata fra un'immagine e un testo.

Perché le parole e le figure parlino la stessa lingua si addestrano due reti su centinaia di milioni di coppie immagine e didascalia. Per ogni immagine di un lotto si chiede che la sua riga sia vicina a quella della **sua** didascalia e lontana da tutte le altre.

::: lettura Esagerare la differenza
{"w":420,"h":190,"items":[{"t":"arrow","p":[40,156,150,70],"c":"force2","w":2.8,"parte":"u"},{"t":"arrow","p":[40,156,222,96],"c":"force","w":2.8,"parte":"c"},{"t":"arrow","p":[150,70,218,94.5],"c":"muted","w":1.8},{"t":"line","p":[222,96,322.79999999999995,132.4],"c":"accent","w":1.8,"dash":true,"parte":"g"},{"t":"arrow","p":[40,156,322.79999999999995,132.4],"c":"accent","w":3.2,"parte":"g"},{"t":"circle","p":[40,156,5],"c":"ax"},{"t":"text","p":[34,180],"s":"x","size":17,"c":"ax","i":true},{"t":"text","p":[120,50],"s":"senza richiesta","size":15,"c":"force2","parte":"u"},{"t":"text","p":[236,90],"s":"con la richiesta","size":15,"c":"force","a":"start","parte":"c"},{"t":"text","p":[240,172],"s":"insistendo","size":15.5,"c":"accent","a":"start","parte":"g"}]}
---
Dal punto $x$ la rete stima il rumore due volte, senza richiesta e con la richiesta $c$. Il passo si fa con

$$\parte{g}{\hat\epsilon}=\parte{u}{\epsilon(x)}+w\,\big(\parte{c}{\epsilon(x,c)}-\parte{u}{\epsilon(x)}\big)$$

[u] senza richiesta : dove si andrebbe verso un'immagine qualunque; la rete lo impara perché ogni tanto le si nasconde la frase
[c] con la richiesta : dove si andrebbe verso un'immagine descritta da $c$
[g] insistendo : con $w=0$ si ignora la frase, con $w=1$ la si segue, con $w>1$ la si esagera
:::

I programmi più diffusi usano valori di $w$ fra $3$ e $10$. Costa due stime a ogni passo.

**Lavorare in piccolo.** Pulire $512\times512$ punti a tre colori è pesante. Una clessidra comprime prima l'immagine in un foglio più piccolo, per esempio $64\times64$ con quattro canali; si genera lì, e alla fine il disegnatore lo riapre.

**Lasciare un'impronta.** Un testo generato può portare un segno invisibile. A ogni passo una chiave segreta divide il vocabolario in due metà, «verde» e «rossa», secondo la parola precedente, e il modello sceglie un po' più spesso dalla verde. Chi ha la chiave conta le verdi: su $n$ parole, $v$ verdi danno

$$z=\frac{v-n/2}{\sqrt{n/4}}.$$

In un testo umano $z$ resta quasi sempre fra $-2$ e $2$. Il segno resiste a qualche correzione e sparisce se il testo viene riscritto da capo.

::: legge Riconoscimento in assenza di impronta
Senza un'impronta, dire «questo lo ha scritto una macchina» è una diagnosi, con falsi allarmi e casi mancati. Quanto valga un risultato positivo dipende anche da quanto sono frequenti i testi generati fra quelli esaminati.
:::

**Le domande che restano.** Un generatore impara da opere di persone.

- **Copia.** Un'immagine ripetuta molte volte nei dati può uscire quasi identica. Togliere i doppioni riduce il rischio.
- **Diritti.** Se addestrare su opere protette richieda un permesso, e di chi sia un'opera generata, dipende dal paese, e le regole stanno cambiando.
- **Persone.** Mettere un volto vero in una scena mai avvenuta può distruggere una reputazione in un'ora. In molti luoghi è vietato, e ovunque è un danno.
- **Specchio.** «Un medico», «una persona che pulisce»: senza altre indicazioni il generatore restituisce ciò che era più frequente nei dati, stereotipi compresi, e con l'insistenza li esagera.

::: approfondimento Certificazione dell'origine
Invece di cercare i falsi si può certificare il vero. Una fotocamera può firmare ogni scatto con una chiave crittografica, e ogni programma che lo modifica può aggiungere una riga firmata: ritaglio, luminosità, elemento generato. Chi guarda legge la storia dell'immagine. Uno standard aperto per queste storie è stato pubblicato nel $2022$ da un gruppo di aziende ed emittenti. Una foto senza storia resta possibile: significa soltanto che nessuno la garantisce.
:::

## Le dimostrazioni {#dimostrazione}

**Che cosa vuol dire insistere.** Il rumore stimato è legato alla direzione in cui la probabilità cresce: $\epsilon(x)=-s\,\nabla\ln p(x)$, con lo stesso $s$ per entrambe le stime. Per la regola di Bayes $\ln p(x\mid c)=\ln p(x)+\ln p(c\mid x)-\ln p(c)$, quindi $\epsilon(x,c)-\epsilon(x)=-s\,\nabla\ln p(c\mid x)$. Sostituendo,

$$\hat\epsilon=-s\,\nabla\ln\big(p(x)\,p(c\mid x)^w\big).$$

A ogni passo si sale verso le immagini per cui $p(x)\,p(c\mid x)^w$ è grande. Con $w>1$ contano di più quelle che **chiunque** etichetterebbe con $c$: le tipiche, a scapito delle rare. $\square$

**L'impronta è un test.** Senza impronta ogni parola è verde con probabilità $\tfrac12$, qualunque sia il testo, perché la divisione dipende da una chiave che l'autore ignora. Il numero delle verdi ha media $\tfrac n2$ e varianza $\tfrac n4$, e $z$ è quasi normale. Con probabilità $\tfrac12+\delta$ di scegliere verde, $z$ cresce in media come $2\delta\sqrt n$: quattro volte le parole, il doppio dell'evidenza. $\square$

**Un rivelatore senza chiave ha un limite.** Se il modello imita sempre meglio la distribuzione umana, la risposta del giudice migliore tende a $\tfrac12$ ovunque. Un rivelatore vive dei difetti del generatore, e ogni difetto corretto gli toglie qualcosa. $\square$

## Esempi svolti {#esempi}

::: esempio Diffusione in uno spazio latente
Un'immagine è $512\times512$ con tre colori. La clessidra la riduce a $64\times64$ con quattro canali. Quante volte meno numeri? Se il costo dell'attenzione cresce con il quadrato dei posti, quanto si risparmia lì, contando un posto per ogni quadretto?

**I numeri.** $786\,432$ contro $16\,384$: $48$ volte meno.

**L'attenzione.** I posti passano da $262\,144$ a $4096$, $64$ volte meno; i confronti $64^2=4096$ volte meno.

**La lettura.** È il motivo per cui questi programmi funzionano anche su un calcolatore di casa.
:::

::: esempio Rilevazione statistica di una filigrana
Un testo di $200$ parole ne contiene $130$ verdi. È un caso? E $58$ su $100$?

**Il primo.** $z=\tfrac{130-100}{\sqrt{50}}\approx 4{,}24$: a caso succede circa una volta su centomila.

**Il secondo.** $z=\tfrac{58-50}{5}=1{,}6$: a caso succede più di cinque volte su cento.

**La lettura.** La quota di verdi è simile, $65\%$ e $58\%$. La differenza la fa la lunghezza: su un messaggio breve l'impronta è muta.
:::

::: esempio Falsi positivi di un rivelatore
Un rivelatore senza chiave riconosce il $90\%$ dei temi scritti da una macchina e accusa per errore il $2\%$ di quelli scritti da studenti. In una scuola il $5\%$ dei temi è generato. Un tema viene segnalato: con quale probabilità è davvero generato?

**Le segnalazioni.** $0{,}05\cdot0{,}9=0{,}045$ giuste e $0{,}95\cdot0{,}02=0{,}019$ sbagliate.

**La probabilità.** $\tfrac{0{,}045}{0{,}064}\approx 70\%$.

**La lettura.** Tre studenti segnalati su dieci sono innocenti. E chi scrive in una lingua che sta imparando, con frasi semplici, viene accusato più spesso degli altri. Una segnalazione apre un colloquio, e da sola non prova nulla.
:::

```python Scrivere con l'impronta
from math import sqrt
from random import Random

vocabolario = [f"w{i}" for i in range(500)]

def verdi(prima, chiave):
    r = Random(f"{chiave}-{prima}")
    return set(r.sample(vocabolario, 250))

def scrivi(n, spinta, r, chiave="gaia"):
    testo = ["w0"]
    while len(testo) <= n:
        w = r.choice(vocabolario)
        if w in verdi(testo[-1], chiave) or r.random() > spinta:
            testo.append(w)
    return testo

def z(testo, chiave="gaia"):
    v = sum(b in verdi(a, chiave) for a, b in zip(testo, testo[1:]))
    n = len(testo) - 1
    return (v - n / 2) / sqrt(n / 4)

r = Random(8)
umano, segnato = scrivi(400, 0, r), scrivi(400, 0.6, r)
ritoccato = [r.choice(vocabolario) if r.random() < 0.3 else w for w in segnato]
print(f"{z(umano):.1f} {z(segnato):.1f} {z(ritoccato):.1f} {z(segnato, 'altra'):.1f}")
print([round(z(segnato[:n + 1]), 1) for n in (25, 50, 100, 200)])
>>> uscita
-1.4 8.2 3.3 1.4
[0.6, 1.4, 3.0, 4.7]
```

Nell'ordine: un testo senza impronta, uno con, lo stesso con il $30\%$ delle parole cambiate, e l'impronta cercata con una chiave sbagliata. La seconda riga mostra come l'evidenza cresce con la lunghezza.

## Gli errori tipici {#errori}

::: errore Guida eccessiva
Fino a un certo punto le immagini migliorano, perché quelle fuori tema spariscono. Oltre, i colori si saturano, i soggetti diventano tutti uguali, e gli stereotipi si accentuano.
:::

::: errore Riconoscimento visivo dei falsi
Le mani con sei dita erano un difetto di una certa epoca. I segni di oggi saranno corretti domani. Per una foto importante si cerca la fonte: chi l'ha scattata, dove, chi altro era presente, dove è uscita per la prima volta.
:::

::: errore Assenza di filigrana intesa come prova
L'impronta c'è se chi genera la mette. La sua assenza dice poco: il testo può venire da una persona, da un altro modello, o essere stato riscritto.
:::

## Esercizi {#esercizi}

::: esercizio Passo di diffusione guidata [base]
Senza richiesta la rete stima $\epsilon=(0{,}2;-0{,}4)$, con la richiesta $(0{,}5;-0{,}1)$. Calcola $\hat\epsilon$ con $w=0$, $w=1$ e $w=4$.
>>> soluzione
**La differenza** è $(0{,}3;0{,}3)$.
---
**I tre casi.** $(0{,}2;-0{,}4)$; $(0{,}5;-0{,}1)$; $(0{,}2+1{,}2;-0{,}4+1{,}2)=(1{,}4;0{,}8)$.
:::

::: esercizio Soglia di rilevazione della filigrana [base]
Quante parole verdi servono, su $400$, per arrivare a $z=4$? E su $100$? Che percentuali sono?
>>> soluzione
**Su $400$.** $200+4\cdot10=240$, il $60\%$.
---
**Su $100$.** $50+4\cdot5=70$, il $70\%$.
:::

::: esercizio Perdita contrastiva fra testi e immagini [medio]
In un lotto di quattro coppie, le somiglianze fra la prima immagine e le quattro didascalie sono $5$, $2$, $1$, $1$. Con una softmax, quale probabilità riceve la didascalia giusta, la prima? Quale perdita? Perché lotti più grandi rendono il compito più istruttivo?
>>> soluzione
**Gli esponenziali.** $148{,}4$; $7{,}39$; $2{,}72$; $2{,}72$, somma $161{,}2$.
---
**La probabilità.** $\tfrac{148{,}4}{161{,}2}\approx 0{,}92$, perdita $-\ln0{,}92\approx 0{,}083$.
---
**I lotti grandi** contengono didascalie quasi giuste: per distinguere «volpe che dorme» da «volpe che legge» la rete deve guardare i dettagli.
:::

::: esercizio Frequenza necessaria per una segnalazione affidabile [medio]
Con il rivelatore dell'esempio, quanto deve essere la quota di temi generati perché una segnalazione sia giusta nel $95\%$ dei casi? E, restando al $5\%$ di generati, quanto deve scendere la quota di accuse sbagliate?
>>> soluzione
**La quota.** Serve $\tfrac{0{,}9q}{0{,}02(1-q)}=19$, cioè $\tfrac q{1-q}=0{,}422$ e $q\approx 30\%$.
---
**Le accuse.** $\tfrac{0{,}045}{0{,}95f}=19$ dà $f\approx 0{,}25\%$: otto volte più severo.
:::

::: esercizio Composizione di due condizioni [avanzato]
Vuoi immagini descritte **insieme** da $c_1$ e da $c_2$, e hai una rete che stima il rumore con una richiesta alla volta. Supponendo che, data l'immagine, le due etichette siano indipendenti, scrivi la stima da usare. Come cambia se vuoi $c_1$ e **mai** $c_2$? Quale rischio vedi?
>>> soluzione
**Insieme.** $p(x)\,p(c_1\mid x)\,p(c_2\mid x)$ dà $\hat\epsilon=\epsilon(x)+w_1\big(\epsilon(x,c_1)-\epsilon(x)\big)+w_2\big(\epsilon(x,c_2)-\epsilon(x)\big)$.
---
**Mai $c_2$.** Si prende $w_2<0$: ci si allontana da ciò che $c_2$ descrive.
---
**Il rischio.** Allontanarsi porta in zone dove $p(c_2\mid x)$ è piccola, anche se sono immagini improbabili o strane: la dose va tenuta bassa. E se nei dati $c_1$ e $c_2$ compaiono quasi sempre insieme, togliere l'una indebolisce anche l'altra.
:::

## Hai capito? {#domande}

::: domanda Ruolo della condizione nella rete
In un generatore dal rumore la frase dell'utente entra…
( ) alla fine, per scartare le immagini fuori tema. | Si può fare anche questo, ed è un controllo in più.
(x) a ogni passo, e sposta la stima del rumore. | La stessa rete stima con e senza la frase, e la differenza guida il passo.
( ) una volta sola, per scegliere un'immagine da un archivio. | Nessun archivio viene consultato: l'immagine si forma dal rumore.
:::

::: domanda Verifica di un'immagine sospetta
Ricevi la foto di un politico in una situazione imbarazzante. Qual è la verifica più solida?
(x) Risalire a chi l'ha pubblicata per primo e cercare conferme indipendenti. | La provenienza resta un buon criterio anche quando i falsi diventano perfetti.
( ) Passarla in un rivelatore automatico. | Dà una probabilità, con falsi allarmi in entrambi i versi.
( ) Ingrandirla e cercare dita o ombre sbagliate. | Oggi può aiutare, domani no, e una foto vera può avere difetti.
:::

::: domanda Interpretazione di un punteggio basso
Cerchi l'impronta di un certo modello in un articolo, e $z=0{,}3$. Che cosa concludi?
( ) Lo ha scritto una persona. | Potrebbe venire da un altro modello, o essere stato riscritto.
( ) Lo ha scritto quel modello, con poca insistenza. | Un valore così è quello tipico di qualunque testo.
(x) Manca la prova che venga, così com'è, da quel modello. | È tutto ciò che il test può dire.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La richiesta guida ogni passo: la differenza fra la stima con e senza la frase si può seguire o esagerare.
- Più insistenza dà più aderenza e meno varietà, con stereotipi più marcati.
- Un'impronta messa da chi genera si verifica con un test; senza impronta si fanno diagnosi incerte.
- Per le cose importanti si cerca la provenienza.
:::

**Prima di questa lezione**: [Modelli di diffusione](unit:modelli-generativi-3); [Scelta della soglia e curva ROC](unit:classificazione-3).

**Dopo questa lezione**: [Equità e affidabilità dei modelli](unit:spiegabilita-e-limiti-4).

**Per approfondire**: J. Ho, T. Salimans, «Classifier-Free Diffusion Guidance», 2022; R. Rombach e altri, «High-Resolution Image Synthesis with Latent Diffusion Models», 2022; J. Kirchenbauer e altri, «A Watermark for Large Language Models», 2023.
