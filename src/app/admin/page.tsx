import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
export default async function Overview() {
  const db = await createClient()
  const lists = await Promise.all(
    ['poems', 'memories', 'notebook'].map(async (table) => {
      const route = table === 'poems' ? 'poetry' : table
      const { data, error } = await db
        .from(table)
        .select(
          table === 'memories'
            ? 'id,title:description,published,updated_at'
            : 'id,title,published,updated_at',
        )
        .order('updated_at', { ascending: false })
        .limit(4)
      return { route, data, error }
    }),
  )
  return (
    <div className="editor">
      <h1>Overview</h1>
      <p>Recently edited</p>
      {lists.map(({ route, data, error }) => (
        <section key={route}>
          <div className="flex justify-between items-center">
            <Link className="capitalize" href={'/admin/' + route}>
              {route}
            </Link>
            <Link className="secondary" href={'/admin/' + route + '?new=true'}>
              New {route === 'poetry' ? 'poem' : route === 'memories' ? 'memory' : 'entry'}
            </Link>
          </div>
          {error ? (
            <p role="alert">Could not read {route}. Check the database migration.</p>
          ) : (
            data?.map((item) => (
              <Link className="record" key={item.id} href={'/admin/' + route + '?edit=' + item.id}>
                <span>{item.title || 'Untitled'}</span>
                <small>{item.published ? 'Published' : 'Draft'}</small>
              </Link>
            ))
          )}
        </section>
      ))}
    </div>
  )
}
