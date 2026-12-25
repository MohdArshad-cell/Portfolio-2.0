import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Hero from '../components/Hero'

describe('Hero Component', () => {
  it('renders the engineer name', () => {
    render(<Hero />)
    
    // Check if your name renders
    const heading = screen.getByText(/MOHD/i)
    expect(heading).toBeInTheDocument()
  })

  it('renders the download CV link', () => {
    render(<Hero />)
    
    // Check if the CV link exists
    const cvLink = screen.getByRole('link', { name: /download résumé/i })
    expect(cvLink).toBeInTheDocument()
  })
})
