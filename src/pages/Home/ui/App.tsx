import { useTranslation } from 'react-i18next'

export const App = () => {
	const { t } = useTranslation('home')

	return (
		<section className="w-full h-dvh flex flex-col items-center justify-center">
			<h1 className="text-6xl text-gray-600 mb-12">{t('title')}</h1>
		</section>
	)
}
