import './globals.css'
import './styles.css'
import type { Metadata } from 'next'
import { Inter, Merriweather } from 'next/font/google'
import clsx from 'classnames'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const merriweather = Merriweather({
	weight: ['300', '400', '700', '900'],
	subsets: ['latin'],
	variable: '--font-merriweather'
})

export const metadata: Metadata = {
	title: 'V_Mach',
	description: 'Daily Tech News & Markets',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className="dark">
			<body className={clsx(inter.variable, merriweather.variable, 'font-sans bg-background text-white antialiased')}>
				{children}
			</body>
		</html>
	)
}