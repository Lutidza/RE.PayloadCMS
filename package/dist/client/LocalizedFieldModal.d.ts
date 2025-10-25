import * as React from 'react';

type LocalizedFieldModalProps = {
    modalId: string;
} & Record<string, unknown>;
/**
 * Простой клиентский модальный контент для локализации.
 * Никаких серверных импортов; безопасные минимальные типы пропсов.
 */
declare const LocalizedFieldModal: React.FC<LocalizedFieldModalProps>;

export { LocalizedFieldModal as default };
