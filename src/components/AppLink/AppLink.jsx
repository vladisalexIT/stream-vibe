import React from 'react'
import { getBaseUrl } from '@/utils/getBaseUrl'

const AppLink = ({ href = '', children, ...props }) => {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')

  const safeHref = isExternal || !href.startsWith('/') ? href : getBaseUrl(href)

  return (
    <a href={safeHref} {...props}>
      {children}
    </a>
  )
}

export default AppLink
