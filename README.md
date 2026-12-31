# Court of Succession — playtest alpha

a card game about seizing power

The King has died, leaving his infant son to inherit the throne. You are one
of the powerful men of the empire, intriguing for the ear of the young
monarch: place your agents in the offices close to the king, and see your
faction's secret agenda through before anyone else sees theirs.

A card game for 2–8 players. Every player holds a hidden agenda — a faith
to raise, a house to put in power, a balance to keep — and the court of seven
seats is shared, so a courtier you seat may serve a rival's agenda as well as
your own.

## quickstart

[bobbymeyer.com/succession](https://bobbymeyer.com/succession/)

```bash
git clone https://github.com/bobbymeyer/succession.git
cd succession
python -m succession play                     # take a seat against the bots in a terminal
python -m succession run --games 1000 --summary
cd web && npm install && npm run dev          # the browser game at http://localhost:5173
```

## docs

- [play it](docs/play.md)
- [Court of Succession: how to play](docs/HOW_TO_PLAY.md)
- [The deck](docs/CARDS.md)
- [Printing a playtest deck](docs/PRINTING.md)
- [tell us how it went](docs/feedback.md)
- [Rules as implemented](docs/RULES.md)
- [Balance: what the bots found](docs/BALANCE.md)
- [Developing Court of Succession](docs/DEVELOPING.md)
- [Putting the game on another site](docs/EMBED.md)
