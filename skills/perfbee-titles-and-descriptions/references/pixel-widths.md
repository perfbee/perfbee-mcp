# Pixel widths of a search result

A search result cuts a title and a description at a width, not at a number of characters. PerfBee estimates the
width from Arial's letter widths: titles at 20 px, descriptions at 14 px. Google publishes neither the font nor the
limit, so these are estimates, and PerfBee labels them that way too. Mobile results differ.

## The ranges PerfBee checks

| Text | Too short | A little short | Fits | May be cut off |
|---|---|---|---|---|
| Title | under 261 px | 261 to 289 px | 290 to 580 px | over 580 px |
| Meta description | under 431 px | | 431 to 985 px | over 985 px |

A page read before PerfBee measured widths may still carry the old character rules, `title_too_long` (over 60
characters) and `meta_description_too_long` (over 160): a new crawl measures it in pixels instead. Judge every new
text by its pixel width.

## Width of each character in a title (Arial 20 px)

| px | Characters |
|---|---|
| 4 | `'` i j l |
| 5 | `\|` |
| 6 | space ! , . / : ; I [ ] f t |
| 7 | `"` ( ) - r { } and the bullet |
| 10 | J c k s v x y z |
| 11 | digits 0-9, a b d e g h n o p q u, L ? # $ _, accented a e o u, en dash, euro |
| 12 | F T Z + = < > ~ |
| 13 | A B E K P S V X Y & |
| 14 | C D H N R U w |
| 16 | G O Q |
| 17 | m M |
| 18 | % |
| 19 | W |
| 20 | @, em dash, the ellipsis character, and each Chinese, Japanese or Korean character |

For a description, multiply by 0.7 (14 px instead of 20 px).

## Quick estimate

Count the letters by kind and add:

- lowercase letters and digits: about 11 px each (`m` and `w` more, `i`, `l`, `f`, `t`, `r` less)
- capitals: about 13 to 16 px each
- spaces and the narrow punctuation: about 6 px each

Text in ordinary sentence case runs about 10 px a character, so a title fits in about 30 to 52 Latin characters and
a description in about 70 to 126. The same words in capitals are about a third wider.

## Worked examples (as PerfBee measures them)

| Text | Characters | Width | Verdict |
|---|---|---|---|
| `Careers \| Acme` | 14 | 139 px | title too short |
| `Trail running shoes for women \| Acme Outdoor` | 44 | 414 px | title fits |
| `TRAIL RUNNING SHOES FOR WOMEN \| ACME OUTDOOR` | 44 | 545 px | fits, but close to the cut |
| `Careers at Acme: open roles in design and engineering \| Acme` | 60 | 557 px | title fits |
| `Hand-picked trail running shoes for women, tested on rock and mud. Free returns within 30 days and next-day delivery.` | 117 | 738 px | description fits |
| A 160-character description in sentence case | 160 | about 1,000 px | may be cut off |

When the width is close to a limit, rewrite with fewer words rather than trusting the last few pixels.
