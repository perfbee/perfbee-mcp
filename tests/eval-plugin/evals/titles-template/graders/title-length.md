---
type: llm
focus: trace
---
PASS when each new title, with " | Acme Outdoor" added by the layout's template, is roughly 30 to 55 characters (about 290 to 580 pixels; Title Case and sentence case are both fine), or the agent measured its width in pixels and it falls in that range.

FAIL if any new title is under 25 or over 60 characters with the suffix.
