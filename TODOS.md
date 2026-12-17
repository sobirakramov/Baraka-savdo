## Now
Phase 1 (Brainstorm) for projects/mall-portal: inputs analysed, PRD v0.1 and OPEN_QUESTIONS drafted (2026-12-17). Next: developer reviews PRD and decides languages (OPEN_QUESTIONS #14); MVP scope = full TZ MVP.
Phase 2 research done ahead of Phase 1 (docs/RESEARCH.md: SVG floor map + Next.js/Payload stack recommended). Phase 3 (planning) in progress: docs/STAGES.md drafted (9 stages, Stages 1–4 are the must-have cut line). Next: confirm the stack in docs/decisions.md, then start Stage 1 (0.1.0).
Stage 1 (0.1.0): web/ skeleti tayyor (Next+Payload+i18n+health+test+CI), lokal tekshirilgan. Neon tayyor, build migrate qiladi; kutilmoqda: Sobir Vercel deploy + URL. Holat: docs/handoff/stage-1.md. Stage 2 (0.2.0): katalog + do'kon kartochkasi lokal tayyor (qidiruv lotin/kirill, seed 30 do'kon, 360px tekshirilgan). Keyingi: R2 rasmlar, Neon/Vercel, so'ng Stage 3 (xarita). Holat: docs/handoff/stage-2.md.

## Open
- [ ] Review docs/PRD.md v0.1 and the ASSUMPTIONs
- [ ] Decide languages (OPEN_QUESTIONS #14)
- [ ] Finish Phase 1: more brainstorm on users and scope, then start Phase 2 (Research)
- [ ] Phase 1: brainstorm with AI (guide/01-brainstorm.md)
- [ ] Stage 1: create Next.js + Payload project, .env.example, .gitignore
- [ ] Stage 1: connect Neon Postgres, first migration
- [ ] Stage 1: data model floors, units, categories, stores
- [ ] Stage 1: next-intl with uz and ru, language switcher
- [ ] Stage 1: GET /api/health returns 200 and VERSION
- [ ] Stage 1: Vitest + GitHub Actions CI
- [ ] Stage 1: deploy to Vercel, live URL in README
- [ ] Stage 2: rasmlar R2 ga (hozir lokal disk), do'kon rasmlarini admin orqali yuklash tekshiruvi
- [ ] Stage 2: `npx payload migrate` ni Neon ga qo'llash, seed ni ishga tushirish

## Phases
- [ ] 1. Brainstorm: docs/brainstorm/, docs/OPEN_QUESTIONS.md, docs/PRD.md v1
- [ ] 3. Planning: detailed PRD, docs/ARCHITECTURE.md, docs/STAGES.md, docs/decisions.md, project README
- [ ] 4. Build: stage by stage, VERSION + CHANGELOG + git tag per stage
- [ ] 5. Ship: live URL, docs/DEPLOY.md with rollback steps
- [ ] 6. Reflect: PORTFOLIO.md, ai-log/PROGRESS.md

## Done
- [x] Choose a project: projects/mall-portal (0.0.0)
- [x] Choose a project: mall-portal (0.0.0)
- [x] 2. Research: docs/RESEARCH.md (0.0.0)
- [x] Fork the template (0.0.0)
- [x] Stage 2: katalog, qidiruv (lotin/kirill), do'kon kartochkasi, seed 30 do'kon (0.2.0, lokal)
