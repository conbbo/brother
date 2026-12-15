# DevKit automatic delivery

- Continue the active ticket for fixes, retries, verification, and requests to improve the same behavior. Never create replacement tickets for a failed inspection.
- Use `devkit start "<original user request>"` only for genuinely new requirements or after the active ticket is done. Do not ask the user to manage ticket IDs.
- Original requests and approved references are authoritative. Unknown original-game behavior stays blocked; never silently simplify it.
- After implementation run `devkit check` automatically. Fix product code when it fails; never change expectations, tolerances, protected tests or cases to make it pass.
- Keep previously approved baseline work out of new-ticket scope. Only new diffs and requirements belong to the new ticket.
- Report aligned, different, and unverified behavior in plain Chinese. Do not require the user to run DevKit commands manually.
