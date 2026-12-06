# Original card scans

These 23 original JPEGs are retained for restoration and reproducible editing.
They are outside `public/`, so they are not included in the deployed website.

The website uses lossless `*-clean.png` versions with the publisher/contact
footer and small card code removed. Titles, verses, artist credits, artwork,
dimensions, and all pixels outside the removal rectangles are unchanged.

To regenerate the previews, install Python's Pillow package and run:

```sh
python3 scripts/clean-card-images.py
```

The manually reviewed rectangles in `scripts/card-image-cleanup.json` use
`[left, top, right, bottom]` pixel coordinates (right/bottom exclusive).
They include the inverted footers in the three landscape open-card scans.
The script verifies the saved PNG pixels against the decoded original JPEGs.
