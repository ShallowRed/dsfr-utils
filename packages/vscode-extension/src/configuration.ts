import * as vscode from 'vscode';

export interface ClassCategories {
    spacingMargin: boolean;
    spacingPadding: boolean;
    spacingGap: boolean;
    spacingStack: boolean;
    grid: boolean;
    typography: boolean;
    colors: boolean;
    utilities: boolean;
    allClasses: boolean;
}

export interface DsfrConfiguration {
    classCategories: ClassCategories;
    htmlLanguages: string[];
    jsxLanguages: string[];
    vueLanguages: string[];
}

const DEFAULT_CLASS_CATEGORIES: ClassCategories = {
    spacingMargin: true,
    spacingPadding: true,
    spacingGap: false,
    spacingStack: false,
    grid: false,
    typography: false,
    colors: false,
    utilities: false,
    allClasses: false,
};

const DEFAULT_HTML_LANGUAGES = [
    'html',
    'django-html',
    'jinja',
    'jinja-html',
    'blade',
    'ejs',
    'erb',
    'handlebars',
    'twig',
    'nunjucks',
    'liquid',
];

const DEFAULT_JSX_LANGUAGES = [
    'javascriptreact',
    'typescriptreact',
    'javascript',
    'typescript',
];

const DEFAULT_VUE_LANGUAGES = ['vue'];

export function getConfiguration(): DsfrConfiguration {
    const config = vscode.workspace.getConfiguration('dsfrIntellisense');

    const classCategories = config.get<ClassCategories>('classCategories') || DEFAULT_CLASS_CATEGORIES;
    const htmlLanguages = config.get<string[]>('htmlLanguages') || DEFAULT_HTML_LANGUAGES;
    const jsxLanguages = config.get<string[]>('jsxLanguages') || DEFAULT_JSX_LANGUAGES;
    const vueLanguages = config.get<string[]>('vueLanguages') || DEFAULT_VUE_LANGUAGES;

    return {
        classCategories: { ...DEFAULT_CLASS_CATEGORIES, ...classCategories },
        htmlLanguages,
        jsxLanguages,
        vueLanguages,
    };
}
