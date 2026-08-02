# 2. Hexagonal architecture for backend services

Date: 2026-08-02
Status: Accepted

## Context

The platform depends on external providers (LLM, speech-to-text,
object storage, messaging) whose free tiers have historically changed
or been withdrawn at short notice. Business logic must not depend on
any specific provider.

## Decision

Each service follows ports and adapters. The `domain` layer imports
nothing external. `application` imports only `domain`. `infrastructure`
implements ports defined by `domain`. `api` wires them together.
Enforced in CI by import-linter.

## Consequences

- Swapping a provider is an adapter change, not a rewrite.
- Unit tests need no database or network.
- More files per feature. Accepted deliberately.
