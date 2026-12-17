import { Suspense } from 'react'

type StructuredDataProps = {
  scripts: Promise<string[]> | string[]
}

function ScriptList({ scripts }: { scripts: string[] }) {
  return (
    <>
      {scripts.map((script, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: script.replaceAll('<', '\\u003c') }}
        />
      ))}
    </>
  )
}

export function StructuredData({ scripts }: StructuredDataProps) {
  if (scripts instanceof Promise) {
    return (
      <Suspense>
        <ScriptListLoader scripts={scripts} />
      </Suspense>
    )
  }

  return <ScriptList scripts={scripts} />
}

async function ScriptListLoader({ scripts }: { scripts: Promise<string[]> }) {
  const resolved = await scripts
  return <ScriptList scripts={resolved} />
}
