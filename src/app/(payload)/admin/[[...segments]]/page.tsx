import config from '@payload-config'
import { generatePageMetadata, RootPage } from '@payloadcms/next/views'
import { importMap } from '../importMap'

type PageProps = {
  params: Promise<{ segments: string[] }>
  searchParams: Promise<Record<string, string | string[]>>
}

export function generateMetadata({ params, searchParams }: PageProps) {
  return generatePageMetadata({ config, params, searchParams })
}

export default function AdminPage({ params, searchParams }: PageProps) {
  return RootPage({ config, params, searchParams, importMap })
}
