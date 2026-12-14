import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import styled from 'styled-components'

interface NavItem {
    to: string
    label: string
    end?: boolean
}

const NAV_ITEMS: NavItem[] = [
    { to: '/', label: 'О нас', end: true },
    { to: '/services', label: 'Услуги' },
    { to: '/portfolio', label: 'Портфолио' },
    { to: '/form', label: 'Заявка' },
    { to: '/contacts', label: 'Контакты' },
]

// Общий брейкпоинт для медиазапросов ниже и matchMedia выше.
const MOBILE_MAX = 768

const lineTransition = (reduced: boolean | null) => ({
    duration: reduced ? 0 : 0.2,
    ease: 'easeOut' as const,
})

function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const prefersReducedMotion = useReducedMotion()

    // Закрываем меню на десктопе (например, при растягивании окна).
    useEffect(() => {
        const mediaQuery = window.matchMedia(`(min-width: ${MOBILE_MAX + 1}px)`)
        const handleChange = (event: MediaQueryListEvent) => {
            if (event.matches) setIsOpen(false)
        }

        mediaQuery.addEventListener('change', handleChange)
        return () => mediaQuery.removeEventListener('change', handleChange)
    }, [])

    // Escape закрывает меню, а открытое меню блокирует прокрутку фона.
    useEffect(() => {
        if (!isOpen) return

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsOpen(false)
        }
        document.addEventListener('keydown', handleKeyDown)

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = previousOverflow
        }
    }, [isOpen])

    return (
        <HeaderBar>
            <HeaderInner>
                <Brand to="/" end onClick={() => setIsOpen(false)}>
                    С.О.К.
                </Brand>

                <DesktopNav>
                    {NAV_ITEMS.map((item) => (
                        <NavItem key={item.to} to={item.to} end={item.end}>
                            {item.label}
                        </NavItem>
                    ))}
                </DesktopNav>

                <Burger
                    type="button"
                    aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
                    aria-expanded={isOpen}
                    aria-controls="mobile-nav"
                    onClick={() => setIsOpen((value) => !value)}
                >
                    <BurgerLine
                        animate={
                            isOpen ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }
                        }
                        transition={lineTransition(prefersReducedMotion)}
                    />
                    <BurgerLine
                        animate={{ opacity: isOpen ? 0 : 1 }}
                        transition={lineTransition(prefersReducedMotion)}
                    />
                    <BurgerLine
                        animate={
                            isOpen
                                ? { y: -7, rotate: -45 }
                                : { y: 0, rotate: 0 }
                        }
                        transition={lineTransition(prefersReducedMotion)}
                    />
                </Burger>
            </HeaderInner>

            <AnimatePresence>
                {isOpen && (
                    <MobileNav
                        key="mobile-nav"
                        id="mobile-nav"
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={
                            prefersReducedMotion
                                ? { duration: 0 }
                                : { duration: 0.2, ease: 'easeOut' }
                        }
                    >
                        {NAV_ITEMS.map((item) => (
                            <MobileNavItem
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                onClick={() => setIsOpen(false)}
                            >
                                {item.label}
                            </MobileNavItem>
                        ))}
                    </MobileNav>
                )}
            </AnimatePresence>
        </HeaderBar>
    )
}

export default Header

const HeaderBar = styled.header`
    position: sticky;
    top: 0;
    z-index: 20;
    background: ${({ theme }) => theme.colors.bg};
`

const HeaderInner = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 16px 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
`

const Brand = styled(NavLink)`
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    font-size: 20px;
    line-height: 1;
    letter-spacing: 0.02em;
    color: ${({ theme }) => theme.colors.ink};
    text-decoration: none;
`

const DesktopNav = styled.div`
    display: flex;
    align-items: center;
    gap: 24px;

    @media (max-width: ${MOBILE_MAX}px) {
        display: none;
    }
`

const NavItem = styled(NavLink)`
    color: ${({ theme }) => theme.colors.muted};
    text-decoration: none;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 600;
    font-size: 13px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    transition: color 0.15s ease;

    &:hover {
        color: ${({ theme }) => theme.colors.ink};
    }

    &.active {
        color: ${({ theme }) => theme.colors.accent};
    }
`

const MobileNavItem = styled(NavItem)`
    padding: 14px 0;
    font-size: 15px;

    & + & {
        border-top: 1px solid ${({ theme }) => theme.colors.line};
    }
`

const Burger = styled.button`
    display: none;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 40px;
    height: 40px;
    padding: 0;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: 6px;
    background: transparent;
    color: ${({ theme }) => theme.colors.ink};
    cursor: pointer;
    transition: border-color 0.15s ease;

    &:hover {
        border-color: ${({ theme }) => theme.colors.accent};
    }

    @media (max-width: ${MOBILE_MAX}px) {
        display: flex;
    }
`

const BurgerLine = styled(motion.span)`
    display: block;
    width: 24px;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
`

const MobileNav = styled(motion.nav)`
    position: absolute;
    top: 100%;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    padding: 8px 0 16px;
    background: ${({ theme }) => theme.colors.bg};
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    box-shadow: ${({ theme }) => theme.colors.shadow};

    @media (min-width: ${MOBILE_MAX + 1}px) {
        display: none;
    }
`
