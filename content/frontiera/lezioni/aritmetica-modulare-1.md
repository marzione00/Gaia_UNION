---
unit: aritmetica-modulare-1
titolo: Aritmetica delle classi di resto
sottotitolo: Contare in tondo: sommare e moltiplicare badando soltanto al resto
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ultima cifra di una potenza
Il numero $7^{2026}$ ha più di millesettecento cifre. Qual è l'ultima?
:::

Calcolarlo tutto per guardarne una sola cifra è uno spreco. Le ultime cifre delle potenze di $7$ sono $7,9,3,1,7,9,3,1,\dots$: si ripetono ogni quattro. Diviso per $4$, $2026$ dà resto $2$, quindi la cifra è la seconda del giro, $9$. Il ragionamento ha ignorato tutto tranne i resti, due volte. Orologi, calendari, turni di guardia, codici di controllo e messaggi cifrati funzionano allo stesso modo: ciò che conta è dove ci si ferma dopo molti giri.

## L'idea in parole {#idea}

::: idea Avvolgere la retta attorno a un cerchio
Si prende la linea dei numeri interi e la si avvolge attorno a un cerchio con $n$ posti. Numeri che cadono nello stesso posto si considerano uguali. Ne restano $n$, e con essi si può ancora sommare, sottrarre e moltiplicare: il risultato cade sempre nel posto giusto, qualunque rappresentante si sia scelto.
:::

Alle $22$ si parte per un viaggio di $9$ ore, e si arriva alle $7$. Nessuno dice alle $31$. L'orologio somma e butta via i giri interi, e chi lo legge è contento così.

L'analogia ha due limiti.

- Su un orologio si sommano ore, e moltiplicare ore per ore è senza senso. Nell'aritmetica modulare la moltiplicazione c'è, ed è la parte più interessante.
- Buttare via i giri fa perdere qualcosa: dall'ora di arrivo è impossibile risalire a quanti giorni sono passati. Anche i confronti «maggiore» e «minore» si perdono.

## L'esperimento guidato {#esperimento}

::: previsione Periodo di una somma ripetuta
Su un orologio con $12$ ore si parte da $0$ e si avanza sempre di $5$. Quante ore diverse si toccano prima di tornare a $0$?
( ) $3$
( ) $5$
( ) $6$
(x) Tutte e $12$.
>>> esito
$0,5,10,3,8,1,6,11,4,9,2,7$ e poi $0$. Con passo $4$ si toccherebbero soltanto $0,4,8$. La differenza sta nel divisore comune: $5$ e $12$ non ne hanno, $4$ e $12$ ne hanno uno grande.
:::

::: laboratorio orologio
{"vista":"giri","n":12,"a":5,"operazione":"piu","scelte":[{"nome":"somma 5","n":12,"a":5,"operazione":"piu"},{"nome":"somma 8","n":12,"a":8,"operazione":"piu"},{"nome":"moltiplica per 5","n":12,"a":5,"operazione":"per"},{"nome":"moltiplica per 3","n":12,"a":3,"operazione":"per"}]}
---
Ogni freccia porta da un'ora a quella che si ottiene con la mossa. Con «somma» cambia il passo e conta i giri: quanti sono, e quanto è lungo ciascuno? Con «moltiplica» ci sono frecce che si scontrano: per quali numeri accade?
:::

Sommando $a$ su un quadrante di $n$ ore, i giri sono tanti quanto il massimo comune divisore di $a$ e $n$, tutti della stessa lunghezza. Moltiplicando le cose cambiano. Per $5$ ogni ora va in una diversa. Per $3$ le ore $1$, $5$ e $9$ finiscono tutte nel $3$, e da lì è impossibile tornare indietro. Anche qui decide il divisore comune, e la prossima lezione spiega come.

## Il formalismo {#formalismo}

Dividere $a$ per $n>0$ significa scrivere $a=qn+r$ con $0\le r<n$. Il **quoziente** $q$ e il **resto** $r$ esistono e sono unici, anche per $a$ negativo: $-7=(-2)\cdot5+3$, quindi $-7$ diviso $5$ dà resto $3$.

::: definizione Congruenza
$a$ e $b$ sono **congrui modulo $n$**, e si scrive $a\equiv b\pmod n$, se hanno lo stesso resto nella divisione per $n$, cioè se $n$ divide $a-b$.
:::

::: lettura I numeri avvolti attorno a cinque posti
{"w":420,"h":274,"items":[{"t":"line","p":[206.0,122.0,206.0,14.0],"c":"force3","w":1.2,"dash":true,"parte":"n"},{"t":"line","p":[221.2,133.1,323.9,99.7],"c":"force3","w":1.2,"dash":true,"parte":"n"},{"t":"line","p":[215.4,150.9,278.9,238.3],"c":"force3","w":1.2,"dash":true,"parte":"n"},{"t":"line","p":[196.6,150.9,133.1,238.3],"c":"force3","w":1.2,"dash":true,"parte":"n"},{"t":"line","p":[190.8,133.1,88.1,99.7],"c":"force3","w":1.2,"dash":true,"parte":"n"},{"t":"poly","pts":[[206.0,110.0],[212.1,109.5],[218.3,110.4],[224.5,112.6],[230.2,116.2],[235.2,121.2],[239.1,127.2],[241.7,134.2],[242.9,141.9],[242.3,149.8],[240.1,157.7],[236.1,165.1],[230.5,171.7],[223.4,177.0],[215.1,180.9],[206.0,183.0],[196.4,183.1],[186.8,181.2],[177.6,177.2],[169.2,171.1],[162.1,163.3],[156.7,154.0],[153.4,143.5],[152.2,132.3],[153.5,120.9],[157.2,109.8],[163.3,99.5],[171.6,90.6],[181.7,83.4],[193.3,78.5],[206.0,76.0],[219.1,76.2],[232.1,79.3],[244.4,85.1],[255.4,93.5],[264.6,104.2],[271.4,116.7],[275.6,130.7],[276.7,145.4],[274.7,160.3],[269.5,174.7],[261.3,187.8],[250.4,199.2],[237.2,208.1],[222.2,214.2],[206.0,217.0],[189.3,216.4],[172.9,212.2],[157.6,204.7],[143.9,193.9],[132.7,180.3],[124.4,164.5],[119.5,147.1],[118.4,128.8],[121.2,110.4],[127.8,92.8],[138.0,76.8],[151.6,63.1],[167.9,52.4],[186.3,45.2],[206.0,42.0],[226.2,43.0],[246.0,48.2],[264.4,57.6],[280.7,70.7],[294.0,87.2],[303.8,106.2],[309.4,127.1],[310.5,149.0],[307.0,170.8],[299.0,191.7],[286.6,210.6],[270.4,226.7],[251.0,239.2],[229.3,247.4],[206.0,251.0],[182.3,249.6],[159.1,243.3],[137.6,232.2],[118.7,216.6],[103.2,197.3],[92.1,175.0],[85.7,150.6],[84.6,125.2],[88.8,99.9]],"c":"muted","w":2},{"t":"circle","p":[206.0,110.0,11.5],"c":"body"},{"t":"poly","pts":[[217.5,110.0],[217.5,109.0],[217.3,108.0],[217.1,107.0],[216.8,106.1],[216.4,105.1],[216.0,104.2],[215.4,103.4],[214.8,102.6],[214.1,101.9],[213.4,101.2],[212.6,100.6],[211.8,100.0],[210.9,99.6],[209.9,99.2],[209.0,98.9],[208.0,98.7],[207.0,98.5],[206.0,98.5],[205.0,98.5],[204.0,98.7],[203.0,98.9],[202.1,99.2],[201.1,99.6],[200.2,100.0],[199.4,100.6],[198.6,101.2],[197.9,101.9],[197.2,102.6],[196.6,103.4],[196.0,104.2],[195.6,105.1],[195.2,106.1],[194.9,107.0],[194.7,108.0],[194.5,109.0],[194.5,110.0],[194.5,111.0],[194.7,112.0],[194.9,113.0],[195.2,113.9],[195.6,114.9],[196.0,115.8],[196.6,116.6],[197.2,117.4],[197.9,118.1],[198.6,118.8],[199.4,119.4],[200.2,120.0],[201.1,120.4],[202.1,120.8],[203.0,121.1],[204.0,121.3],[205.0,121.5],[206.0,121.5],[207.0,121.5],[208.0,121.3],[209.0,121.1],[209.9,120.8],[210.9,120.4],[211.8,120.0],[212.6,119.4],[213.4,118.8],[214.1,118.1],[214.8,117.4],[215.4,116.6],[216.0,115.8],[216.4,114.9],[216.8,113.9],[217.1,113.0],[217.3,112.0],[217.5,111.0],[217.5,110.0]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[206.0,115.5],"s":"0","c":"ax","size":13},{"t":"circle","p":[239.1,127.2,11.5],"c":"body"},{"t":"poly","pts":[[250.6,127.2],[250.6,126.2],[250.4,125.2],[250.2,124.2],[249.9,123.3],[249.5,122.3],[249.1,121.5],[248.5,120.6],[247.9,119.8],[247.2,119.1],[246.5,118.4],[245.7,117.8],[244.8,117.2],[244.0,116.8],[243.0,116.4],[242.1,116.1],[241.1,115.9],[240.1,115.7],[239.1,115.7],[238.1,115.7],[237.1,115.9],[236.1,116.1],[235.2,116.4],[234.2,116.8],[233.3,117.2],[232.5,117.8],[231.7,118.4],[231.0,119.1],[230.3,119.8],[229.7,120.6],[229.1,121.5],[228.7,122.3],[228.3,123.3],[228.0,124.2],[227.8,125.2],[227.6,126.2],[227.6,127.2],[227.6,128.2],[227.8,129.2],[228.0,130.2],[228.3,131.1],[228.7,132.1],[229.1,133.0],[229.7,133.8],[230.3,134.6],[231.0,135.3],[231.7,136.0],[232.5,136.6],[233.3,137.2],[234.2,137.6],[235.2,138.0],[236.1,138.3],[237.1,138.5],[238.1,138.7],[239.1,138.7],[240.1,138.7],[241.1,138.5],[242.1,138.3],[243.0,138.0],[244.0,137.6],[244.8,137.2],[245.7,136.6],[246.5,136.0],[247.2,135.3],[247.9,134.6],[248.5,133.8],[249.1,132.9],[249.5,132.1],[249.9,131.1],[250.2,130.2],[250.4,129.2],[250.6,128.2],[250.6,127.2]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[239.1,132.7],"s":"1","c":"ax","size":13},{"t":"circle","p":[230.5,171.7,11.5],"c":"body","parte":"b"},{"t":"poly","pts":[[242.0,171.7],[242.0,170.7],[241.8,169.7],[241.6,168.7],[241.3,167.8],[240.9,166.8],[240.5,165.9],[239.9,165.1],[239.3,164.3],[238.6,163.6],[237.9,162.9],[237.1,162.3],[236.2,161.7],[235.4,161.3],[234.4,160.9],[233.5,160.6],[232.5,160.4],[231.5,160.2],[230.5,160.2],[229.5,160.2],[228.5,160.4],[227.5,160.6],[226.6,160.9],[225.6,161.3],[224.8,161.7],[223.9,162.3],[223.1,162.9],[222.4,163.6],[221.7,164.3],[221.1,165.1],[220.5,165.9],[220.1,166.8],[219.7,167.8],[219.4,168.7],[219.2,169.7],[219.0,170.7],[219.0,171.7],[219.0,172.7],[219.2,173.7],[219.4,174.7],[219.7,175.6],[220.1,176.6],[220.5,177.4],[221.1,178.3],[221.7,179.1],[222.4,179.8],[223.1,180.5],[223.9,181.1],[224.8,181.7],[225.6,182.1],[226.6,182.5],[227.5,182.8],[228.5,183.0],[229.5,183.2],[230.5,183.2],[231.5,183.2],[232.5,183.0],[233.5,182.8],[234.4,182.5],[235.4,182.1],[236.2,181.7],[237.1,181.1],[237.9,180.5],[238.6,179.8],[239.3,179.1],[239.9,178.3],[240.5,177.4],[240.9,176.6],[241.3,175.6],[241.6,174.7],[241.8,173.7],[242.0,172.7],[242.0,171.7]],"close":true,"c":"force","w":2.2,"parte":"b"},{"t":"text","p":[230.5,177.2],"s":"2","c":"force","size":13,"parte":"b"},{"t":"circle","p":[177.6,177.2,11.5],"c":"body"},{"t":"poly","pts":[[189.1,177.2],[189.1,176.2],[188.9,175.2],[188.7,174.2],[188.4,173.3],[188.0,172.3],[187.6,171.4],[187.0,170.6],[186.4,169.8],[185.7,169.1],[185.0,168.4],[184.2,167.8],[183.3,167.2],[182.5,166.8],[181.5,166.4],[180.6,166.1],[179.6,165.9],[178.6,165.7],[177.6,165.7],[176.6,165.7],[175.6,165.9],[174.6,166.1],[173.7,166.4],[172.7,166.8],[171.8,167.2],[171.0,167.8],[170.2,168.4],[169.5,169.1],[168.8,169.8],[168.2,170.6],[167.6,171.4],[167.2,172.3],[166.8,173.3],[166.5,174.2],[166.3,175.2],[166.1,176.2],[166.1,177.2],[166.1,178.2],[166.3,179.2],[166.5,180.2],[166.8,181.1],[167.2,182.1],[167.6,182.9],[168.2,183.8],[168.8,184.6],[169.5,185.3],[170.2,186.0],[171.0,186.6],[171.8,187.2],[172.7,187.6],[173.7,188.0],[174.6,188.3],[175.6,188.5],[176.6,188.7],[177.6,188.7],[178.6,188.7],[179.6,188.5],[180.6,188.3],[181.5,188.0],[182.5,187.6],[183.3,187.2],[184.2,186.6],[185.0,186.0],[185.7,185.3],[186.4,184.6],[187.0,183.8],[187.6,182.9],[188.0,182.1],[188.4,181.1],[188.7,180.2],[188.9,179.2],[189.1,178.2],[189.1,177.2]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[177.6,182.7],"s":"3","c":"ax","size":13},{"t":"circle","p":[153.5,120.9,11.5],"c":"body"},{"t":"poly","pts":[[165.0,120.9],[165.0,119.9],[164.8,118.9],[164.6,117.9],[164.3,117.0],[163.9,116.0],[163.5,115.2],[162.9,114.3],[162.3,113.5],[161.6,112.8],[160.9,112.1],[160.1,111.5],[159.2,110.9],[158.4,110.5],[157.4,110.1],[156.5,109.8],[155.5,109.6],[154.5,109.4],[153.5,109.4],[152.5,109.4],[151.5,109.6],[150.5,109.8],[149.6,110.1],[148.6,110.5],[147.8,110.9],[146.9,111.5],[146.1,112.1],[145.4,112.8],[144.7,113.5],[144.1,114.3],[143.5,115.2],[143.1,116.0],[142.7,117.0],[142.4,117.9],[142.2,118.9],[142.0,119.9],[142.0,120.9],[142.0,121.9],[142.2,122.9],[142.4,123.9],[142.7,124.8],[143.1,125.8],[143.5,126.7],[144.1,127.5],[144.7,128.3],[145.4,129.0],[146.1,129.7],[146.9,130.3],[147.8,130.9],[148.6,131.3],[149.6,131.7],[150.5,132.0],[151.5,132.2],[152.5,132.4],[153.5,132.4],[154.5,132.4],[155.5,132.2],[156.5,132.0],[157.4,131.7],[158.4,131.3],[159.2,130.9],[160.1,130.3],[160.9,129.7],[161.6,129.0],[162.3,128.3],[162.9,127.5],[163.5,126.7],[163.9,125.8],[164.3,124.8],[164.6,123.9],[164.8,122.9],[165.0,121.9],[165.0,120.9]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[153.5,126.4],"s":"4","c":"ax","size":13},{"t":"circle","p":[206.0,76.0,11.5],"c":"body"},{"t":"poly","pts":[[217.5,76.0],[217.5,75.0],[217.3,74.0],[217.1,73.0],[216.8,72.1],[216.4,71.1],[216.0,70.2],[215.4,69.4],[214.8,68.6],[214.1,67.9],[213.4,67.2],[212.6,66.6],[211.8,66.0],[210.9,65.6],[209.9,65.2],[209.0,64.9],[208.0,64.7],[207.0,64.5],[206.0,64.5],[205.0,64.5],[204.0,64.7],[203.0,64.9],[202.1,65.2],[201.1,65.6],[200.2,66.0],[199.4,66.6],[198.6,67.2],[197.9,67.9],[197.2,68.6],[196.6,69.4],[196.0,70.2],[195.6,71.1],[195.2,72.1],[194.9,73.0],[194.7,74.0],[194.5,75.0],[194.5,76.0],[194.5,77.0],[194.7,78.0],[194.9,79.0],[195.2,79.9],[195.6,80.9],[196.0,81.8],[196.6,82.6],[197.2,83.4],[197.9,84.1],[198.6,84.8],[199.4,85.4],[200.2,86.0],[201.1,86.4],[202.1,86.8],[203.0,87.1],[204.0,87.3],[205.0,87.5],[206.0,87.5],[207.0,87.5],[208.0,87.3],[209.0,87.1],[209.9,86.8],[210.9,86.4],[211.8,86.0],[212.6,85.4],[213.4,84.8],[214.1,84.1],[214.8,83.4],[215.4,82.6],[216.0,81.8],[216.4,80.9],[216.8,79.9],[217.1,79.0],[217.3,78.0],[217.5,77.0],[217.5,76.0]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[206.0,81.5],"s":"5","c":"ax","size":13},{"t":"circle","p":[271.4,116.7,11.5],"c":"body"},{"t":"poly","pts":[[282.9,116.7],[282.9,115.7],[282.7,114.7],[282.5,113.7],[282.2,112.8],[281.8,111.8],[281.4,111.0],[280.8,110.1],[280.2,109.3],[279.5,108.6],[278.8,107.9],[278.0,107.3],[277.1,106.7],[276.3,106.3],[275.3,105.9],[274.4,105.6],[273.4,105.4],[272.4,105.2],[271.4,105.2],[270.4,105.2],[269.4,105.4],[268.4,105.6],[267.5,105.9],[266.5,106.3],[265.6,106.7],[264.8,107.3],[264.0,107.9],[263.3,108.6],[262.6,109.3],[262.0,110.1],[261.4,111.0],[261.0,111.8],[260.6,112.8],[260.3,113.7],[260.1,114.7],[259.9,115.7],[259.9,116.7],[259.9,117.7],[260.1,118.7],[260.3,119.7],[260.6,120.6],[261.0,121.6],[261.4,122.5],[262.0,123.3],[262.6,124.1],[263.3,124.8],[264.0,125.5],[264.8,126.1],[265.6,126.7],[266.5,127.1],[267.5,127.5],[268.4,127.8],[269.4,128.0],[270.4,128.2],[271.4,128.2],[272.4,128.2],[273.4,128.0],[274.4,127.8],[275.3,127.5],[276.3,127.1],[277.1,126.7],[278.0,126.1],[278.8,125.5],[279.5,124.8],[280.2,124.1],[280.8,123.3],[281.4,122.5],[281.8,121.6],[282.2,120.6],[282.5,119.7],[282.7,118.7],[282.9,117.7],[282.9,116.7]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[271.4,122.2],"s":"6","c":"ax","size":13},{"t":"circle","p":[250.4,199.2,11.5],"c":"body","parte":"c"},{"t":"poly","pts":[[261.9,199.2],[261.9,198.2],[261.7,197.2],[261.5,196.2],[261.2,195.3],[260.8,194.3],[260.4,193.4],[259.8,192.6],[259.2,191.8],[258.5,191.1],[257.8,190.4],[257.0,189.8],[256.2,189.2],[255.3,188.8],[254.3,188.4],[253.4,188.1],[252.4,187.9],[251.4,187.7],[250.4,187.7],[249.4,187.7],[248.4,187.9],[247.4,188.1],[246.5,188.4],[245.5,188.8],[244.7,189.2],[243.8,189.8],[243.0,190.4],[242.3,191.1],[241.6,191.8],[241.0,192.6],[240.4,193.4],[240.0,194.3],[239.6,195.3],[239.3,196.2],[239.1,197.2],[238.9,198.2],[238.9,199.2],[238.9,200.2],[239.1,201.2],[239.3,202.2],[239.6,203.1],[240.0,204.1],[240.4,204.9],[241.0,205.8],[241.6,206.6],[242.3,207.3],[243.0,208.0],[243.8,208.6],[244.7,209.2],[245.5,209.6],[246.5,210.0],[247.4,210.3],[248.4,210.5],[249.4,210.7],[250.4,210.7],[251.4,210.7],[252.4,210.5],[253.4,210.3],[254.3,210.0],[255.3,209.6],[256.1,209.2],[257.0,208.6],[257.8,208.0],[258.5,207.3],[259.2,206.6],[259.8,205.8],[260.4,204.9],[260.8,204.1],[261.2,203.1],[261.5,202.2],[261.7,201.2],[261.9,200.2],[261.9,199.2]],"close":true,"c":"force4","w":2.2,"parte":"c"},{"t":"text","p":[250.4,204.7],"s":"7","c":"force4","size":13,"parte":"c"},{"t":"circle","p":[157.6,204.7,11.5],"c":"body"},{"t":"poly","pts":[[169.1,204.7],[169.1,203.7],[168.9,202.7],[168.7,201.7],[168.4,200.8],[168.0,199.8],[167.6,198.9],[167.0,198.1],[166.4,197.3],[165.7,196.6],[165.0,195.9],[164.2,195.3],[163.3,194.7],[162.5,194.3],[161.5,193.9],[160.6,193.6],[159.6,193.4],[158.6,193.2],[157.6,193.2],[156.6,193.2],[155.6,193.4],[154.6,193.6],[153.7,193.9],[152.7,194.3],[151.8,194.7],[151.0,195.3],[150.2,195.9],[149.5,196.6],[148.8,197.3],[148.2,198.1],[147.6,198.9],[147.2,199.8],[146.8,200.8],[146.5,201.7],[146.3,202.7],[146.1,203.7],[146.1,204.7],[146.1,205.7],[146.3,206.7],[146.5,207.7],[146.8,208.6],[147.2,209.6],[147.6,210.4],[148.2,211.3],[148.8,212.1],[149.5,212.8],[150.2,213.5],[151.0,214.1],[151.8,214.7],[152.7,215.1],[153.7,215.5],[154.6,215.8],[155.6,216.0],[156.6,216.2],[157.6,216.2],[158.6,216.2],[159.6,216.0],[160.6,215.8],[161.5,215.5],[162.5,215.1],[163.3,214.7],[164.2,214.1],[165.0,213.5],[165.7,212.8],[166.4,212.1],[167.0,211.3],[167.6,210.4],[168.0,209.6],[168.4,208.6],[168.7,207.7],[168.9,206.7],[169.1,205.7],[169.1,204.7]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[157.6,210.2],"s":"8","c":"ax","size":13},{"t":"circle","p":[121.2,110.4,11.5],"c":"body"},{"t":"poly","pts":[[132.7,110.4],[132.7,109.4],[132.5,108.4],[132.3,107.4],[132.0,106.5],[131.6,105.5],[131.2,104.7],[130.6,103.8],[130.0,103.0],[129.3,102.3],[128.6,101.6],[127.8,101.0],[127.0,100.4],[126.1,100.0],[125.1,99.6],[124.2,99.3],[123.2,99.1],[122.2,98.9],[121.2,98.9],[120.2,98.9],[119.2,99.1],[118.2,99.3],[117.3,99.6],[116.3,100.0],[115.5,100.4],[114.6,101.0],[113.8,101.6],[113.1,102.3],[112.4,103.0],[111.8,103.8],[111.2,104.7],[110.8,105.5],[110.4,106.5],[110.1,107.4],[109.9,108.4],[109.7,109.4],[109.7,110.4],[109.7,111.4],[109.9,112.4],[110.1,113.4],[110.4,114.3],[110.8,115.3],[111.2,116.2],[111.8,117.0],[112.4,117.8],[113.1,118.5],[113.8,119.2],[114.6,119.8],[115.5,120.4],[116.3,120.8],[117.3,121.2],[118.2,121.5],[119.2,121.7],[120.2,121.9],[121.2,121.9],[122.2,121.9],[123.2,121.7],[124.2,121.5],[125.1,121.2],[126.1,120.8],[126.9,120.4],[127.8,119.8],[128.6,119.2],[129.3,118.5],[130.0,117.8],[130.6,117.0],[131.2,116.2],[131.6,115.3],[132.0,114.3],[132.3,113.4],[132.5,112.4],[132.7,111.4],[132.7,110.4]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[121.2,115.9],"s":"9","c":"ax","size":13},{"t":"circle","p":[206.0,42.0,11.5],"c":"body"},{"t":"poly","pts":[[217.5,42.0],[217.5,41.0],[217.3,40.0],[217.1,39.0],[216.8,38.1],[216.4,37.1],[216.0,36.2],[215.4,35.4],[214.8,34.6],[214.1,33.9],[213.4,33.2],[212.6,32.6],[211.8,32.0],[210.9,31.6],[209.9,31.2],[209.0,30.9],[208.0,30.7],[207.0,30.5],[206.0,30.5],[205.0,30.5],[204.0,30.7],[203.0,30.9],[202.1,31.2],[201.1,31.6],[200.2,32.0],[199.4,32.6],[198.6,33.2],[197.9,33.9],[197.2,34.6],[196.6,35.4],[196.0,36.2],[195.6,37.1],[195.2,38.1],[194.9,39.0],[194.7,40.0],[194.5,41.0],[194.5,42.0],[194.5,43.0],[194.7,44.0],[194.9,45.0],[195.2,45.9],[195.6,46.9],[196.0,47.8],[196.6,48.6],[197.2,49.4],[197.9,50.1],[198.6,50.8],[199.4,51.4],[200.2,52.0],[201.1,52.4],[202.1,52.8],[203.0,53.1],[204.0,53.3],[205.0,53.5],[206.0,53.5],[207.0,53.5],[208.0,53.3],[209.0,53.1],[209.9,52.8],[210.9,52.4],[211.8,52.0],[212.6,51.4],[213.4,50.8],[214.1,50.1],[214.8,49.4],[215.4,48.6],[216.0,47.8],[216.4,46.9],[216.8,45.9],[217.1,45.0],[217.3,44.0],[217.5,43.0],[217.5,42.0]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[206.0,47.5],"s":"10","c":"ax","size":13},{"t":"circle","p":[303.8,106.2,11.5],"c":"body"},{"t":"poly","pts":[[315.3,106.2],[315.3,105.2],[315.1,104.2],[314.9,103.2],[314.6,102.3],[314.2,101.3],[313.8,100.5],[313.2,99.6],[312.6,98.8],[311.9,98.1],[311.2,97.4],[310.4,96.8],[309.6,96.2],[308.7,95.8],[307.7,95.4],[306.8,95.1],[305.8,94.9],[304.8,94.7],[303.8,94.7],[302.8,94.7],[301.8,94.9],[300.8,95.1],[299.9,95.4],[298.9,95.8],[298.1,96.2],[297.2,96.8],[296.4,97.4],[295.7,98.1],[295.0,98.8],[294.4,99.6],[293.8,100.5],[293.4,101.3],[293.0,102.3],[292.7,103.2],[292.5,104.2],[292.3,105.2],[292.3,106.2],[292.3,107.2],[292.5,108.2],[292.7,109.2],[293.0,110.1],[293.4,111.1],[293.8,112.0],[294.4,112.8],[295.0,113.6],[295.7,114.3],[296.4,115.0],[297.2,115.6],[298.1,116.2],[298.9,116.6],[299.9,117.0],[300.8,117.3],[301.8,117.5],[302.8,117.7],[303.8,117.7],[304.8,117.7],[305.8,117.5],[306.8,117.3],[307.7,117.0],[308.7,116.6],[309.6,116.2],[310.4,115.6],[311.2,115.0],[311.9,114.3],[312.6,113.6],[313.2,112.8],[313.8,112.0],[314.2,111.1],[314.6,110.1],[314.9,109.2],[315.1,108.2],[315.3,107.2],[315.3,106.2]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[303.8,111.7],"s":"11","c":"ax","size":13},{"t":"circle","p":[270.4,226.7,11.5],"c":"body","parte":"a"},{"t":"poly","pts":[[281.9,226.7],[281.9,225.7],[281.7,224.7],[281.5,223.7],[281.2,222.8],[280.8,221.8],[280.4,220.9],[279.8,220.1],[279.2,219.3],[278.5,218.6],[277.8,217.9],[277.0,217.3],[276.1,216.7],[275.3,216.3],[274.3,215.9],[273.4,215.6],[272.4,215.4],[271.4,215.2],[270.4,215.2],[269.4,215.2],[268.4,215.4],[267.4,215.6],[266.5,215.9],[265.5,216.3],[264.6,216.7],[263.8,217.3],[263.0,217.9],[262.3,218.6],[261.6,219.3],[261.0,220.1],[260.4,220.9],[260.0,221.8],[259.6,222.8],[259.3,223.7],[259.1,224.7],[258.9,225.7],[258.9,226.7],[258.9,227.7],[259.1,228.7],[259.3,229.7],[259.6,230.6],[260.0,231.6],[260.4,232.4],[261.0,233.3],[261.6,234.1],[262.3,234.8],[263.0,235.5],[263.8,236.1],[264.6,236.7],[265.5,237.1],[266.5,237.5],[267.4,237.8],[268.4,238.0],[269.4,238.2],[270.4,238.2],[271.4,238.2],[272.4,238.0],[273.4,237.8],[274.3,237.5],[275.3,237.1],[276.1,236.7],[277.0,236.1],[277.8,235.5],[278.5,234.8],[279.2,234.1],[279.8,233.3],[280.4,232.4],[280.8,231.6],[281.2,230.6],[281.5,229.7],[281.7,228.7],[281.9,227.7],[281.9,226.7]],"close":true,"c":"force2","w":2.2,"parte":"a"},{"t":"text","p":[270.4,232.2],"s":"12","c":"force2","size":13,"parte":"a"},{"t":"circle","p":[137.6,232.2,11.5],"c":"body"},{"t":"poly","pts":[[149.1,232.2],[149.1,231.2],[148.9,230.2],[148.7,229.2],[148.4,228.3],[148.0,227.3],[147.6,226.4],[147.0,225.6],[146.4,224.8],[145.7,224.1],[145.0,223.4],[144.2,222.8],[143.3,222.2],[142.5,221.8],[141.5,221.4],[140.6,221.1],[139.6,220.9],[138.6,220.7],[137.6,220.7],[136.6,220.7],[135.6,220.9],[134.6,221.1],[133.7,221.4],[132.7,221.8],[131.8,222.2],[131.0,222.8],[130.2,223.4],[129.5,224.1],[128.8,224.8],[128.2,225.6],[127.6,226.4],[127.2,227.3],[126.8,228.3],[126.5,229.2],[126.3,230.2],[126.1,231.2],[126.1,232.2],[126.1,233.2],[126.3,234.2],[126.5,235.2],[126.8,236.1],[127.2,237.1],[127.6,237.9],[128.2,238.8],[128.8,239.6],[129.5,240.3],[130.2,241.0],[131.0,241.6],[131.8,242.2],[132.7,242.6],[133.7,243.0],[134.6,243.3],[135.6,243.5],[136.6,243.7],[137.6,243.7],[138.6,243.7],[139.6,243.5],[140.6,243.3],[141.5,243.0],[142.5,242.6],[143.3,242.2],[144.2,241.6],[145.0,241.0],[145.7,240.3],[146.4,239.6],[147.0,238.8],[147.6,237.9],[148.0,237.1],[148.4,236.1],[148.7,235.2],[148.9,234.2],[149.1,233.2],[149.1,232.2]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[137.6,237.7],"s":"13","c":"ax","size":13},{"t":"circle","p":[88.8,99.9,11.5],"c":"body"},{"t":"poly","pts":[[100.3,99.9],[100.3,98.9],[100.1,97.9],[99.9,96.9],[99.6,96.0],[99.2,95.0],[98.8,94.2],[98.2,93.3],[97.6,92.5],[96.9,91.8],[96.2,91.1],[95.4,90.5],[94.5,89.9],[93.7,89.5],[92.7,89.1],[91.8,88.8],[90.8,88.6],[89.8,88.4],[88.8,88.4],[87.8,88.4],[86.8,88.6],[85.8,88.8],[84.9,89.1],[83.9,89.5],[83.0,89.9],[82.2,90.5],[81.4,91.1],[80.7,91.8],[80.0,92.5],[79.4,93.3],[78.8,94.2],[78.4,95.0],[78.0,96.0],[77.7,96.9],[77.5,97.9],[77.3,98.9],[77.3,99.9],[77.3,100.9],[77.5,101.9],[77.7,102.9],[78.0,103.8],[78.4,104.8],[78.8,105.7],[79.4,106.5],[80.0,107.3],[80.7,108.0],[81.4,108.7],[82.2,109.3],[83.0,109.9],[83.9,110.3],[84.9,110.7],[85.8,111.0],[86.8,111.2],[87.8,111.4],[88.8,111.4],[89.8,111.4],[90.8,111.2],[91.8,111.0],[92.7,110.7],[93.7,110.3],[94.5,109.9],[95.4,109.3],[96.2,108.7],[96.9,108.0],[97.6,107.3],[98.2,106.5],[98.8,105.7],[99.2,104.8],[99.6,103.8],[99.9,102.9],[100.1,101.9],[100.3,100.9],[100.3,99.9]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[88.8,105.4],"s":"14","c":"ax","size":13},{"t":"text","p":[320,259],"s":"2, 7, 12","c":"force4","size":15,"parte":"c"}]}
---
$$\parte{c}{\{\dots,-3,\,2,\,7,\,12,\dots\}}\qquad \parte{a}{12}\equiv\parte{b}{2}\pmod{\parte{n}{5}}$$

[n] $5$ : i posti attorno al centro, uno per ogni resto
[c] $2,7,12$ : una classe: i numeri sullo stesso raggio, distanti fra loro un multiplo di $5$
[b] $2$ : il rappresentante più comodo, il resto
[a] $12$ : un altro rappresentante della stessa classe, due giri più in fuori
:::

La congruenza è un'equivalenza, e divide gli interi in $n$ classi. L'insieme delle classi si indica $\mathbb Z_n$. Con esse si calcola, perché le operazioni **rispettano** la congruenza.

::: legge Compatibilità con le operazioni
Se $a\equiv a'$ e $b\equiv b'\pmod n$, allora $a+b\equiv a'+b'$, $a-b\equiv a'-b'$, $ab\equiv a'b'$ e $a^k\equiv a'^k$ per ogni $k\ge0$.
:::

La regola autorizza a sostituire ogni numero con il suo resto, a ogni passo del calcolo, prima che i numeri diventino grandi. Per trovare il resto di $2024\cdot2025+2026$ modulo $7$ si riducono i tre numeri a $1,2,3$ e si calcola $1\cdot2+3=5$. Conviene anche scegliere il rappresentante più piccolo in valore assoluto, compreso quello negativo: modulo $7$ è più comodo $-1$ di $6$, perché le sue potenze si leggono a occhio, e $6^{50}\equiv(-1)^{50}=1$ senza alcun calcolo.

Tre cose cambiano rispetto agli interi, e conviene saperle prima di sbagliare. Le prime due spariscono quando il modulo è un numero primo.

| Negli interi | Modulo $n$ | Esempio |
|---|---|---|
| $ab=0$ obbliga $a=0$ o $b=0$ | può fallire | $3\cdot4\equiv0\pmod{12}$ |
| da $ca=cb$, $c\neq0$, segue $a=b$ | può fallire | $3\cdot1\equiv3\cdot5\pmod{12}$ |
| gli esponenti si riducono come le basi | falso | $2^5=32\equiv2\pmod5$, e $2^0=1$ |

La terza riga è l'errore più comune. L'esponente conta quante volte si moltiplica, è un numero intero vero e proprio, e segue un altro orologio: nel problema iniziale le basi si riducevano modulo $10$ e gli esponenti modulo $4$.

::: approfondimento Prova del nove
Un numero è congruo modulo $9$ alla somma delle sue cifre, perché $10\equiv1$ e quindi ogni potenza di dieci vale $1$. Da qui viene la **prova del nove**, insegnata per secoli ai contabili. Per controllare $347\cdot582=201\,954$ si riducono i fattori: $3+4+7=14\to5$ e $5+8+2=15\to6$. Il prodotto è $30\to3$. Il risultato: $2+0+1+9+5+4=21\to3$. Torna. La prova scopre molti errori, e ne lascia passare alcuni. Due cifre scambiate danno la stessa somma, e un errore di $9$ o di un suo multiplo è invisibile: se la prova fallisce il conto è sbagliato, se riesce il conto **può** essere giusto. È una condizione necessaria. I metodi moderni per controllare i calcoli di algebra al calcolatore usano la stessa idea con numeri primi enormi scelti a caso, e la probabilità di un errore non visto diventa piccolissima.
:::

## Le dimostrazioni {#dimostrazione}

**Il resto esiste ed è unico.** Fra i numeri $a-kn$ con $k$ intero ce ne sono di non negativi; sia $r$ il più piccolo, che esiste per il principio del minimo. Se fosse $r\ge n$, anche $r-n$ sarebbe nella lista, e più piccolo. Quindi $0\le r<n$. Se $a=qn+r=q'n+r'$, allora $r-r'$ è un multiplo di $n$ compreso fra $-n$ e $n$, estremi esclusi: è zero. $\square$

**Le operazioni rispettano la congruenza.** Sia $a'=a+hn$ e $b'=b+kn$. Allora $a'+b'=a+b+(h+k)n$ e $a'b'=ab+(ak+bh+hkn)n$: le differenze sono multipli di $n$. Le potenze si ottengono ripetendo il prodotto, per induzione su $k$. $\square$

## Esempi svolti {#esempi}

::: esempio Giorno della settimana dopo molti giorni
Oggi è lunedì. Che giorno sarà fra $100$ giorni? E fra $10^{20}$?

**La prima.** $100=14\cdot7+2$: due giorni dopo, mercoledì.

**Le potenze di dieci.** $10\equiv3$, $10^2\equiv9\equiv2$, $10^3\equiv6\equiv-1\pmod7$. Quindi $10^6\equiv1$.

**La seconda.** $10^{20}=(10^6)^3\cdot10^2\equiv2$: di nuovo mercoledì.
:::

::: esempio Criterio di divisibilità per undici
Trovare una regola di divisibilità per $11$ e applicarla a $918\,082$.

**L'idea.** $10\equiv-1\pmod{11}$, quindi $10^k\equiv(-1)^k$.

**La regola.** Il numero è congruo alla somma delle cifre a segni alterni, partendo da destra con il più.

**Il caso.** $2-8+0-8+1-9=-22$, multiplo di $11$. E infatti $918\,082=11\cdot83\,462$.
:::

::: esempio Equazione priva di soluzioni intere
Mostrare che $x^2-5y^2=2$ è priva di soluzioni intere.

**Si guarda modulo $5$.** Il termine $5y^2$ sparisce, e resta $x^2\equiv2$.

**I quadrati.** $0,1,4,9,16$ danno resti $0,1,4,4,1$. Il $2$ manca.

**La conclusione.** Nessuna coppia di interi va bene. Cinque controlli hanno escluso infiniti casi.
:::

Il programma cerca l'ultima cifra in tre modi, e conta i giri sull'orologio.

```python Resti e giri
from math import gcd

print(7**2026 % 10, pow(7, 2026, 10), [1, 7, 9, 3][2026 % 4])

def giri(n, a):
    visti, lunghezze = set(), []
    for inizio in range(n):
        x, passi = inizio, 0
        while x not in visti:
            visti.add(x)
            x, passi = (x + a) % n, passi + 1
        if passi:
            lunghezze.append(passi)
    return lunghezze

for a in (5, 8, 9, 6):
    print(a, giri(12, a), gcd(12, a))
print(-7 % 5, -7 // 5)
>>> uscita
9 9 9
5 [12] 1
8 [3, 3, 3, 3] 4
9 [4, 4, 4] 3
6 [2, 2, 2, 2, 2, 2] 6
3 -2
```

L'ultima riga ricorda che in Python il resto è sempre fra $0$ e $n-1$. In C++ e in altri linguaggi `-7 % 5` vale `-2`: congruo a $3$, e diverso come numero. Molti errori nei programmi nascono da qui.

## Gli errori tipici {#errori}

::: errore Riduzione dell'esponente modulo la base
L'ultima cifra di $3^{12}$ è $1$. Riducendo l'esponente modulo $10$ si avrebbe $3^2$, che finisce per $9$. L'esponente va ridotto con la lunghezza del ciclo, che qui è $4$: $12\equiv0$, e $3^0=1$.
:::

::: errore Semplificazione di una congruenza
Da $6x\equiv6\pmod{12}$ dedurre $x\equiv1$ perde $x=3,5,7,9,11$. Dividere per $c$ richiede una condizione su $c$ e $n$, che la prossima lezione precisa.
:::

::: errore Errore di uno nei cicli
Dal lunedì $1$ al lunedì $15$ passano $14$ giorni, e i giorni elencati, estremi compresi, sono $15$. Prima di dividere si decide che cosa si sta contando.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo di resti [base]
Calcola il resto modulo $7$ di: $50$; $-3$; $23\cdot45$; $15^{10}$.
>>> soluzione
**I primi due.** $1$ e $4$.
---
**Il prodotto.** $23\equiv2$, $45\equiv3$: $6$.
---
**La potenza.** $15\equiv1$, quindi $1$.
:::

::: esercizio Coincidenza di due periodi [base]
Un'infermiera fa una notte ogni $5$ giorni, e la prima cade di martedì. Fra quanti giorni farà di nuovo una notte di martedì? Lavorerà di notte in tutti i giorni della settimana?
>>> soluzione
**L'orologio.** Sette posti, passo $5$, senza divisori comuni: si toccano tutti i giorni.
---
**Il ritorno.** Dopo $7$ notti, cioè $35$ giorni.
---
**L'ordine.** Martedì, domenica, venerdì, mercoledì, lunedì, sabato, giovedì.
:::

::: esercizio Ultime cifre di potenze [medio]
Trova l'ultima cifra di $3^{100}$ e di $2^{77}+3^{77}$, e il resto di $2^{1000}$ modulo $7$.
>>> soluzione
**$3^{100}$.** Ciclo $3,9,7,1$, lungo $4$; $100\equiv0$: cifra $1$.
---
**La somma.** $77\equiv1\pmod4$: $2+3=5$.
---
**Modulo $7$.** $2^3=8\equiv1$, ciclo lungo $3$; $1000\equiv1$: resto $2$.
:::

::: esercizio Ricostruzione di una cifra mancante [medio]
In $5?7\,304$ una cifra è cancellata, e si sa che il numero è divisibile per $9$. Qual è? E se si sapesse che è divisibile per $11$?
>>> soluzione
**Per $9$.** $5+x+7+3+0+4=19+x\equiv0$: $x=8$.
---
**Per $11$.** Da destra: $4-0+3-7+x-5=x-5\equiv0$: $x=5$.
---
**La verifica.** $587\,304=9\cdot65\,256$ e $557\,304=11\cdot50\,664$.
:::

::: esercizio Ordine di un elemento in $\mathbb Z_n$ [avanzato]
Dimostra che sommando $a$ su un orologio di $n$ ore i giri sono $d$, il massimo comune divisore di $a$ e $n$, ciascuno lungo $\tfrac nd$.
>>> soluzione
**Quando si torna.** Da $x$, dopo $k$ passi si è a $x+ka$. Si è tornati se $n$ divide $ka$.
---
**Si divide per $d$.** Siano $n=dn'$ e $a=da'$, con $a'$ e $n'$ senza divisori comuni. $n\mid ka$ equivale a $n'\mid ka'$, e quindi a $n'\mid k$.
---
**La lunghezza.** Il primo $k$ positivo è $n'=\tfrac nd$, uguale per ogni partenza $x$.
---
**Il numero.** I giri sono disgiunti e coprono le $n$ ore: ce ne sono $n:\tfrac nd=d$. $\square$
:::

## Hai capito? {#domande}

::: domanda Verifica di una congruenza
Quale congruenza è vera?
( ) $25\equiv11\pmod6$ | La differenza è $14$, che $6$ lascia con resto.
(x) $25\equiv-11\pmod6$ | La differenza è $36$, multiplo di $6$.
( ) $25\equiv5\pmod6$ | $25$ dà resto $1$.
:::

::: domanda Prodotto nullo e divisori dello zero
Modulo $15$ vale $6\cdot10\equiv0$. Che cosa se ne conclude?
( ) Che $6\equiv0$ oppure $10\equiv0$. | Negli interi sarebbe così; modulo $15$ entrambi sono diversi da zero.
( ) Che c'è un errore di calcolo. | $60=4\cdot15$: il conto è giusto.
(x) Che un prodotto può annullarsi anche con fattori non nulli. | $6$ porta il fattore $3$, $10$ il fattore $5$.
:::

::: domanda Riduzioni lecite in una potenza
Per calcolare $38^{50}$ modulo $9$ si può:
(x) Sostituire $38$ con $2$ e poi cercare il ciclo di $2^k$. | $38\equiv2$, e il ciclo delle potenze di $2$ modulo $9$ è lungo $6$.
( ) Sostituire $50$ con $5$, il suo resto modulo $9$. | $2^{50}\equiv4$, mentre $2^5\equiv5$.
( ) Soltanto calcolare la potenza per intero. | Si può ridurre a ogni passo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $a\equiv b\pmod n$ se $n$ divide $a-b$: stesso posto sull'orologio.
- Somme, prodotti e potenze si calcolano riducendo le basi quando si vuole.
- Gli esponenti seguono un altro orologio, lungo quanto il ciclo delle potenze.
- Un'equazione impossibile modulo $n$ è impossibile fra gli interi.
:::

**Prima di questa lezione**: [Relazioni, funzioni, classi](unit:insiemi-e-relazioni-2).

**Dopo questa lezione**: [Congruenze e inversi](unit:aritmetica-modulare-2).

**Per approfondire**: H. Davenport, *Aritmetica superiore*; G. H. Hardy e E. M. Wright, *An Introduction to the Theory of Numbers*.
