import { useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [generatedPost, setGeneratedPost] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleLinkedinify = async () => {
    if (!input.trim()) return
    
    setIsLoading(true)
    try {
      const prompt = `Transforme o seguinte assunto em um post corporativo irônico estilo LinkedIn, cheio de jargões americanizados e estereótipos de conteúdo corporativo. Use emojis, mencione insights de negócio, mindset, networking, brainstorming, budget, deadline, etc. Seja bem humorado e exagerado nos clichês corporativos: "${input}"`
      
      const response = await fetch('https://beia.shardweb.app/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt })
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      setGeneratedPost(data.content)
    } catch (error) {
      console.error('Erro ao gerar post:', error)
      setGeneratedPost('Ops! Algo deu errado ao conectar com a API. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(generatedPost)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Erro ao copiar:', err)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleLinkedinify()
    }
  }

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="logo-container">
            <div className="logo">🤡</div>
          </div>
          <div className="title-section">
            <h1 className="title">Linkedinfy</h1>
            <p className="subtitle">Transforme qualquer assunto em um post corporativo irônico</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="main">
          <div className="input-section">
            <div className="input-container">
              <label className="input-label">
                O que você quer linkedinificar?
              </label>
              <div className="textarea-wrapper">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Digite qualquer coisa... ex: tomei café, fiz exercício, acordei cedo"
                  className="textarea"
                  rows={3}
                />
              </div>
              <div className="input-footer">
                <span className="shortcut-hint">⌘ + Enter para linkedinificar</span>
                <button
                  onClick={handleLinkedinify}
                  disabled={!input.trim() || isLoading}
                  className="generate-button"
                >
                  {isLoading ? (
                    <>
                      <div className="spinner"></div>
                      Linkedinificando...
                    </>
                  ) : (
                    'Linkedinificar'
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          {(generatedPost || isLoading) && (
            <div className="results-section">
              <div className="results-container">
                <div className="results-header">
                  <h3 className="results-title">Seu post linkedinificado</h3>
                  {generatedPost && !isLoading && (
                    <button
                      onClick={handleCopyPost}
                      className="copy-button"
                    >
                      {copied ? (
                        <>
                          <svg className="icon" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Copiado!
                        </>
                      ) : (
                        <>
                          <svg className="icon" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                            <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                          </svg>
                          Copiar post
                        </>
                      )}
                    </button>
                  )}
                </div>
                
                <div className="post-content">
                  {isLoading ? (
                    <div className="loading-state">
                      <div className="loading-skeleton">
                        <div className="skeleton-line long"></div>
                        <div className="skeleton-line medium"></div>
                        <div className="skeleton-line short"></div>
                        <div className="skeleton-line long"></div>
                        <div className="skeleton-line medium"></div>
                      </div>
                    </div>
                  ) : (
                    <div className="post-text">
                      {generatedPost}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="footer">
          <p className="footer-text">
            Feito com 🤡 para ironizar o mundo corporativo
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
