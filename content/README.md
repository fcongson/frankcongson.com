# Writing posts

Each post is `posts/<folder>/index.mdx`. Copy the front matter from an existing post. A post with
`published: false` is a draft: it shows on the local dev server only.

Images live in `public/content/images/`. Only the filename in an image path matters, so
`../../images/one.jpg` points to `public/content/images/one.jpg`.

## Text

Wrap text in `<Section>`, with a blank line inside each tag so the Markdown is processed.

```mdx
<Section>

Some text with a [link](https://example.com).

> A quote.

</Section>
```

## Images

A single image, with an optional caption:

```mdx
<ImageCaption image='../../images/one.jpg' altText='Describe it' caption='Photo by [Name](https://example.com)' />
```

- `emphasized`: wider than the text on large screens
- `fullwidth`: spans the screen
- `aspectRatio='16 / 9'`: crops to that shape (not for GIFs)
- `maxWidth='360px'`: caps the width, for tall images (not for GIFs)

## Image gallery

Rows of images that share a height:

```mdx
<ImageGallery>
  <ImageGalleryRow>
    <ImageGalleryItem image='../../images/one.jpg' altText='Describe it' caption='A caption' />
    <ImageGalleryItem image='../../images/two.jpg' altText='Describe it' />
  </ImageGalleryRow>
  <ImageGalleryRow>
    <ImageGalleryItem image='../../images/three.jpg' altText='Describe it' />
  </ImageGalleryRow>
</ImageGallery>
```

- `emphasized` and `fullwidth` work as above, on `<ImageGallery>`
- Up to three images in a row, or four with `fullwidth`
- A tall image next to a wide one gets very small on phones, so consider giving it its own row
