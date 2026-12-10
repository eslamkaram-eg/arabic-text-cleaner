# Arabic text cleaner

One page that cleans Arabic text before it goes anywhere: subtitles, product descriptions, translation memory, a spreadsheet.

**Live:** https://jamesronaldo4711-pixel.github.io/arabic-text-cleaner/

## What it removes or fixes

- Arabic diacritics (tashkeel) and tatweel
- Arabic-Indic digits to Latin digits, so numbers behave in sheets and search
- Repeated spaces, spaces before punctuation, and a missing space after it
- Empty lines
- Optionally: unify alef (أ إ آ to ا), yaa (ى to ي) and taa marbuta (ة to ه) for search and matching

Word, character and line counts are shown before and after, so you can see what changed.

Everything runs in the page. The text never leaves the browser, there is no server and no upload.

## Tests

`node test.js` runs five cases against the cleaning function and prints the result of each: diacritics, tatweel, digits, punctuation spacing, and edge spaces, plus the word and line counts. All pass.

## Notes

- Unifying alef, yaa and taa marbuta is off by default on purpose: it changes spelling, which is right for search and wrong for publishing.
- The page is a single HTML file with no libraries, so it also works opened from disk with no connection.
