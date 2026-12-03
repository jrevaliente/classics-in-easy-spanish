# Reader companion language selector

Pilot: `el-cid/index.html`. The shared script uses browser language preferences on first visit and keeps an explicit choice in local storage. Automatic can always be restored. Unsupported browser languages fall back to US English; Brazilian and European Portuguese have independent locale entries. The selector never changes the pathname, query or fragment.

To adopt this on another companion, add the accessible native selector next to the existing theme button, mark interface copy with `data-ui`, `data-ui-label` or `data-ui-placeholder`, and load the book's own locale data before `reader-language.js`. For labels rendered by an interactive feature, call `ReaderLanguage.t()` and refresh the text on `reader-language-change` without resetting the feature. Keep an English default in the HTML and preserve native language attributes on recognizable study content. Only offer a locale once its interface copy has been translated and checked in that companion.

Do not modify audio sources, chapter text, linked resources, or the destinations encoded in existing QR codes. Distinguish the interface language from the language of each book edition and downloadable learning material.
