import type { AppTheme } from './theme'

declare module 'styled-components' {
    // Declaration merging requires an empty interface extending `AppTheme`.
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    export interface DefaultTheme extends AppTheme {}
}
