---
unit: aritmetica-modulare-4
titolo: Check codes and the RSA system
sottotitolo: Remainders that discover typing errors, remainders that hide messages, remainders that tell the day of the week
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema IBAN check digits
An Italian IBAN has $27$ characters. Someone who copies it swapping two adjacent digits, or getting one wrong, immediately receives a warning: the code does not exist. The bank has not yet looked for the account in any archive. How does it know?
:::

The two digits after the country code are calculated so that the whole number, read in a certain order, leaves remainder $1$ on division by $97$. An error changes the remainder, and the check fails. The same arithmetic protects books, credit cards and tax codes from involuntary mistakes. With much larger numbers it protects messages from those who want to read them. And with a $7$ in place of the $97$ it tells on what day of the week one was born.

## The idea in words {#idea}

::: idea A constraint that errors break
Add to a number a little superfluous information, chosen so that a remainder is always the same. Whoever receives the number recalculates the remainder. If it is different, there has been an error. The choice of the modulus decides **which** errors are seen: what counts is that the shifts produced by the frequent errors be different from zero modulo $n$.
:::

A shop assistant counts the outgoing goods and writes the number of items at the bottom of the delivery note. The receiver counts again. If the totals differ, something has been lost; if they agree, almost always everything is fine.

The analogy has two limits.

- A total lets swaps through: two inverted items give the same sum. Real codes give every place a different **weight**, and so they see swaps too.
- The check defends against distractions. Whoever wants to deceive recalculates the check digits, which are public. Against an adversary the methods of cryptography are needed.

## The guided experiment {#esperimento}

::: previsione Errors undetected by the ISBN
The code of books, the $13$-digit ISBN, uses alternating weights $1$ and $3$ and requires the sum to be a multiple of $10$. Which error can go unnoticed?
( ) One wrong digit.
(x) The swap of two adjacent digits like $1$ and $6$.
( ) The swap of any two adjacent digits.
( ) None.
>>> esito
Swapping $a$ and $b$ changes the sum by $2(a-b)$. If the digits differ by $5$ the change is $10$, and modulo $10$ it is zero. $9781623456788$ and $9786123456788$ both pass the check. All the other pairs are seen.
:::

::: laboratorio orologio
{"vista":"giri","n":10,"a":3,"operazione":"per","scelte":[{"nome":"weight 3, remainder by 10","n":10,"a":3,"operazione":"per"},{"nome":"weight 2, remainder by 10","n":10,"a":2,"operazione":"per"},{"nome":"weight 2, remainder by 11","n":11,"a":2,"operazione":"per"}]}
---
A digit $x$ with weight $a$ contributes $ax$ to the check. If two different digits arrive at the same point, a mistake between them is invisible. With which weights, modulo $10$, is every wrong digit seen? And modulo $11$?
:::

The weight must be invertible: modulo $10$ the good ones are $1,3,7,9$, modulo $11$ all those from $1$ to $10$. For swaps to be seen too, the **difference** between neighbouring weights must be invertible. Modulo $10$ the good weights are odd, their difference is even, and the two requirements contradict each other. With a prime modulus the conflict disappears, and this is the reason for $11$ and $97$.

## The formalism {#formalismo}

::: legge Errors detected by a check code
Let $\sum w_ix_i\equiv c\pmod n$. An error $x_i\to x_i'$ is always seen if $w_i(x_i-x_i')\not\equiv0$ for every pair of different digits. A swap of $x_i$ and $x_j$ is seen if $(w_i-w_j)(x_i-x_j)\not\equiv0$.
:::

| Code | Modulus | Weights | Single errors | Adjacent swaps |
|---|---|---|---|---|
| $13$-digit ISBN, bar codes | $10$ | $1,3,1,3,\dots$ | all | all except differences of $5$ |
| old $10$-digit ISBN | $11$ | $10,9,\dots,1$ | all | all |
| IBAN | $97$ | powers of $10$ | all | all |

The old ISBN paid for its strength with an oddity: the remainder could be $10$, and it was written with the letter X.

**Public keys.** In 1977 Ron Rivest, Adi Shamir and Leonard Adleman found a way of encrypting in which the key for locking is different from the one for unlocking, and the first can be published.

::: legge RSA cryptosystem
Choose two primes $p,q$ and set $n=pq$, $\varphi=(p-1)(q-1)$. Choose $e$ coprime to $\varphi$, and calculate $d\equiv e^{-1}\pmod\varphi$. The pair $(n,e)$ is public, $d$ is secret. For $0\le m<n$: encrypt with $c\equiv m^e$, decrypt with $m\equiv c^d\pmod n$.
:::

::: lettura Public way out, secret way back
{"w":420,"h":204,"items":[{"t":"poly","pts":[[28,74],[112,74],[112,130],[28,130]],"close":true,"c":"force","w":2.8,"parte":"m"},{"t":"text","p":[70,110],"s":"42","c":"force","size":24,"parte":"m"},{"t":"poly","pts":[[168,74],[252,74],[252,130],[168,130]],"close":true,"c":"force4","w":2.8,"parte":"c"},{"t":"text","p":[210,110],"s":"189","c":"force4","size":24,"parte":"c"},{"t":"poly","pts":[[308,74],[392,74],[392,130],[308,130]],"close":true,"c":"force","w":2.8,"parte":"m"},{"t":"text","p":[350,110],"s":"42","c":"force","size":24,"parte":"m"},{"t":"arrow","p":[116,102,164,102],"c":"force3","w":3.4,"parte":"e"},{"t":"arrow","p":[256,102,304,102],"c":"force2","w":3.4,"parte":"d"},{"t":"text","p":[140,60],"s":"e = 3","c":"force3","size":18,"parte":"e"},{"t":"text","p":[280,60],"s":"d = 235","c":"force2","size":18,"parte":"d"},{"t":"text","p":[140,38],"s":"public","c":"force3","size":15,"parte":"e"},{"t":"text","p":[280,38],"s":"secret","c":"force2","size":15,"parte":"d"},{"t":"text","p":[70,154],"s":"message","c":"force","size":14,"parte":"m"},{"t":"text","p":[210,154],"s":"in transit","c":"force4","size":14,"parte":"c"},{"t":"text","p":[350,154],"s":"message","c":"force","size":14,"parte":"m"},{"t":"text","p":[210,188],"s":"n = 17 · 23 = 391","c":"muted","size":16}]}
---
$$\parte{m}{m}\;\xrightarrow{\;\parte{e}{x\,\mapsto\,x^{3}}\;}\;\parte{c}{c}\;\xrightarrow{\;\parte{d}{x\,\mapsto\,x^{235}}\;}\;\parte{m}{m}\pmod{391}$$

[m] $42$ : the message, a number smaller than $n$
[e] $e=3$ : the public key: anyone can encrypt
[c] $189$ : what travels on the network, in full view
[d] $d=235$ : the secret key: it can be calculated only knowing $\varphi=16\cdot22=352$
:::

Finding $d$ knowing $p$ and $q$ takes an instant, with Euclid. Knowing only $n$ one must first factor it, and for numbers of $600$ digits nobody knows how to do it in reasonable time with today's computers. Security rests on this difference, which is accumulated experience, and a theorem guaranteeing it is missing. A sufficiently large quantum computer would erase it, and this is why new methods are being adopted.

**Calendars.** A common year has $365\equiv1\pmod7$ days: the same date moves forward by one day of the week, and by two if there is a $29$ February in between. In the Gregorian calendar leap years are those divisible by $4$, excluding those divisible by $100$ and not by $400$.

::: approfondimento Distribution of Friday the thirteenth
In four hundred Gregorian years there are $97$ leap years, hence $400\cdot365+97=146\,097$ days. This number is divisible by $7$: after four centuries the calendar starts again identical, days of the week included. The consequence is curious. The months of four centuries are $4800$, and $4800$ divided by $7$ leaves a remainder. The $13$ths are therefore impossible to distribute in equal parts among the seven days of the week, and counting them we find that the most frequent is Friday: $688$ times, against $684$ for Thursday and Saturday. For the same reason $1$ January of a year that closes a century always falls on the same four days of the week, and never on the other three. A calendar seems an irregular object, and it is a precise arithmetical construction.
:::

## The proofs {#dimostrazione}

**RSA decrypts.** By construction $ed=1+k\varphi=1+k(p-1)(q-1)$. Work modulo $p$. If $p$ does not divide $m$, by Fermat's theorem $m^{ed}=m\cdot\big(m^{p-1}\big)^{k(q-1)}\equiv m$. If $p$ divides $m$, both sides are $0$. Hence $m^{ed}\equiv m\pmod p$ in every case, and likewise modulo $q$. The difference $m^{ed}-m$ is a multiple of $p$ and of $q$, which are different primes, and therefore of $n$. $\square$

**The IBAN sees single errors and swaps.** An error in one digit changes the number by $\delta\cdot10^k$, with $1\le|\delta|\le9$. A swap of adjacent digits changes it by $9(a-b)10^k$, with $1\le|a-b|\le9$. The number $97$ is prime, larger than $81$, and coprime to $10$: in no case does it divide the change. $\square$

## Worked examples {#esempi}

::: esempio Check digit of an ISBN
The first twelve digits of an ISBN are $978162345678$. Find the last.

**The weighted sum.** $9+3\cdot7+8+3\cdot1+6+3\cdot2+3+3\cdot4+5+3\cdot6+7+3\cdot8=122$.

**The complement.** A multiple of $10$ is needed: $130-122=8$.

**The code.** $9781623456788$.
:::

::: esempio RSA encryption with small numbers
$p=5$, $q=11$, $e=3$, message $m=7$.

**The keys.** $n=55$, $\varphi=40$. From $3d\equiv1\pmod{40}$: $d=27$, because $81=2\cdot40+1$.

**Encrypt.** $7^3=343=6\cdot55+13$: $c=13$.

**Decrypt.** $13^{27}$, with $27=16+8+2+1$: $13^2\equiv4$, $13^4\equiv16$, $13^8\equiv36$, $13^{16}\equiv31$. The product $31\cdot36\cdot4\cdot13\equiv7$.

**Beware.** With numbers this small anyone factors $55$. The example shows the mechanism, and security requires primes of hundreds of digits, besides precise rules for preparing the message.
:::

::: esempio Computation of a future date
$25$ December $2026$ is a Friday. What day will $25$ December $2030$ be? And in which year will it be a Friday again?

**The steps.** From one Christmas to the next we move forward by $1$, or by $2$ if the February in between has $29$ days, as in $2028$.

**Up to $2030$.** $1+2+1+1=5$ days after Friday: Wednesday.

**The return.** The following sums are $6,8,9,10,11,13,14$: we reach a multiple of $7$ in $2037$.
:::

The program checks an invented IBAN, tries all the possible errors, and uses RSA with small numbers.

```python Checking and encrypting
def iban(s):
    return int("".join(str(int(c, 36)) for c in s[4:] + s[:4])) % 97

account = "IT17X0123412345000001234567"
print("remainder:", iban(account))

slips = 0
for i, c in enumerate(account):
    if c.isdigit():
        for z in "0123456789".replace(c, ""):
            slips += iban(account[:i] + z + account[i + 1:]) == 1
    if i > 4:
        t = account[:i - 1] + c + account[i - 1] + account[i + 1:]
        slips += t != account and iban(t) == 1
print("slips that escape:", slips)

p, q, e = 17, 23, 3
n, d = p * q, pow(e, -1, (p - 1) * (q - 1))
for m in (42, 7, 100):
    c = pow(m, e, n)
    print(m, "->", c, "->", pow(c, d, n))
>>> uscita
remainder: 1
slips that escape: 0
42 -> 189 -> 42
7 -> 343 -> 7
100 -> 213 -> 100
```

The function `iban` moves the first four characters to the end and translates the letters into numbers from $10$ to $35$, as the standard prescribes.

## Common mistakes {#errori}

::: errore Formal validity of a code
The check says that the number is written coherently. The IBAN in the program passes it, and it is invented.
:::

::: errore RSA without random padding
Encrypting the same message twice would give the same result, and an eavesdropper could try the probable messages one by one. In practice random bits are added according to well-studied schemes, and libraries checked by many people are used.
:::

::: errore Incomplete leap-year rule
$1900$ was a common year, $2000$ a leap year. A program that divides only by $4$ works from $1901$ to $2099$, long enough to hide the bug.
:::

## Exercises {#esercizi}

::: esercizio Verification of two codes [base]
Does the code $9788806219451$ respect the rule for books? And the same code with the last two digits swapped?
>>> soluzione
**The weighted sum.** Odd places: $9+8+8+6+1+4+1=37$. Even places: $7+8+0+2+9+5=31$, times $3$ makes $93$.
---
**The verdict.** $130$, a multiple of $10$: valid.
---
**With the swap.** The sum changes by $2(5-1)=8$: the error is seen.
:::

::: esercizio RSA keys and decryption [base]
With $p=3$, $q=11$, $e=7$ find $n$, $\varphi$, $d$, then encrypt and decrypt $m=5$.
>>> soluzione
**The keys.** $n=33$, $\varphi=20$, $d=3$ because $7\cdot3=21\equiv1$.
---
**Encrypt.** $5^7$: $5^2=25$, $5^4=625\equiv31$, $5^7\equiv31\cdot25\cdot5\equiv14$.
---
**Decrypt.** $14^3=2744=83\cdot33+5$.
:::

::: esercizio Choice of the weights of a code [medio]
A code uses digits $x_1,\dots,x_6$ with weights $1,2,3,4,5,6$ and modulus $11$. Does it see all single errors? All swaps, even between distant places? With modulus $10$ what would change?
>>> soluzione
**Single errors.** Weight and difference lie between $1$ and $9$ in absolute value, and $11$ is prime: the product is different from zero.
---
**Swaps.** The difference of the weights too lies between $1$ and $5$: all visible.
---
**With $10$.** Weight $5$ confuses two digits that differ by an even number, the even weights those that differ by $5$.
:::

::: esercizio Weekday of a historical date [medio]
$1$ January $2000$ was a Saturday. On what day does $1$ January $2100$ fall? Show that in the Gregorian calendar $1$ January of a year $400k$ is always a Saturday.
>>> soluzione
**The hundred years.** From $2000$ to $2099$ there are $25$ leap years, $2000$ included. The days are $36\,500+25=36\,525$.
---
**The remainder.** $36\,525=5217\cdot7+6$: six days after Saturday, Friday.
---
**The four centuries.** $146\,097=7\cdot20\,871$: we return to the same day.
:::

::: esercizio Factorisation from $\varphi(n)$ [avanzato]
Prove that whoever knows $n=pq$ and $\varphi(n)$ immediately obtains $p$ and $q$. Apply it to $n=391$, $\varphi=352$. What follows about the secrecy of $\varphi$?
>>> soluzione
**The sum.** $\varphi=(p-1)(q-1)=n-(p+q)+1$, hence $p+q=n+1-\varphi$.
---
**Sum and product.** $p$ and $q$ are the roots of $x^2-(p+q)x+n=0$.
---
**The case.** $p+q=40$: $x^2-40x+391=0$, $x=20\pm\sqrt{9}$: $17$ and $23$.
---
**The consequence.** Knowing $\varphi$ is equivalent to factoring $n$. After calculating $d$ it is best to delete $\varphi$, and to protect $p$ and $q$ as much as $d$.
:::

## Did you get it? {#domande}

::: domanda Advantages of a prime modulus
A prime modulus like $97$ is convenient for check codes because:
( ) Prime numbers are secret. | The modulus is public and the same for all.
(x) A product of numbers different from zero stays different from zero. | So weight and error, multiplied, are always visible.
( ) The calculations are faster. | The speed is the same with $96$ or with $100$.
:::

::: domanda Use of the public key and the private key
In RSA, Bruno publishes $(n,e)$ and keeps $d$ secret. Ada wants to send him a message. Which key does she use?
(x) Bruno's public key. | So only he can open it, with $d$.
( ) Her own secret key. | Anyone could open it with Ada's public key: it is the principle of the signature.
( ) Bruno's secret key. | Only Bruno knows it.
:::

::: domanda Twenty-eight-year cycle
A person was born on a Wednesday. On turning $28$, with no century years in between, the birthday falls on:
( ) A Thursday. | It would be so after a common year.
(x) A Wednesday. | $28$ years with $7$ leap years give $28+7=35\equiv0$.
( ) It depends on the month of birth. | In $28$ consecutive years the $29$ Februaries crossed are always seven.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A check code fixes a remainder: it sees the errors that change it.
- Weights and differences between weights must be invertible; a prime modulus makes it easy.
- RSA: $c\equiv m^e$, $m\equiv c^d$, with $ed\equiv1\pmod{(p-1)(q-1)}$.
- The day of the week moves forward by $1$ per year, by $2$ if a $29$ February is crossed.
:::

**Before this lesson**: [Modular powers and the Chinese remainder theorem](unit:aritmetica-modulare-3).

**After this lesson**: [Symmetry groups](unit:gruppi-anelli-e-campi-finiti-1), [Reed-Solomon codes and key exchange](unit:gruppi-anelli-e-campi-finiti-4). For the way a quantum machine would attack RSA: [Factoring and period finding](unit:algoritmo-di-shor-1).

**Further reading**: S. Singh, *The Code Book*; E. Reingold and N. Dershowitz, *Calendrical Calculations*.
