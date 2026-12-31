import { beforeEach, describe, expect, it, vi } from 'vitest'
import { registerPlugin } from '@pexip/plugin-api'

vi.mock('@pexip/plugin-api', () => ({
  registerPlugin: vi.fn().mockResolvedValue({
    events: { participantsActivities: { add: vi.fn() } },
    ui: {
      addButton: vi.fn().mockResolvedValue({ onClick: { add: vi.fn() } })
    }
  })
}))

describe('plugin', () => {
  beforeEach(async () => {
    vi.clearAllMocks()
    vi.resetModules()
    await import('./index')
  })

  it('registers the plugin with a string id', () => {
    expect(registerPlugin).toHaveBeenCalledOnce()
    const [options] = vi.mocked(registerPlugin).mock.lastCall ?? []
    expect(options?.id).toBeTypeOf('string')
  })
})
