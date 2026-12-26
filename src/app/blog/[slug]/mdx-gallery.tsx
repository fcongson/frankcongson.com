// The gallery tags used in MDX. These stay on the server so they can read each image's size; the
// rows are passed to the client component that renders lagom-ui's ImageGallery as plain data.
import { getImageDimensions } from 'lib/image-dimensions'
import React, { Children, isValidElement } from 'react'
import { GalleryRows } from './mdx-components'

type ItemProps = {
  image: string
  altText?: string
  caption?: string
}

type RowProps = { children?: React.ReactNode }

type GalleryProps = {
  children?: React.ReactNode
  emphasized?: boolean
  fullwidth?: boolean
}

// Markers only: MdxImageGallery reads their props and never renders them.
export const MdxImageGalleryItem: React.FunctionComponent<ItemProps> = () => null
export const MdxImageGalleryRow: React.FunctionComponent<RowProps> = () => null

const childrenOfType = <P,>(children: React.ReactNode, type: React.FunctionComponent<P>, message: string) =>
  Children.toArray(children)
    .filter((child) => typeof child !== 'string' || child.trim() !== '')
    .map((child) => {
      if (!isValidElement<P>(child) || child.type !== type) throw new Error(message)
      return child.props
    })

export const MdxImageGallery: React.FunctionComponent<GalleryProps> = ({ children, emphasized, fullwidth }) => {
  const rows = childrenOfType(children, MdxImageGalleryRow, 'ImageGallery only accepts ImageGalleryRow children.').map(
    (row) =>
      childrenOfType(row.children, MdxImageGalleryItem, 'ImageGalleryRow only accepts ImageGalleryItem children.').map(
        (item) => ({ ...item, ...getImageDimensions(item.image) }),
      ),
  )
  return <GalleryRows rows={rows} emphasized={emphasized} fullwidth={fullwidth} />
}
