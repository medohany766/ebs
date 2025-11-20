import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ShareButton } from '../share-button'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
  }),
}))

// Mock window.open
global.window.open = jest.fn()

// Mock navigator.clipboard
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn().mockResolvedValue(undefined),
  },
})

// Mock toast
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}))

describe('ShareButton', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    // Mock window.location
    Object.defineProperty(window, 'location', {
      value: {
        origin: 'http://localhost:3000',
      },
      writable: true,
    })
  })

  it('should render share button', () => {
    render(<ShareButton url="/test" title="Test Title" />)
    expect(screen.getByText('Share')).toBeInTheDocument()
  })

  it('should open dropdown menu when clicked', async () => {
    const user = userEvent.setup()
    render(<ShareButton url="/test" title="Test Title" />)
    
    const button = screen.getByText('Share')
    await user.click(button)
    
    await waitFor(() => {
      expect(screen.getByText('LinkedIn')).toBeInTheDocument()
    })
  })

  it('should have social media sharing options', async () => {
    const user = userEvent.setup()
    render(<ShareButton url="/test" title="Test Title" />)
    
    const button = screen.getByText('Share')
    await user.click(button)
    
    await waitFor(() => {
      expect(screen.getByText('LinkedIn')).toBeInTheDocument()
      expect(screen.getByText('X')).toBeInTheDocument()
      expect(screen.getByText('Facebook')).toBeInTheDocument()
      expect(screen.getByText('Email')).toBeInTheDocument()
      expect(screen.getByText('Copy Link')).toBeInTheDocument()
    })
  })
})

