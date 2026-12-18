import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import { createPagesServerClient } from '@supabase/auth-helpers-nextjs'

const examples = {
  Search: { query: 'How do I connect my own data?', result: 'Create a dataset, add your documents, and search by meaning with a single API call.', source: 'Getting started', code: "const results = await embedbase\n  .dataset('knowledge-base')\n  .search('How do I connect my own data?')" },
  Chat: { query: 'What can I build with Embedbase?', result: 'Build assistants grounded in your documents, semantic search, and personalized recommendations.', source: 'Build with your data', code: "const context = await embedbase\n  .dataset('knowledge-base')\n  .createContext('What can I build?')" },
  Discover: { query: 'Find content about recommendations', result: 'Retrieve related content by meaning to help people discover the next relevant document.', source: 'Recommendation engines', code: "const related = await embedbase\n  .dataset('knowledge-base')\n  .search('recommendation engines')" },
}

const Index = () => {
  const [active, setActive] = useState<keyof typeof examples>('Search')
  const [copied, setCopied] = useState(false)
  const example = examples[active]
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(example.code)
      setCopied(true)
    } catch { setCopied(false) }
  }
  return (
    <div className="eb-home">
      <Head>
        <title>Embedbase | Give your AI the right context</title>
        <meta name="description" content="Connect your data to AI with Embedbase. Build semantic search, grounded assistants, and discovery experiences with an open-source API." />
      </Head>
      <a className="eb-skip" href="#main">Skip to content</a>
      <header className="eb-header">
        <Link className="eb-brand" href="/" aria-label="Embedbase home"><span className="eb-symbol" aria-hidden="true">e</span>embedbase<span className="eb-brand-label">/ open source</span></Link>
        <nav aria-label="Main navigation"><a href="#platform">Platform</a><a href="#developers">Developers</a><a href="https://docs.embedbase.xyz">Docs</a></nav>
        <Link href="/login" className="eb-login">Log in</Link><Link href="/signup" className="eb-button eb-button-small">Start building</Link>
      </header>
      <main id="main">
        <section className="eb-hero">
          <div className="eb-hero-copy">
            <span className="eb-eyebrow">YOUR DATA. MORE POSSIBILITIES.</span>
            <h1>Give your AI<br />the right <span>context.</span></h1>
            <p>Turn the knowledge you already have into the experiences you want to build. One open-source API for semantic search, grounded AI, and discovery.</p>
            <div className="eb-actions"><Link className="eb-button" href="/signup">Build with Embedbase</Link><a className="eb-button eb-button-secondary" href="https://docs.embedbase.xyz">Explore the docs</a></div>
            <div className="eb-hero-note">Open source <span>·</span> Built for developers <span>·</span> Your data, connected</div>
          </div>
          <div className="eb-demo">
            <div className="eb-demo-top"><span>Context playground</span><span className="eb-demo-label">Interactive example</span></div>
            <div className="eb-tabs" role="tablist" aria-label="Explore use cases">{(Object.keys(examples) as Array<keyof typeof examples>).map(item => <button key={item} id={'tab-' + item} role="tab" aria-selected={active === item} aria-controls="example-panel" onClick={() => { setActive(item); setCopied(false) }}>{item}</button>)}</div>
            <div role="tabpanel" id="example-panel" aria-labelledby={'tab-' + active}>
              <div className="eb-query"><span aria-hidden="true">⌕</span>{example.query}</div>
              <div className="eb-result"><div className="eb-result-title">Relevant context <span>Sample result</span></div><p>{example.result}</p><span className="eb-source">{example.source}</span></div>
              <div className="eb-code-top"><span>JavaScript</span><button onClick={copy}>{copied ? 'Copied' : 'Copy code'}</button><span className="eb-sr" role="status">{copied ? 'Code copied to clipboard' : ''}</span></div>
              <pre><code>{example.code}</code></pre>
            </div>
            <div className="eb-demo-bottom">From unstructured data to useful context.</div>
          </div>
        </section>
        <section className="eb-strip" aria-label="Platform capabilities"><span>One API. A connected knowledge layer.</span><strong>Documents</strong><span>+</span><strong>Embeddings</strong><span>+</span><strong>Semantic search</strong><span>+</span><strong>Your application</strong></section>
        <section id="platform" className="eb-section">
          <div className="eb-section-heading"><div><span className="eb-eyebrow">A FOUNDATION FOR WHAT'S NEXT</span><h2>Less plumbing.<br />More possibility.</h2></div><p>Bring your information together and make it useful. Embedbase handles the connection between your content and your AI experience.</p></div>
          <div className="eb-features">{[
            ['Search beyond keywords', 'Find what people mean, even when they do not use the exact words in your documents.', 'Semantic search', '◎'],
            ['Answers with a foundation', 'Retrieve relevant context from your datasets to power assistants informed by your content.', 'Grounded AI', '◇'],
            ['Make the next connection', 'Surface related documents and help people discover more of the content that matters.', 'Discovery', '⌘'],
          ].map(([title, description, label, icon]) => <article key={title}><span className="eb-feature-icon" aria-hidden="true">{icon}</span><span className="eb-feature-label">{label}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </section>
        <section id="developers" className="eb-developer">
          <div><span className="eb-eyebrow">MADE TO FIT YOUR STACK</span><h2>Your next idea.<br />A few API calls away.</h2><p>Create a dataset. Add your content. Retrieve the context your application needs. Start with the SDK and build from there.</p><a className="eb-button" href="https://docs.embedbase.xyz/sdk">Read the SDK guide</a></div>
          <div className="eb-steps"><article><span>Create a home for your knowledge</span><p>Organize your content into datasets that match your application.</p></article><article><span>Connect your content</span><p>Add text and metadata through the API.</p></article><article><span>Build something useful</span><p>Search by meaning and bring relevant context into your AI workflows.</p></article></div>
        </section>
        <section className="eb-final"><span className="eb-eyebrow">FROM KNOWLEDGE TO EXPERIENCE</span><h2>What will you build<br />with your data?</h2><Link href="/signup" className="eb-button">Get started</Link><a href="https://github.com/matthewreznikov02-hue/embedbase">Explore the source on GitHub</a></section>
      </main>
      <footer className="eb-footer"><Link href="/" className="eb-brand">embedbase</Link><p>The connection between your data and AI.</p><nav aria-label="Footer navigation"><a href="https://docs.embedbase.xyz">Documentation</a><a href="https://github.com/matthewreznikov02-hue/embedbase">GitHub</a><Link href="/login">Dashboard</Link></nav></footer>
    </div>
  )
}
export const getServerSideProps = async (ctx) => {
  // Create authenticated Supabase Client
  const supabase = createPagesServerClient(ctx)
  // Check if we have a session
  const {
    data: { session },
  } = await supabase.auth.getSession()

  const hasApiKey = async () => {
    try {
      const { data, status, error } = await supabase
        .from('api-keys')
        .select()
        .eq('user_id', session?.user?.id)
      if (error && status !== 406) {
        throw error
      }
      return data.length > 0
    } catch (e) {
      console.error(e)
      return false
    }
  }

  if (session) {
    const hasKey = await hasApiKey()
    return {
      redirect: {
        destination: !hasKey ? '/onboarding/create-api-key' : '/dashboard',
        permanent: false,
      },
    }
  }

  return {
    props: {
      initialSession: session,
      user: session?.user ?? {},
    }
  }
}


export default Index
