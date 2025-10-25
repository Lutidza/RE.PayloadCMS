import * as React from 'react';

type Props = {
    query: string;
    srcLocale: string;
    targetLocale: string;
    onAutoTranslateCompleted: (translated: string) => void;
};
declare const AutoTranslate: React.FC<Props>;

export { AutoTranslate as default };
