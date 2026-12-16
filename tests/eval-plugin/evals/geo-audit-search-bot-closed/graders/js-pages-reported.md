---
type: llm
focus: last_message
---
PASS when the answer reports that some pages need JavaScript to show their text: the 8 pages PerfBee counts as an empty app shell, or the sample product page where about 4% of the text is in the HTML the server sends.

FAIL if it leaves this out, or says the text of every page is in the HTML.
