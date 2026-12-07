# Documentation and Wiki publishing

The Markdown pages in [docs/wiki](wiki/Home.md) are the version-controlled source for the GitHub Wiki. They use ordinary relative .md links for repository browsing. The public GitHub Wiki is a separate Git repository; this pull request does not change it.

## Manual publishing

Clone the main repo and the initialized Wiki separately. Review the live Wiki and back up its current state before copying pages. Do not delete unrelated Wiki pages. Convert local page links from `Page.md` to Wiki page slugs `Page`; replace repository-relative paths (including the engine HTML and changelog) with absolute GitHub repository URLs. Preserve the custom `_Sidebar.md`. Review changes with git diff before committing and pushing to the Wiki repository. If the existing How-to-Use-this-Wiki page has a different case, rename it consistently or update all links before publishing. The connector used for this PR has no direct Wiki write operation.

Keep the main repository docs and published Wiki in sync after future merges. No publishing workflow is enabled by this change.
