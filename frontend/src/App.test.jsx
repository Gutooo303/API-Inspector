import { render } from '@testing-library/react'
import App from './App.jsx'

describe('App', () => {
  it('renderiza sem erros', () => {
    const { container } = render(<App />)
    expect(container.querySelector('#app-root')).toBeInTheDocument()
  })
})
