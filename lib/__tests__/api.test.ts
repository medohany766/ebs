import { apiClient } from '../api'

// Mock fetch
global.fetch = jest.fn()

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

describe('ApiClient', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  describe('login', () => {
    it('should login successfully and store token', async () => {
      const mockResponse = {
        token: 'test-token',
        user: { id: 1, email: 'test@example.com' },
      }

      ;(fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        text: async () => JSON.stringify(mockResponse),
      })

      const result = await apiClient.login('test@example.com', 'password')

      expect(result).toEqual(mockResponse)
      expect(localStorageMock.setItem).toHaveBeenCalledWith('auth_token', 'test-token')
    })

    it('should handle login errors', async () => {
      ;(fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 401,
        text: async () => JSON.stringify({ error: 'Invalid credentials' }),
      })

      await expect(apiClient.login('test@example.com', 'wrong')).rejects.toThrow('Invalid credentials')
    })
  })

  describe('getCourses', () => {
    it('should fetch courses without filters', async () => {
      const mockCourses = [{ id: 1, title: 'Course 1' }]

      ;(fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        text: async () => JSON.stringify(mockCourses),
      })

      const result = await apiClient.getCourses()

      expect(result).toEqual(mockCourses)
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/courses'),
        expect.any(Object)
      )
    })

    it('should fetch courses with filters', async () => {
      const mockCourses = [{ id: 1, title: 'Course 1' }]

      ;(fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        text: async () => JSON.stringify(mockCourses),
      })

      await apiClient.getCourses({ track: 'executive', seniority: 'senior' })

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/courses?track=executive&seniority=senior'),
        expect.any(Object)
      )
    })
  })

  describe('logout', () => {
    it('should logout and remove token', async () => {
      localStorageMock.getItem.mockReturnValue('test-token')

      ;(fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        status: 200,
        text: async () => '',
      })

      await apiClient.logout()

      expect(localStorageMock.removeItem).toHaveBeenCalledWith('auth_token')
    })
  })
})

