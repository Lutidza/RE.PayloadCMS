type Plugin = (config: any) => any;
type AutoTranslationResult = {
    success: true;
    result: string;
} | {
    success: false;
    error: string;
};
type AutoTranslationAdapter = {
    translate: (src: string, target: string, query: string) => Promise<AutoTranslationResult>;
};
type LocalizationOptions = {
    autoTranslationAdapter?: AutoTranslationAdapter;
};
declare const localization: (sourceOptions?: LocalizationOptions) => Plugin;

export { type AutoTranslationAdapter, type AutoTranslationResult, type LocalizationOptions, localization as default, localization };
