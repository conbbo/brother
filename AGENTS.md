# Agent delivery contract

- Use `devkit ticket show <id>` before implementation. The original request and approved reference are authoritative.
- Do not modify `.devkit/cases/`, approved references, expectations, tolerances, or tests to accommodate implementation. Use `devkit change request <id> --reason <reason>`.
- Run `devkit verify <id>` and report aligned, different, and unverified behavior separately. A green regression suite does not prove reference alignment.
- Unknown reference behavior must remain `unknown` or blocked; never silently substitute a simplified mechanic.
