# Agente organizado ("organized agent")

[Português](README.md)

A short working method for people who code with AI agents, plus 6 agent skills that make the agent follow it. The guide
and the skills are written in Brazilian Portuguese; each skill also has an English trigger line.

```bash
npx skills add luclopes/agente-organizado
```

| Skill | What it does |
|---|---|
| [`pedido-redondo`](skills/pedido-redondo/SKILL.md) | Restates the request and asks only the questions that change the result |
| [`uma-pista-por-vez`](skills/uma-pista-por-vez/SKILL.md) | Finds the root cause by testing one hypothesis at a time |
| [`pronto-com-prova`](skills/pronto-com-prova/SKILL.md) | Says "done" only after running the check; the rest is "not verified" |
| [`nota-de-passagem`](skills/nota-de-passagem/SKILL.md) | Writes a one-page handoff note for the next session |
| [`recado-para-o-cliente`](skills/recado-para-o-cliente/SKILL.md) | Turns commits into a message a non-technical client understands |
| [`formulario-brasileiro`](skills/formulario-brasileiro/SKILL.md) | Brazilian form fields (CPF, CNPJ, CEP, phone) with tested code |

**Building for Brazil?** New company IDs (CNPJ) may contain letters since July 2026.
[`campos-br.mjs`](skills/formulario-brasileiro/scripts/campos-br.mjs) handles them, has no dependencies and works in the
browser and in Node.

[MIT](LICENSE). Issues are welcome in English or Portuguese.
