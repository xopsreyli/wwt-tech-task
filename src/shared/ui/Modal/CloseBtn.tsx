import { useTranslation } from 'react-i18next'

import CloseIcon from '@/shared/ui/icons/close.svg'

type Props = {
	onClick: () => void
}

export const CloseBtn = ({ onClick }: Props) => {
	const { t } = useTranslation('general')

	return (
		<button
			type="button"
			className={
				'cursor-pointer absolute top-8 right-8 size-6 grid place-items-center text-[#31393C]'
			}
			aria-label={t('close')}
			onClick={onClick}
		>
			<CloseIcon
				className={'w-full'}
				aria-hidden={true}
			/>
		</button>
	)
}
