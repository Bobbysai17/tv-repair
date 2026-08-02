# 1. Record architecture decisions

Date: 2026-08-02
Status: Accepted

## Context

Architectural choices made without written rationale get re-litigated
or silently reversed. New team members cannot tell which constraints
are deliberate and which are accidental.

## Decision

Every significant architectural decision is recorded as a numbered ADR
in `docs/adr/`, following Michael Nygard's format.

## Consequences

- Decisions are discoverable and reviewable in pull requests.
- Superseded ADRs are marked, never deleted, preserving history.
- Small reversible choices do not need an ADR.
