import { useState, type SyntheticEvent } from 'react';

import { Badge } from '#components/badge/badge';
import { Button } from '#components/button/button';
import { Input } from '#components/input/input';
import { Modal } from '#components/modal/modal';
import { ModalFooter } from '#components/modal/modal_footer';
import { Select } from '#components/select/select';
import { Switch } from '#components/switch/switch';
import { Tabs } from '#components/tabs/tabs';

const SETTINGS_FORM_ID = 'settings-form';
const LONG_PANEL_FIELD_COUNT = 24;

const LOG_LEVEL_OPTIONS = [
	{ value: 'info', label: 'Info' },
	{ value: 'warn', label: 'Avertissement' },
	{ value: 'error', label: 'Erreur' },
];

type SettingsFormProps = {
	onCancel: () => void;
};

function SettingsForm({ onCancel }: Readonly<SettingsFormProps>) {
	const [serverName, setServerName] = useState('');
	const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
	const serverNameError =
		hasAttemptedSubmit && !serverName ? 'Le nom est requis' : undefined;

	const handleSubmit = (
		event: SyntheticEvent<HTMLFormElement, SubmitEvent>
	) => {
		event.preventDefault();
		setHasAttemptedSubmit(true);
		if (serverName) onCancel();
	};

	const items = [
		{
			title: 'Général',
			badge: serverNameError && <Badge color="danger">1 erreur</Badge>,
			content: (
				<div className="space-y-4">
					<Input
						label="Nom du serveur"
						required
						value={serverName}
						error={serverNameError}
						onChange={(event) => setServerName(event.target.value)}
					/>
					<Input label="Description" />
					<Switch label="Démarrer au lancement" />
				</div>
			),
		},
		{
			title: 'Réseau',
			content: (
				<div className="space-y-4">
					<Input label="Hôte" placeholder="localhost" />
					<Input label="Port" type="number" />
					<Switch label="Activer le proxy" />
				</div>
			),
		},
		{
			title: 'Sécurité',
			content: (
				<div className="space-y-4">
					{Array.from({ length: LONG_PANEL_FIELD_COUNT }, (_, index) => (
						<Input key={index} label={`Règle d'accès ${index + 1}`} />
					))}
				</div>
			),
		},
		{
			title: 'Notifications',
			content: (
				<div className="space-y-4">
					<Switch label="Notifications par e-mail" />
					<Switch label="Notifications push" />
					<Input label="Adresse e-mail" type="email" />
				</div>
			),
		},
		{
			title: 'Avancé',
			content: (
				<div className="space-y-4">
					<Select
						label="Niveau de journalisation"
						options={LOG_LEVEL_OPTIONS}
					/>
					<Input label="Délai d'attente (ms)" type="number" />
				</div>
			),
		},
	];

	return (
		<form
			id={SETTINGS_FORM_ID}
			lang="fr"
			noValidate
			className="flex-1 min-h-0 flex flex-col"
			onSubmit={handleSubmit}
		>
			<Tabs
				orientation="vertical"
				keepMounted
				className="flex-1 min-h-0"
				items={items}
			/>
			<ModalFooter>
				<Button variant="subtle" color="neutral" size="sm" onClick={onCancel}>
					Annuler
				</Button>
				<Button size="sm" type="submit" form={SETTINGS_FORM_ID}>
					Enregistrer
				</Button>
			</ModalFooter>
		</form>
	);
}

function openModal(): void {
	void Modal.call({
		title: <span lang="fr">Paramètres</span>,
		size: 'xl',
		height: 'fixed',
		children: (close) => <SettingsForm onCancel={close} />,
	});
}

export function SettingsWithVerticalTabsExample() {
	return <Button onClick={openModal}>Open modal</Button>;
}
