---
unit: rappresentazione-dellinformazione-4
titolo: Encoding of texts, images, sounds
sottotitolo: How a character, a photograph and a song become rows of bytes, and why at times they come back mangled
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Encoding read with the wrong convention
A message arrives in which every "café" is written "cafÃ©". The letters without accents are fine, those with an accent have become two strange signs. Was the message damaged on the way? Can it be repaired?
:::

The bytes arrived intact. The writer used one convention, the reader uses another, and the accident is the same as in the first lesson: one row, two readings. The two conventions agree on the most common letters, and so the difference is noticed only on the accents.

## The idea in words {#idea}

::: idea A numbered list and a way of sending it
To write texts two separate agreements are needed. The first is a **list**: every character of every language receives a number, like the cards of a library. The second says **in which bytes** that number is written. The list has more than a million places, and almost all texts use the first ones: it pays to spend few bytes on small numbers and more on large ones.
:::

With images and sounds the idea is different and just as simple: we measure. A photograph is a grid of light measurements, a sound is a row of pressure measurements taken at regular intervals. Every measurement is a number, and numbers we already know how to write.

The comparison with library cards has two limits.

- A book has a single card. Certain characters are obtained in two ways: "è" is number $232$, or an "e" followed by the number that means "grave accent on the previous letter". On the screen they look the same, and the bytes are different.
- A card says where the book is. The number of a character is silent about the drawing: the shape is decided by the font chosen by the reader.

## The guided experiment {#esperimento}

::: previsione Length of a text in bytes
The text "caffè ☕" has seven characters, counting the space. How many bytes does it take in UTF-8, the encoding used by almost all the web?
( ) $7$, one per character.
( ) $14$, two per character.
(x) $10$
( ) $28$, four per character.
>>> esito
"c", "a", "f", "f" and the space take one byte each, "è" takes two, the cup three: $5+2+3=10$. The length in bytes depends on **which** characters there are, and to know it we must look at them all.
:::

::: laboratorio bit
{"vista":"testo","scelte":[{"nome":"an accented letter","testo":"caffè","scelto":4},{"nome":"a Greek word","testo":"λόγος","scelto":0},{"nome":"a smiley","testo":"ok 😀","scelto":3}]}
---
Touch a character and see where the digits of its number end up: the coloured ones carry the number, the grey ones are signposts. How does the first byte begin when the bytes are two? And three? And four? Then write your name: how many bytes does it take?
:::

The first byte announces how many follow: $110$ for two, $1110$ for three, $11110$ for four. Those that follow all begin with $10$. No byte can be mistaken for another role, and for this reason a program that starts reading in the middle of a text finds by itself the beginning of the next character.

## The formalism {#formalismo}

**Texts.** The list is called **Unicode**, and the number of a character is its **code point**, written in hexadecimal after `U+`. "A" is `U+0041`, "è" is `U+00E8`, the cup `U+2615`.

::: definizione UTF-8 encoding
The code point is written in base two and its digits fill the places $x$, from the right, in the first form that is long enough.

| Numbers | Bytes | Useful digits |
|---|---|---|
| from $0$ to $127$ | $0xxxxxxx$ | $7$ |
| from $128$ to $2047$ | $110xxxxx\;\;10xxxxxx$ | $11$ |
| from $2048$ to $65\,535$ | $1110xxxx\;\;10xxxxxx\;\;10xxxxxx$ | $16$ |
| from $65\,536$ to $1\,114\,111$ | $11110xxx\;\;10xxxxxx\;\;10xxxxxx\;\;10xxxxxx$ | $21$ |
:::

The first row is identical to the old ASCII code of the Sixties: every English text of that time is already a valid UTF-8 text. It is one of the reasons for its spread.

::: lettura The eleven digits of "è"
{"w":420,"h":166,"items":[{"t":"text","p":[14,34],"s":"è","c":"ax","size":24,"a":"start"},{"t":"text","p":[48,34],"s":"U+00E8 = 232","c":"muted","size":16,"a":"start"},{"t":"poly","pts":[[190,16],[210,16],[210,42],[190,42]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[200.0,34.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[210,16],[230,16],[230,42],[210,42]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[220.0,34.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[230,16],[250,16],[250,42],[230,42]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[240.0,34.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[250,16],[270,16],[270,42],[250,42]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[260.0,34.25],"s":"1","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[270,16],[290,16],[290,42],[270,42]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[280.0,34.25],"s":"1","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[290,16],[310,16],[310,42],[290,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[300.0,34.25],"s":"1","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[310,16],[330,16],[330,42],[310,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[320.0,34.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[330,16],[350,16],[350,42],[330,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[340.0,34.25],"s":"1","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[350,16],[370,16],[370,42],[350,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[360.0,34.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[370,16],[390,16],[390,42],[370,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[380.0,34.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[390,16],[410,16],[410,42],[390,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[400.0,34.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[30,100],[50,100],[50,128],[30,128]],"close":true,"c":"force4","w":1.8,"parte":"g"},{"t":"text","p":[40.0,119.25],"s":"1","c":"force4","size":15,"parte":"g"},{"t":"poly","pts":[[50,100],[70,100],[70,128],[50,128]],"close":true,"c":"force4","w":1.8,"parte":"g"},{"t":"text","p":[60.0,119.25],"s":"1","c":"force4","size":15,"parte":"g"},{"t":"poly","pts":[[70,100],[90,100],[90,128],[70,128]],"close":true,"c":"force4","w":1.8,"parte":"g"},{"t":"text","p":[80.0,119.25],"s":"0","c":"force4","size":15,"parte":"g"},{"t":"poly","pts":[[90,100],[110,100],[110,128],[90,128]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[100.0,119.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[110,100],[130,100],[130,128],[110,128]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[120.0,119.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[130,100],[150,100],[150,128],[130,128]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[140.0,119.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[150,100],[170,100],[170,128],[150,128]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[160.0,119.25],"s":"1","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[170,100],[190,100],[190,128],[170,128]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[180.0,119.25],"s":"1","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[230,100],[250,100],[250,128],[230,128]],"close":true,"c":"force4","w":1.8,"parte":"g"},{"t":"text","p":[240.0,119.25],"s":"1","c":"force4","size":15,"parte":"g"},{"t":"poly","pts":[[250,100],[270,100],[270,128],[250,128]],"close":true,"c":"force4","w":1.8,"parte":"g"},{"t":"text","p":[260.0,119.25],"s":"0","c":"force4","size":15,"parte":"g"},{"t":"poly","pts":[[270,100],[290,100],[290,128],[270,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[280.0,119.25],"s":"1","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[290,100],[310,100],[310,128],[290,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[300.0,119.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[310,100],[330,100],[330,128],[310,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[320.0,119.25],"s":"1","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[330,100],[350,100],[350,128],[330,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[340.0,119.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[350,100],[370,100],[370,128],[350,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[360.0,119.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[370,100],[390,100],[390,128],[370,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[380.0,119.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"arrow","p":[240.0,46,140.0,94],"c":"force","w":2,"parte":"a"},{"t":"arrow","p":[350,46,330,94],"c":"force2","w":2,"parte":"b"},{"t":"text","p":[110,152],"s":"C3","c":"ax","size":18,"parte":"x"},{"t":"text","p":[310,152],"s":"A8","c":"ax","size":18,"parte":"x"}]}
---
$$232=\parte{a}{00011}\,\parte{b}{101000}_2\;\to\;\parte{g}{110}\,\parte{a}{00011}\;\;\parte{g}{10}\,\parte{b}{101000}=\parte{x}{\text{C3 A8}}$$

[a] $00011$ : the five digits on the left go into the first byte
[b] $101000$ : the six digits on the right go into the second
[g] $110,\,10$ : the signposts: "a two-byte character begins here", "here it continues"
[x] $\text{C3 A8}$ : the two bytes in hexadecimal; read one at a time with the old European convention they become "Ã" and "¨"
:::

**Long numbers.** A four-byte integer goes into four consecutive places, and the order is another convention. With the order called **big-endian** the most significant byte comes first, as when we write by hand. With **little-endian** it comes last. The most widespread processors use the second, network protocols the first.

**Images and sounds.** A photograph is a grid of $m\times n$ points, the **pixels**. Usually each has three bytes, one for red, one for green and one for blue, from $0$ to $255$. A sound is measured $f$ times per second, the **sampling rate**, and every measurement is rounded to $b$ bits.

::: legge Size of uncompressed data
$$\text{image}=m\cdot n\cdot3\ \text{bytes}\qquad\text{sound}=\frac{f\cdot b\cdot\text{channels}\cdot\text{seconds}}8\ \text{bytes}$$
:::

How often a sound must be measured to lose nothing, and how JPEG and MP3 reduce these numbers tenfold, is the subject of [Parseval's identity and sampling](unit:serie-di-potenze-e-di-fourier-4) and of [Lossless coding](unit:entropia-e-informazione-3).

::: approfondimento Origin of UTF-8
At the beginning of the Nineties Unicode already existed, and the proposed way of writing it created problems: it used bytes that in Unix systems had a special meaning, such as zero and the slash. In September 1992 Ken Thompson and Rob Pike discussed it over dinner in a New Jersey diner. Thompson drew the scheme of the bytes on a paper placemat, and within a few days their whole operating system was using it. The decisive idea is that in long characters every byte has the first bit on: an old program, looking for a slash or a space, runs no risk of finding a false one inside an ideogram. A new convention succeeded because it respected the previous ones.
:::

## The proofs {#dimostrazione}

**The reading is unique.** The first bits divide the bytes into five families: $0$, $10$, $110$, $1110$, $11110$. None of these beginnings is the beginning of another, hence every byte belongs to one family only. Whoever reads from the start finds a leader, knows how many bytes follow, collects them and stands before the next leader. By induction, the text divides into characters in one way only. $\square$

**We catch up quickly.** If we begin from any point, we discard the bytes that begin with $10$. There are at most three in a row, then a leader arrives. A lost byte ruins one character and leaves the others intact. $\square$

**Searching for a text inside another.** If the row of bytes of a word appears in a valid text, its first byte is a leader, and hence is at the beginning of a character of the text. So the word really appears, character by character: the search can be made on the bytes without deciphering them. $\square$

## Worked examples {#esempi}

::: esempio Size of uncompressed images and sounds
How much does a photograph of $4000\times3000$ pixels take without compression? And a disc of $74$ minutes, with two channels, $44\,100$ measurements per second and $16$ bits per measurement?

**The photograph.** $12$ million pixels times three bytes: $36$ MB. The phone saves about four: the rest is the work of compression.

**The disc.** $44\,100\cdot16\cdot2=1\,411\,200$ bits per second. For $4440$ seconds, divided by eight: $783$ million bytes.
:::

::: esempio Byte order
A file contains the bytes `2A 01 00 00`. Which integer are they in the two orders?

**Little-endian.** The first byte weighs least: $42+1\cdot256=298$.

**Big-endian.** The first weighs most: $42\cdot2^{24}+1\cdot2^{16}=704\,708\,608$.

**How to notice.** A file that claims to contain seven hundred million rows, and weighs a few kilobytes, is almost certainly being read in the wrong order.
:::

The program repairs the message of the problem, shows the two "è" that look the same and deciphers UTF-8 from scratch.

```python Repairing, comparing, deciphering
import unicodedata

broken = "café".encode("utf-8").decode("latin-1")
print(broken, "->", broken.encode("latin-1").decode("utf-8"))

one, two = "\u00e8", "e\u0300"
print(one == two, len(one), len(two), unicodedata.normalize("NFC", two) == one)

def decipher(data):
    points, i = [], 0
    while i < len(data):
        b = data[i]
        more = 0 if b < 128 else 1 if b < 224 else 2 if b < 240 else 3
        n = b if more == 0 else b & (63 >> more)
        for c in data[i + 1 : i + 1 + more]:
            n = n * 64 + (c & 63)
        points.append(n)
        i += 1 + more
    return points

data = "è€😀".encode("utf-8")
print(data.hex(" "), decipher(data), [ord(c) for c in "è€😀"])
>>> uscita
cafÃ© -> café
False 1 2 True
c3 a8 e2 82 ac f0 9f 98 80 [232, 8364, 128512] [232, 8364, 128512]
```

The repair works because the error was reversible: we put the bytes back as they were and read them with the right convention. If the message had been saved replacing the unknown signs with question marks, the information would have been lost.

## Common mistakes {#errori}

::: errore Length confused with number of bytes
Cutting a text at the hundredth byte may break a character in half. Counting the characters, counting the bytes and measuring the width on the screen are three different questions, and certain smileys are made of several code points joined together.
:::

::: errore Undeclared encoding
A program that opens a text "with the encoding of the system" works on the computer of whoever wrote it and goes wrong on another. It pays to name UTF-8 at every opening, and to declare it in web pages.
:::

::: errore Detail expected from enlargement
Doubling the pixels of a photograph already taken multiplies the bytes by four and leaves the same information. The same holds for a recording converted to more bits per measurement: the fine measurements were missing from the start.
:::

## Exercises {#esercizi}

::: esercizio Decoding of four bytes [base]
Which text is `43 69 C3 B2`? Capital letters start from "A" $=65$, small ones from "a" $=97$; "ò" is `U+00F2`.
>>> soluzione
**The first two.** `43` $=67$, "C". `69` $=105$, "i".
---
**The last two.** $110\,00011$ and $10\,110010$: the useful digits are $00011\,110010=11110010_2=242=$ `F2`, "ò". The text is "Ciò", Italian for "that".
:::

::: esercizio Size of a screen image [base]
How many bytes are needed for a screen of $1920\times1080$ pixels? And for one second of video at $60$ images?
>>> soluzione
**One screen.** $1920\cdot1080\cdot3=6\,220\,800$ bytes, about $6.2$ MB.
---
**One second.** $60$ times as much: about $373$ MB. A two-hour film would exceed $2.6$ TB, and for this reason every video we see is compressed.
:::

::: esercizio UTF-8 encoding of a symbol [medio]
The symbol "€" is `U+20AC`. Write its bytes in UTF-8.
>>> soluzione
**The form.** `20AC` $=8364$, between $2048$ and $65\,535$: three bytes, sixteen useful digits.
---
**The digits.** $0010\,0000\,1010\,1100$, divided into $4+6+6$: $0010$, $000010$, $101100$.
---
**The bytes.** $1110\,0010$, $10\,000010$, $10\,101100$: `E2 82 AC`.
:::

::: esercizio Characters in a $140$-byte message [medio]
A service accepts messages of $140$ bytes. How many characters fit if the text is in English without accents? And if it is in Greek, with letters all between `U+0370` and `U+03FF`? And if they are only smileys from `U+1F600` up?
>>> soluzione
**In English.** One byte each: $140$.
---
**In Greek.** `0370` $=880$ and `03FF` $=1023$, both below $2048$: two bytes, $70$ characters.
---
**Smileys.** `1F600` $=128\,512$, above $65\,535$: four bytes, $35$ smileys.
:::

::: esercizio Overlong encodings and security [avanzato]
The slash "/" is number $47$, that is $101111_2$. Write it in the two-byte form. The standard forbids this writing: what trouble would it create for a check that rejects file names containing a slash?
>>> soluzione
**The two bytes.** Eleven useful digits, $00000\,101111$: $110\,00000$ and $10\,101111$, that is `C0 AF`.
---
**The trouble.** The check looks for byte `2F`, does not find it and lets the name through. Further on another program deciphers `C0 AF` and gets a slash. The name opens a folder that was meant to stay closed.
---
**The rule.** Only the shortest form is valid, so that every character has **one** writing and the check on the bytes is equivalent to the one on the characters. In practice: first decipher, then check. $\square$
:::

## Did you get it? {#domande}

::: domanda Diagnosis of an encoding error
In place of every accented letter two strange signs appear. What has happened?
( ) The font lacks accented letters. | In that case one small box per letter would be seen.
( ) The file was corrupted while being copied. | Damage would strike at random, letters without accents included.
(x) A UTF-8 text is read as if every byte were a character. | The two bytes of the accented letter are shown separately.
:::

::: domanda Continuation bytes in UTF-8
Reading a UTF-8 text from an arbitrary point we find a byte that begins with $10$. What do we deduce?
(x) We are in the middle of a character. | The bytes that continue always begin this way.
( ) It is a letter of the Latin alphabet. | Those have the first bit off.
( ) A two-byte character begins. | The beginning of a two-byte character is $110$.
:::

::: domanda Size of a reduced image
An uncompressed image is reduced to half its width and half its height. How do the bytes change?
( ) They become half. | It would happen reducing one side only.
( ) They stay the same, because the colours are the same. | The bytes per pixel stay three, and the pixels decrease.
(x) They become a quarter. | The pixels are the product of the two sides.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Unicode gives every character a number, UTF-8 says in which bytes to write it.
- In UTF-8 the first byte announces the length and the others begin with $10$.
- For long integers the order of the bytes must be declared.
- Images and sounds are measurements: the size is how many measurements times how many bits.
:::

**Before this lesson**: [Binary notation](unit:rappresentazione-dellinformazione-1), [Floating-point numbers](unit:rappresentazione-dellinformazione-3).

**After this lesson**: [Logic gates](unit:logica-digitale-1), [Parseval's identity and sampling](unit:serie-di-potenze-e-di-fourier-4).

**Further reading**: The Unicode Consortium, *The Unicode Standard*, chapter 2; C. Petzold, *Code*.
