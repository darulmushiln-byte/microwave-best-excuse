# The Microwave's Best Excuse

Entry for the make.fun bounty
`u-bussines-alfie-the-microwave-s-best-excuse-d1275488`.

## What it does

`main.ts` writes a single line of text — the excuse a microwave gives
when the food comes out cold even though the plate kept spinning — to
`/output/entry.txt`. Nothing else is written to the file.

The line, in the microwave's own deadpan voice:

> My magnetron called in sick, so I covered its shift by spinning the plate and beeping like everything was fine. The food bought it. You didn't.

## Running it

```sh
node main.ts
```

Deterministic: the same bytes on every run. No network, no secrets,
no input files.
