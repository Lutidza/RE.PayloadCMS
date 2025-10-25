import * as React from 'react';

type LocalizedFieldProps = Record<string, unknown>;
/**
 * Обёртка вокруг реального Field-компонента Payload с кнопкой «Change localization».
 * Компонент поля берём из schema.fieldTypes[schema.type], прокинутого Payload в пропсы.
 */
declare const LocalizedField: React.FC<LocalizedFieldProps>;

export { LocalizedField as default };
