---
id: m06
titolo: The numbers of the Pharus Loca
sottotitolo: An estimate of the orders of magnitude in a real RSA key; how many primes with three hundred digits exist, how much it would cost to look for a divisor by trying them all, how little encrypting and decrypting with powers by squaring costs instead, and why the distance between these two efforts supports the method
tipo: stima
livello: applica
minuti: 40
luogo: sito:faro
concetti: RSA: correctness and limits; powers by repeated squaring; Euclid's algorithm; Euler's theorem and Fermat's little theorem
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Il MCD attraverso una catena di resti”, “Potenze grandi attraverso pochi quadrati”, “Correttezza algebrica e protezione dei dati” and “Un ritorno delle potenze non certifica la primalità”; Lamé’s theorem (1844) on the number of steps of Euclid’s algorithm; the prime number theorem for their density; factorisation of RSA-250 completed on 28 February 2020 by F. Boudot, P. Gaudry, A. Guillevic, N. Heninger, E. Thomé and P. Zimmermann
---
## A lighthouse that will have to sign {#faro}

The Pharus Loca guided the ships of the first expedition with a radio signal towards the place where the colony {{colonia}} would be born. It collapsed twenty-nine years ago, after the colony had switched on its own lighthouse, and nobody has repaired it since. From its ruins to the colony there is little more than a kilometre, which radio waves cover in less than four millionths of a second. Remigio Castagnoli proposes installing a repeater on the old foundations, and would like its messages to the ships to be signed: a ship must be able to verify that the signal really comes from the colony. The signature is built with the same arithmetic as RSA, and Remigio asks Smeralda Ricciotti’s class to estimate the size of the numbers at play.

The keys used today usually have a modulus of 2048 binary digits, that is about 617 decimal digits, the product of two primes of about 309 digits each. The estimates that follow have a single aim: understanding the orders of magnitude, that is the number of digits of the results.

## How many primes there are {#quanti}

Dalila Giacomazzi fears that primes with 309 digits are few, and that someone may list them all. Smeralda introduces the prime number theorem: close to a large number $x$, about one integer in $\ln x$ is prime. For $x=10^{309}$ we have $\ln x=309\cdot\ln10\approx309\cdot2.30\approx711$. Among the numbers with 309 digits, therefore, about one in 711 is prime, and about one in 356 among the odd ones alone.

The numbers with 309 digits are $10^{309}-10^{308}=9\cdot10^{308}$. Dividing by 711 we obtain about $1.3\cdot10^{306}$ primes. Dalila compares this with the number of atoms in the observable universe, which is estimated at around $10^{80}$: the primes with 309 digits are more than $10^{226}$ times as many. No list will ever be able to contain them.

The same density says how much it costs to find one. Choosing at random odd numbers with 309 digits and checking whether they are prime, about 356 attempts are needed on average. The check is made with tests based on powers, like Fermat’s little theorem; Smeralda recalls, however, that a single return of the powers is a clue and still no certification, as is shown by 341, which is composite and able to pass the test with base 2. The tests used in practice repeat the verification with many bases and with stronger conditions.

Dalila also estimates the cost of this search. Every test requires a power modulo the candidate, that is a few thousand multiplications between numbers with 309 digits, and the candidates to be tried are on average a few hundred. To eliminate at once the candidates divisible by small primes, such as 3, 5, 7 or 11, a few divisions are enough, and many candidates fall in this way before the most expensive test. The total stays of the order of a few million multiplications, which a computer carries out in a short time. Building a key is therefore easy, and the next estimate shows how difficult it is, instead, to reconstruct it starting from the modulus.

## Trying all the divisors {#forza}

Whoever intercepts the public key knows the modulus $n$, with 617 digits. To obtain the private exponent it would be enough to find the two primes, and the simplest method tries the divisors one after the other. A composite number always has a prime divisor no larger than its square root, and the root of a number with 617 digits has about 309 of them. The primes to be tried are therefore about $10^{308.5}$ divided by $\ln10^{308.5}\approx710$, that is about $4\cdot10^{305}$.

Smeralda grants the attacker an imaginary machine capable of a thousand billion divisions per second, $10^{12}$. The time required would be about $4\cdot10^{293}$ seconds. The age of the universe is about 13.8 billion years, a little more than $4\cdot10^{17}$ seconds: the search would last about $10^{276}$ times the age of the universe. Dalila observes that even a machine a million times faster would take only six digits off an exponent of 276.

Remigio adds an important detail. There are factorisation methods much more efficient than trying divisors. In 2020 a group of six French and American researchers factorised a number with 250 digits, known as RSA-250, with a calculation equivalent to about 2700 years of work by a single processor. The number was much shorter than the 617 digits of a present-day key, and the difficulty grows rapidly with length. The security of RSA rests on the fact that nobody knows a fast method for factorising numbers of that size; it is a remark about the state of knowledge, and no theorem guarantees it.

## How much it costs to use the key {#uso}

Now the estimate in the opposite direction: how much work does someone who has the key need to do? The private exponent has at most 2048 binary digits, and the calculation by repeated squaring requires at most 2047 squarings and 2047 other products, about four thousand multiplications modulo $n$. Every multiplication of two numbers with 617 digits, carried out with the method learned at school, requires about $617^2\approx380{,}000$ products between digits, followed by a reduction of similar cost. The total is of the order of a few billion elementary operations, which a modern computer carries out in a fraction of a second.

Building the key is fast too. The private exponent is obtained with Euclid’s algorithm, and Gabriel Lamé proved in 1844 that the number of divisions does not exceed five times the number of digits of the smaller of the two numbers. With numbers of 617 digits at most about three thousand divisions are needed.

## The distance between two efforts {#distanza}

Smeralda sums up the numbers on the board. Using the key costs a few billion operations, that is a number with ten digits. Breaking it by trying the divisors would cost about $4\cdot10^{305}$ divisions, a number with more than three hundred digits. The difference between the two efforts grows with the length of the key: doubling the digits of the modulus, the cost of the powers grows about eight times, while the number of divisors to be tried is squared. Dalila notes that the power by squaring and Euclid’s algorithm grow with the number of digits, while trying divisors grows with the number itself.

## What remains {#bilancio}

Among the numbers with 309 digits about one in 711 is prime, and the primes of that length are about $10^{306}$: finding one at random requires a few hundred attempts, listing them all is impossible. Trying the divisors of a modulus with 617 digits would require a time equal to $10^{276}$ times the age of the universe, while encrypting and decrypting require a few thousand multiplications. The best factorisation methods are much faster than trying divisors, and the security of the method depends on what we know how to calculate today.

## Check questions {#controllo}

::: esercizio Primes with a hundred digits [base]
About how many consecutive numbers close to $10^{100}$ should one expect to go through in order to meet a prime?
>>> soluzione
$\ln10^{100}=100\cdot\ln10\approx230$: about one in 230, and about one in 115 among the odd ones.
:::

::: esercizio The cost of a longer exponent [medio]
With an exponent of 4096 binary digits and numbers of about 1233 decimal digits, by how much does the cost of decryption grow with respect to the estimate for 2048 binary digits?
>>> soluzione
The multiplications double, about 8190, and each costs about $(1233/617)^2\approx4$ times as much: in all about eight times.
:::

::: esercizio Euclid on long numbers [base]
How many divisions at most does Euclid’s algorithm require when applied to two numbers, the smaller of which has 309 digits?
>>> soluzione
By Lamé’s theorem, at most $5\cdot309=1545$ divisions.
:::
