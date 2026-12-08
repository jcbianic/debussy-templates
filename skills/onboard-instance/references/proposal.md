# The proposal: five blocks

Write them in this order, with these titles. Each line ends on the signal that justifies it, in brackets, as read (`[3 workflows, check "ci" required]`). A line without a signal is deleted.

## 1. Board
The recommended board (`tailles` or `debussy-product`), the reason, and the adaptation `manage-board` will make after the pull (repository, target branch, merge mode).

## 2. Équipe (Team)
One line per role: `ux-designer`, `developer`, `architect`, `product-owner`, `card-handler`, `instance-steward`, and `lander` when the board lands by PR. Each role is tied to its signal (front end → UX, ADRs → architect, labelled issues → product owner). A role with no signal is not proposed.

## 3. Flux (Flow)
- Test commands (the fast one, the full one).
- Required CI checks.
- Target branch of the PRs.
- Merge mode.
- Lander: needed or not.

## 4. Tailles et Go humain (Sizes and human Go)
S, M, L thresholds taken from the PR size distribution, and whether a human validation is needed before landing, from the review delay.

## 5. Liens (Links)
One link per proposed item, to the Library of this instance:
- Board: `/library/boards?source=jcbianic/debussy-templates`
- Agents: `/library/agents?source=jcbianic/debussy-templates`

(Use the source the brief names when it is not `jcbianic/debussy-templates`.) The Director follows the links and pulls.

## Close

The last lines: `Lu : N PR, M fichiers de CI, durée`, then the question to the Director: "Qu'est-ce que je corrige ? Dites-moi quand vous avez tiré le board, je l'adapte." Pull nothing yourself.
