import type { ComputedRef, InjectionKey } from 'vue'

export const motionKey: InjectionKey<ComputedRef<boolean>> = Symbol('portfolio-motion')
