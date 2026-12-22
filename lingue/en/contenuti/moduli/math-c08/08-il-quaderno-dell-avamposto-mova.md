---
id: m08
titolo: The notebook of the Mova outpost
sottotitolo: [sottotitolo] In the calculation notebook of an outpost abandoned after a landslide, six mistakes about functions: the inverse taken for the reciprocal, the translation in the wrong direction, composition without a check of the inputs, the stretch of the input taken for that of the output, the vertical test used in place of the horizontal one and a linearity that does not exist
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: inverse function; translations and reflections; composition of functions; dilations; graph of a function; injectivity and surjectivity
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Leggere un grafico”, “Crescita, simmetrie e trasformazioni”, “Iniettività, suriettività e possibilità di invertire” and “Comporre funzioni e controllare gli ingressi”
---
## [tit] The outpost and the landslide {#frana}

The Excubitorium Mova was abandoned seventeen years ago, after a season of heavy rains: a landslide covered the road and the lowest modules. The instruments have stayed in their places, under a layer of dust. In the highest module, still accessible, Ruggero Tassinari found the calculation notebook of the researchers, who were studying the relation between the rain that had fallen and the flow of the streams, and he took it to Benedetta Marangoni.

The notebook is tidy, and contains some mistakes. Benedetta hands it to the class with a request: find every mistake, explain it and give the check that would have revealed it. Tobia Ranuzzi finds six of them.

## [tit] First mistake: the inverse as a reciprocal {#reciproco}

The notebook describes the flow of a stream, in cubic metres per second, as a function of the rain $x$ that has fallen in one day, in millimetres, with the law $f(x)=0.4\,x+2$. To go back from the flow to the rain, the author writes $f^{-1}(y)=\dfrac1{0.4\,y+2}$. The symbol $f^{-1}$ indicates the inverse function, which takes each output back to its input, and the reciprocal is another thing. The inverse is found by solving $y=0.4\,x+2$ for $x$: $f^{-1}(y)=(y-2)/0.4$. The check is composition: with the right formula $f^{-1}(f(10))=f^{-1}(6)=10$; with that of the notebook we obtain $1/4.4\approx0.23$, which is far from 10.

## [tit] Second mistake: the translation the wrong way round {#traslazione}

In the dry season the stream responds to the rain with a delay of three days. The author describes the new curve with $g(t)=p(t-3)$, where $p$ is the flow without delay, and the formula is correct. In the drawing, however, he shifts the curve three days to the left. Following a point we see the mistake: the peak of $p$ at $t=5$ becomes the peak of $g$ where $t-3=5$, that is at $t=8$, three days later. The curve has to be shifted to the right: $f(x-h)$ with $h>0$ translates to the right.

## [tit] Third mistake: composition without a check {#composizione}

To estimate the speed of the water the author uses $v=\sqrt{Q-4}$, where $Q$ is the flow, and composes it with the law of the rain: $v(x)=\sqrt{0.4\,x+2-4}=\sqrt{0.4\,x-2}$. Then he works out the speed for a rainfall of 3 millimetres, and writes a value. The radicand, $1.2-2=-0.8$, is negative, and the value written is meaningless. The domain of the composition contains only the rainfalls for which the flow is allowed by the root, $0.4\,x-2\ge0$, that is $x\ge5$ millimetres. Below that threshold the formula for the speed stops holding, and the notebook should have said so.

## [tit] Fourth mistake: output and input swapped {#dilatazione}

For a stream with a basin twice as large, the author supposes that the flow doubles for the same rain, and writes the new law as $f(2x)$. The double flow is instead $2f(x)$: we multiply the output, and the curve stretches vertically. The formula $f(2x)$ describes a stream that with 10 millimetres of rain behaves as the first does with 20, and the curve is compressed horizontally. With $f(x)=0.4\,x+2$ the two laws give $2f(x)=0.8\,x+4$ and $f(2x)=0.8\,x+2$, which differ in the constant term. The check is an easy point: without rain the double stream must have double the flow, $4$, and only $2f(0)$ gives it.

## [tit] Fifth mistake: the wrong test {#test}

The author wants to know whether from the temperature of the water one can go back to the time of day, and draws the curve of the temperature, which rises in the morning and falls in the afternoon. Then he applies the vertical line test, finds that it is passed, and concludes that the reading in reverse is possible. The vertical test checks only that the curve is the graph of a function, that is that to each hour there corresponds one temperature. To invert we need injectivity, which is checked with horizontal lines: a horizontal line cuts the curve twice, once in the morning and once in the afternoon, and the same temperature corresponds to two hours.

## [tit] Sixth mistake: a linearity that does not exist {#linearita}

The last page works out the wetted area of the cross-section of a square channel as a function of the side, $A(s)=s^2$. For a channel of side $3+4=7$ decimetres the author writes $A(7)=A(3)+A(4)=9+16=25$. The right result is 49. The property $f(a+b)=f(a)+f(b)$ holds for functions of the type $f(x)=mx$, and almost never for the others: in general $(a+b)^2=a^2+2ab+b^2$, and the term $2ab$ is missing from the sum of the squares. The same mistake is found with roots, $\sqrt{9+16}=5$, different from $3+4=7$.

## Where the errors come from {#origine}

Benedetta groups the mistakes into three families. The first and the sixth attribute to a symbol or to a function properties that it lacks: the exponent $-1$ read as a reciprocal, the sum that passes through the function. The second and the fourth get a transformation wrong, the direction of a translation or the axis of a stretch. The third and the fifth forget a condition, the domain of a composition or the injectivity required by the inverse. In all cases the check is quick: follow a point, substitute a simple value, compose the inverse again with the function we started from.

## [tit] One more mistake: the image taken for the codomain {#immagine}

On the back of the cover Tobia finds a seventh mistake, of the third family. The author writes that, with the law $f(x)=0.4\,x+2$, the flow of the stream can take any real value, because the codomain is $\mathbb R$. The codomain indicates only where the outputs lie; the values reached form the image, and depend on the domain. The daily rainfall recorded in the notebook goes from zero to 80 millimetres, and on that domain the image is the interval $[2;34]$ cubic metres per second. A flow of 50, or a negative one, lies in the codomain and outside the image.

The check is the calculation of the image at the end points of the domain, which for an increasing function are enough: $f(0)=2$ and $f(80)=34$. Benedetta adds that the same confusion leads people to declare surjective functions that lack this property, like that of the notebook, which with codomain $\mathbb R$ and domain $[0;80]$ is not surjective.

## What remains {#bilancio}

Mistakes about functions often arise from a notation taken literally or from a rule applied without checking the conditions. The inverse is checked by composing, the translation by following a point, the composition by checking the domain, the stretch with a simple value, invertibility with the horizontal test. The image is worked out on the domain, and the codomain on its own says little about the values reached. The functions that respect sums are only the proportional ones. Ruggero returns the notebook to the colony’s archive, with an attached sheet that lists the mistakes and the corrections.

## Check questions {#controllo}

::: esercizio [blocco] The right inverse [base]
Find the inverse of $f(x)=0.5\,x-3$ and work out $f^{-1}(2)$.
>>> soluzione
From $y=0.5\,x-3$ we obtain $x=2(y+3)$, so $f^{-1}(y)=2y+6$ and $f^{-1}(2)=10$. Check: $f(10)=5-3=2$.
:::

::: esercizio [blocco] The direction of the translation [base]
The graph of $f(x)=|x|$ has its point at the origin. Where is the point of $|x+4|$? And that of $|x|+4$?
>>> soluzione
$|x+4|=|x-(-4)|$: the point shifts to $(-4;0)$. $|x|+4$ translates upwards: the point goes to $(0;4)$.
:::

::: esercizio [blocco] Sums and functions [base]
For which of the functions $f(x)=3x$, $g(x)=3x+1$ and $h(x)=x^2$ does $f(a+b)=f(a)+f(b)$ hold for every $a$ and $b$?
>>> soluzione
Only for $f$: $3(a+b)=3a+3b$. For $g$ we obtain $3a+3b+1$ against $3a+3b+2$; for $h$ the term $2ab$ is missing.
:::
