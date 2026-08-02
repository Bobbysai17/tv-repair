# 3. Docker Engine in WSL2 rather than Docker Desktop

Date: 2026-08-02
Status: Accepted

## Context

Docker Desktop injects the docker binary into WSL2 via a bind mount
from its own VM. This link breaks when the two restart out of order,
producing I/O errors and missing commands. It also stores images on
the Windows system drive by default.

## Decision

Install Docker Engine natively inside the WSL2 distribution.

## Consequences

- No integration layer to desynchronise.
- Images live on the WSL virtual disk, on a drive with capacity.
- Matches the production Linux server exactly.
- The daemon must be started per session via .bashrc.
